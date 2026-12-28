import * as T from 'three'
import {modelScale} from './expansion.mjs'
import {box,adjacent,cell,overlaps,snap} from './grid.mjs'
const V=(...a)=>new T.Vector3(...a),key=p=>p.x+':'+p.z,dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const dir=[[0,-.5],[.5,0],[0,.5],[-.5,0]]
const around=p=>dir.map(([x,z])=>({x:p.x+x,z:p.z+z}))
const junction=c=>c.id.endsWith('junction')
const dot=(a,b,r)=>{const [x,z]=dir[r||0];return (b.x-a.x)*x+(b.z-a.z)*z}
const ink=(color,opts={})=>new T.MeshStandardMaterial({color,roughness:.52,...opts})
export function routing(f,items,inv,hint,network,flow,footprint){
 const g=f.net,w=f.w,layer=new T.Group(),ray=new T.Raycaster()
 f.root.add(layer)
 const isWire=c=>items[c.id].sub==='wire'
 const selected=()=>['pipe','wire'].includes(items[inv.slot()?.id]?.sub)&&!f.ghost&&!w.ui.paused()&&!g.s.won
 const cells=()=>g.s.conduits??=[]
 // Preserve the one-metre lines from earlier projects by filling in their half-cells.
 if(!g.s.halfGrid){
  for(const u of g.units){
   const b=box(u);u.x=snap(u.x,b.x);u.z=snap(u.z,b.z)
   if(u.y<-.3&&Math.abs(u.x)<48&&Math.abs(u.z)<36)u.y=-12
   // Earlier crates could mistakenly receive water. Keep the contents in a recoverable tank.
   if(items[u.sku]?.sub==='storage'&&u.litres>0){
    inv.state().pending.push({id:u.sku,count:1})
    u.sku=u.litres<=300?'tank_small':'tank_ibc'
   }
  }
  for(const c of cells())if(c.y<-.3&&Math.abs(c.x)<48&&Math.abs(c.z)<36)c.y=-12
  const source=cells().slice(),occupied=new Set(source.map(c=>isWire(c)+key(c)))
  for(const a of source)for(const d of around(a)){
   const b={x:2*d.x-a.x,z:2*d.z-a.z}
   if(occupied.has(isWire(a)+key(d))||g.units.some(u=>overlaps(d,u,cell)))continue
   if(occupied.has(isWire(a)+key(b))||g.units.some(u=>dist(u,b)<.38)){
    cells().push({...d,y:a.y,id:isWire(a)?'wire':'pipe'});occupied.add(isWire(a)+key(d))
   }
  }
  g.s.halfGrid=true
 }
 const jacket=[ink(0x285b78),ink(0x362a23)],seam=[ink(0xbbd8e3),ink(0xf29936)]
 const glow=[0xffffff,0xffcb49].map(color=>new T.MeshBasicMaterial({color}))
 const rods=[.047,.023].map(r=>new T.CylinderGeometry(r,r,1,10))
 const jointGeo=new T.SphereGeometry(1,10,7),cap=ink(0xdc5939)
 const hitGeo=new T.BoxGeometry(.46,.13,.46),hitMat=new T.MeshBasicMaterial({visible:false})
 const preview=new T.Group(),ghost=ink(0x43fdd2,{transparent:true,opacity:.66,depthWrite:false})
 const ghostBody=new T.Mesh(rods[0],ghost);ghostBody.rotation.x=Math.PI/2;ghostBody.scale.y=.5
 const arrow=new T.Mesh(new T.ConeGeometry(.095,.18,4),ghost);arrow.rotation.x=-Math.PI/2;arrow.position.z=-.19
 const tile=new T.Mesh(new T.BoxGeometry(.47,.018,.47),new T.MeshBasicMaterial({color:0x75edcf,transparent:true,opacity:.24,depthWrite:false}));tile.position.y=-.065
 preview.add(ghostBody,arrow,tile);preview.visible=false;f.root.add(preview)
 let batches=[],pulses
 function batch(){
  const groups=new Map()
  for(const m of [...layer.children]){
   if(!m.isMesh||m.userData.part||m.userData.dynamic)continue
   layer.remove(m)
   if(glow.includes(m.material))continue
   const k=m.geometry.uuid+m.material.uuid
   if(!groups.has(k))groups.set(k,[])
   groups.get(k).push(m)
  }
  for(const list of groups.values()){
   const mesh=new T.InstancedMesh(list[0].geometry,list[0].material,list.length)
   list.forEach((v,i)=>{v.updateMatrix();mesh.setMatrixAt(i,v.matrix)})
   layer.add(mesh);batches.push(mesh)
  }
  pulses=[0,1].map(k=>{
   const mesh=new T.InstancedMesh(rods[k],glow[k],Math.max(1,runs.reduce((n,r)=>n+(r.k===k?r.bands.length:0),0)))
   mesh.frustumCulled=false;mesh.count=0;layer.add(mesh);batches.push(mesh);return mesh
  })
 }
 const capped=new Set(),leaks=new Map(),edges=new Map(),hits=[],runs=[]
 let held=false,anchor,firstPlaced,prior,rotation=0
 const point=(c,k)=>V(c.x,c.y+(k?.059:.155),c.z)
 const compatible=(u,k)=>k?true:!u.sku?.startsWith('storage')&&u.kind!=='gen'&&items[u.sku]?.sub!=='logistics'
 const register=(a,b,run)=>{
  if(a===b||a.sku?.startsWith('works_')||a.kind==='sale'||a.sku==='bottling_line'||a.sku==='ice_station')return
  const list=edges.get(a)||[]
  if(list.some(x=>x.b===b))return
  list.push({b,run});edges.set(a,list);run.pairs.push(a.id+':'+b.id)
  if(!a.out)a.out=b.id;else(a.branches??=[]).push(b.id)
 }
 function rod(a,b,k,mat,r=1){
  const d=b.clone().sub(a),m=new T.Mesh(rods[k],mat)
  m.position.copy(a).lerp(b,.5);m.scale.set(r,d.length(),r)
  m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());layer.add(m);return m
 }
 const dirty=new T.Color(0xb4ac63),clear=new T.Color(0x35bbff)
 const lit=new Set(),rates=new Map()
 function resetFlow(){for(const b of lit){b.sign=0;b.rate=0}lit.clear();rates.clear()}
 function mark(run,start,end,clean,rate){
  if(!run?.links)return
  let tree=run.trees.get(start)
  if(!tree){
   tree=new Map([[start,null]])
   const q=[start]
   for(const node of q)for(const edge of run.links.get(node)||[])if(!tree.has(edge.to)){
    tree.set(edge.to,edge);q.push(edge.to)
   }
   run.trees.set(start,tree)
  }
  for(let e=tree.get(end);e;e=tree.get(e.from)){
   const b=e.band
   if(e.from.id==='pipe'||e.from.id==='pipe_junction')rates.set(e.from,(rates.get(e.from)||0)+rate)
   b.rate=(b.rate||0)+rate
   b.clean=clean&&(!b.sign||b.clean);b.sign=e.sign;lit.add(b)
  }
 }
 function route(a,b,k,run,from,to){
  if(a.distanceTo(b)<.005)return
  const size=run.diameter||1,pipe=rod(a,b,k,jacket[k],size)
  for(const t of [.09,.91]){
   const band=new T.Mesh(rods[k],seam[k]);band.quaternion.copy(pipe.quaternion)
   band.position.copy(a).lerp(b,t);band.scale.set(1.34*size,.042,1.34*size);layer.add(band)
  }
  const pulse=new T.Mesh(rods[k],glow[k]);pulse.scale.set(1.075*size,.095,1.075*size);pulse.quaternion.copy(pipe.quaternion)
  pulse.visible=false;layer.add(pulse);const band={a,b,pulse};run.bands.push(band)
  if(!k&&from&&to){
   run.links??=new Map();run.trees??=new Map()
   for(const [x,y,sign] of [[from,to,1],[to,from,-1]]){
    if(!run.links.has(x))run.links.set(x,[])
    run.links.get(x).push({from:x,to:y,sign,band})
   }
  }
 }
 function rebuild(){
  for(const mesh of batches)mesh.dispose();batches=[]
  resetFlow();layer.clear();hits.length=runs.length=0;edges.clear();leaks.clear();capped.clear()
  const units=g.units,sections=[],fed=new Set()
  for(const u of units){delete u.out;delete u.branches}
  g.s.cables=[]
  for(const k of [0,1]){
   const map=new Map(cells().filter(c=>+isWire(c)===k).map(c=>[key(c),c]))
   const seen=new Set()
   for(const first of map.values()){
    if(seen.has(first))continue
    const start=layer.children.length,list=[first],run={k,bands:[],ends:new Map(),pairs:[],open:[]};seen.add(first);runs.push(run)
    for(const c of list){
     const a=point(c,k),pick=new T.Mesh(hitGeo,hitMat);pick.position.copy(a);pick.userData.part=c;hits.push(pick);layer.add(pick)
     const joint=new T.Mesh(jointGeo,c.closed?cap:seam[k]);joint.scale.setScalar(junction(c)?.103:k?.043:.064);joint.position.copy(a);layer.add(joint)
     const neighbors=[]
     for(const pt of around(c)){
      const n=map.get(key(pt));if(!n||Math.abs(n.y-c.y)>.15)continue
      neighbors.push(n)
      if(!k&&(n.closed||c.closed)){
       if(key(c)<key(n))route(a,point(n,k),k,run)
       continue
      }
      if(!seen.has(n)){seen.add(n);list.push(n)}
      if(key(c)<key(n))route(a,point(n,k),k,run,c,n)
     }
     for(const u of units){
      if(!compatible(u,k)||!adjacent(c,u,cell))continue
      neighbors.push(u)
      if(run.ends.has(u))continue
      run.ends.set(u,c)
      const end=V(u.x,u.y+(k?.08:.16),u.z)
      const size=box(u)
      if(Math.abs(c.x-u.x)>size.x)end.z=c.z;else end.x=c.x
      route(a,end,k,run,c,u)
     }
     if(neighbors.length<2){
      const b=neighbors[0],d=dir[c.r||0]
      const v=b?V(a.x-b.x,0,a.z-b.z):V(d[0],0,d[1])
      if(Math.abs(v.x)>Math.abs(v.z))v.z=0;else v.x=0
      v.normalize()
      const end=a.clone().addScaledVector(v,.228)
      const outlet={end,v,c,run}
      route(a,end,k,run,c,outlet);rod(end.clone().addScaledVector(v,-.05),end,k,c.closed?cap:seam[k],1.47)
      if(!k&&!c.closed)run.open.push(outlet)
     }
    }
    const ends=[...run.ends.keys()]
    if(!k){
     // Size a connected run as a whole, including couplings and flow highlights.
     const size=ends.reduce((d,u)=>Math.max(d,modelScale(u.sku)),1)
     if(size>1){
      const lift=run.lift=.057*(size-1)
      for(let j=start;j<layer.children.length;j++){
       const m=layer.children[j]
       m.position.y+=lift
       if(m.geometry===jointGeo)m.scale.multiplyScalar(Math.min(size,2.4))
       else if(m.geometry===rods[0]){
        m.scale.x*=size;m.scale.z*=size
        if(seam.includes(m.material))m.scale.y*=Math.sqrt(size)
       }else if(m.geometry===hitGeo)m.scale.y=size
      }
      for(const outlet of run.open){outlet.end=outlet.end.clone();outlet.end.y+=lift}
     }
    }
    if(k){
     for(const u of ends.slice(1))g.s.cables.push([ends[0].id,u.id])
     continue
    }
    if(list.some(c=>c.closed)){
     for(const a of ends)if(a.kind==='hand'||a.kind==='motor')capped.add(a)
     continue
    }
    const pumps=ends.filter(u=>['motor','hand'].includes(u.kind)),filters=ends.filter(u=>u.kind==='filter'),tanks=ends.filter(u=>u.kind==='tank'),sales=ends.filter(u=>u.kind==='sale')
    sections.push({run,pumps,filters,tanks,sales})
    if(pumps.length)for(const u of filters)fed.add(u)
   }
  }
  // Resolve pressure before choosing the direction of any filter outlet.
  for(const {run,pumps,filters,tanks,sales} of sections){
    // A pump always feeds the upstream side. On tank-only runs the arrows choose the source.
    const facing=u=>dot(u,run.ends.get(u),run.ends.get(u).r)
    tanks.sort((a,b)=>facing(b)-facing(a)||a.id-b.id)
    const senders=tanks.filter(a=>!a.sku?.startsWith('works_')&&a.sku!=='bottling_line'&&a.sku!=='ice_station')
    let source=pumps
    if(!pumps.length){
     if(!filters.length&&(sales.length||tanks.length===1&&run.open.length))source=senders
     else if((filters.length||tanks.length>1)&&senders.length&&!filters.some(u=>fed.has(u))&&facing(senders[0])>0)source=senders.slice(0,1)
    }
    const sinks=tanks.filter(u=>!source.includes(u))

    for(const a of source){
     const targets=filters.length?filters:sinks.length?sinks:sales
     for(const b of targets)register(a,b,run)
     if(!targets.length&&run.open.length)leaks.set(a,run.open[0])
     else if(!targets.length)capped.add(a)
    }
    // Each filter needs a separate discharge pipe. Never route back down its inlet.
    if(!source.length)for(const u of filters){
     for(const b of sinks.length?sinks:sales)register(u,b,run)
     if(!sinks.length&&!sales.length&&run.open.length)leaks.set(u,run.open[0])
     if(!sinks.length&&!sales.length&&!run.open.length&&facing(u)>0)
      for(const b of filters)if(facing(b)<=0)register(u,b,run)
    }
    if(!filters.length&&pumps.length)for(const u of senders){
     for(const b of sales)register(u,b,run)
     for(const b of tanks)if(b.sku?.startsWith('works_')||b.sku==='ice_station'||b.sku==='bottling_line')register(u,b,run)
    }
  }
  for(const u of units)if(['hand','motor'].includes(u.kind)&&g.waterDistance(u)<=g.range.reach){
   const diameter=1+Math.log10(1+(items[u.sku]?.lps||items[u.sku]?.crank||0)/30),run={k:0,bands:[],intake:u,diameter};runs.push(run)
   const b=f.shore(u),v=V(b.x-u.x,0,b.z-u.z).normalize()
   const end=V(b.x,u.y+.12,b.z).addScaledVector(v,.39),bottom=end.clone();bottom.y=g.height-.34
   route(end,V(u.x,u.y+.12,u.z),0,run)
   const joint=new T.Mesh(jointGeo,seam[0]);joint.scale.setScalar(.069*diameter);joint.position.copy(end);layer.add(joint)
   run.hose=rod(bottom,end,0,jacket[0],1.28*diameter);run.hose.userData.dynamic=true;run.top=end;run.base=bottom
   run.strainer=new T.Group();run.strainer.scale.setScalar(diameter);layer.add(run.strainer)
   for(const [dy,r,h,mat] of [[0,2.1,.35,jacket[0]],[.16,2.5,.07,seam[1]],[-.16,2.4,.05,seam[0]],[.07,2.14,.02,seam[0]],[-.04,2.14,.02,seam[0]]]){
    const band=new T.Mesh(rods[0],mat);band.scale.set(r,h,r);band.position.y=dy;run.strainer.add(band)
   }
   for(let i=0;i<5;i++){
    const pulse=new T.Mesh(rods[0],glow[0]);pulse.scale.set(1.37*diameter,.085,1.37*diameter);layer.add(pulse)
    run.bands.push({a:bottom,b:end,pulse,phase:i/5})
   }
  }
  batch();layer.updateMatrixWorld(true);f.redraw=true;layer.userData.revision=(layer.userData.revision||0)+1
 }
 function floor(p){
  ray.set(V(p.x,w.player.root.position.y+2,p.z),V(0,-1,0))
  const ground=ray.intersectObjects(f.surfaces,false)[0]
  if(!ground)return
  const pt={...p,y:ground.point.y}
  if(!footprint(pt,cell,true))return pt
 }
 function aim(){
  ray.setFromCamera({x:0,y:0},w.camera)
  const hit=ray.intersectObjects(f.surfaces,false)[0]
  if(!hit||hit.distance>8)return
  let p={x:snap(hit.point.x),z:snap(hit.point.z)}
  const u=g.units.find(u=>!u.sku?.startsWith('conveyor')&&overlaps(p,u,cell))
  if(u){
   const r=box(u),q=anchor||w.player.root.position
   const candidates=[{...p,x:u.x-r.x-.25},{...p,x:u.x+r.x+.25},{...p,z:u.z-r.z-.25},{...p,z:u.z+r.z+.25}]
   p=candidates.sort((a,b)=>dist(a,q)-dist(b,q)).find(c=>floor(c))||p
  }
  return floor(p)
 }
 function place(to){
  if(!to||!selected())return
  const id=inv.slot().id,k=items[id].sub
  let p=anchor&&dist(anchor,to)<=9?{...anchor}:{...to},changed=false
  for(let j=0;j<28&&inv.slot()?.id===id;j++){
   let r=rotation
   if(key(p)!==key(to)){
    const axis=(rotation%2?p.x!==to.x:p.z===to.z)?'x':'z'
    const d=Math.sign(to[axis]-p[axis]);p[axis]+=d*.5
    r=axis==='x'?(d>0?1:3):(d>0?2:0)
   }
   const pt=floor({x:p.x,z:p.z});if(!pt)break
   if(key(p)===key(to)&&anchor&&key(anchor)!==key(pt)){
    const dx=pt.x-anchor.x,dz=pt.z-anchor.z
    r=dx!==0?(dx>0?1:3):(dz>0?2:0)
   }
   const old=cells().find(c=>key(c)===key(pt)&&isWire(c)===isWire({id}))
   if(!old){
    const same=cells().filter(c=>isWire(c)===isWire({id})&&Math.abs(c.y-pt.y)<.15)
    const near=c=>same.filter(n=>Math.abs(n.x-c.x)+Math.abs(n.z-c.z)===.5)
    const linked=near(pt)
    if((!junction({id})&&linked.length>2)||linked.some(c=>!junction(c)&&near(c).length>=2)){
     f.msg('Для третьей ветки поставь разветвитель в точке соединения');break
    }

    if(anchor&&held&&key(anchor)!==key(pt)){
     const prev=cells().find(c=>key(c)===key(anchor)&&c.id===id)
     if(prev&&prev===firstPlaced)prev.r=r
    }
    if(!inv.take())break
    const section={...pt,id,r};cells().push(section);if(!anchor)firstPlaced=section;changed=true
   }else if(junction({id})&&old.id!==id&&inv.take()){
    if(!inv.put(old.id))g.s.pack.pending.push({id:old.id,count:1})
    old.id=id;changed=true
   }
   anchor=pt
   if(key(p)===key(to))break
  }
  if(changed){rebuild();f.save()}
 }
 function target(){
  ray.setFromCamera({x:0,y:0},w.camera)
  const hit=ray.intersectObjects(hits,false)[0]
  if(!hit||hit.distance>5)return
  const wall=ray.intersectObjects(f.blocks.map(n=>n.mesh).concat(f.surfaces),false)[0]
  if(wall&&wall.distance+.02<hit.distance)return
  return hit.object.userData.part
 }
 function cut(){
  const c=target();if(!c)return false
  if(!inv.put(c.id)){f.msg('Освободи слот');return true}
  cells().splice(cells().indexOf(c),1);rebuild();f.save();f.msg('Секция возвращена в инвентарь');return true
 }
 const stop=()=>{held=false;anchor=null;firstPlaced=null;prior=null}
 const opts={signal:f.events.signal,capture:true}
 w.canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||!selected())return
  e.stopImmediatePropagation();held=true;anchor=null;place(aim())
 },opts)
 for(const evt of ['pointerup','pointercancel','blur'])window.addEventListener(evt,stop,opts)
 window.addEventListener('keydown',e=>{if(e.code==='KeyR'&&selected()){e.stopImmediatePropagation();if(!e.repeat)rotation=(rotation+1)%4}},opts)
 function draw(){
  if(!selected())stop()
  const p=selected()?aim():null
  preview.visible=!!p
  if(p)f.showCells(p,cell,false)
  if(p){
   const k=+isWire(inv.slot());ghostBody.geometry=rods[k]
   preview.position.copy(point(p,k));preview.rotation.y=-rotation*Math.PI/2
   if(held&&key(p)!==prior){place(p);prior=key(p)}
  }
  if(selected())hint.textContent=items[inv.slot().id].title+' ×'+inv.slot().count+' · '+(p?'ЛКМ вести · R повернуть':'Наведи на землю ближе')
  for(const m of pulses)m.count=0
  for(const r of runs){
   const active=r.intake?r.intake.active:r.k?[...r.ends.keys()].some(u=>network.get(u)?.load>0):r.pairs.some(id=>flow.has(id))||flow.has(r)
   if(r.hose){
    r.base.y=Math.max(-11.82,g.height-.34);r.strainer.position.copy(r.base)
    r.hose.position.copy(r.base).lerp(r.top,.5);r.hose.scale.y=r.top.y-r.base.y
   }
   for(const band of r.bands){
    const {a,b,pulse,phase}=band
    pulse.visible=r.k||r.intake?!!active:!!band.sign
    if(pulse.visible){
     const t=(g.s.elapsed*(phase==null?1.7:.6)+(phase||0))%1
     if(!r.k&&!r.intake)pulse.scale.y=.076+.07*Math.min(1,Math.log2(1+(band.rate||0))/7)
     pulse.position.copy(a).lerp(b,band.sign<0?1-t:t)
     if(r.lift)pulse.position.y+=r.lift
     if(!r.k)pulses[0].setColorAt(pulses[0].count,band.clean?clear:dirty)
     pulse.updateMatrix();const m=pulses[r.k];m.setMatrixAt(m.count++,pulse.matrix)
    }
   }
  }
  for(const m of pulses)if(m.count){m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
 }
 return {rates,mark,resetFlow,layer,rebuild,cut,draw,place,aim,selected,stop,edges,leaks,capped,target}
}
