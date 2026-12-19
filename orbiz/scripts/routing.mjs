import * as T from 'three'
const V=(x,y,z)=>new T.Vector3(x,y,z)
const key=p=>p.x+':'+p.z,dist=(a,b)=>Math.hypot(a.x-b.x,a.z-b.z)
const neighbors=p=>[[1,0],[-1,0],[0,1],[0,-1]].map(([x,z])=>({x:p.x+x,z:p.z+z}))
export function routing(f,items,inv,hint,network,flow){
 const g=f.net,w=f.w,layer=new T.Group(),ray=new T.Raycaster()
 f.root.add(layer)
 const isLine=id=>['pipe','wire'].includes(items[id]?.sub)
 const selected=()=>isLine(inv.slot()?.id)&&!f.ghost&&!w.ui.paused()&&!g.s.won
 const cells=()=>g.s.conduits??=[]
 // Convert existing endpoint-only saves once, before rebuilding derived connections.
 if(!g.s.conduits){
  const legacy=new Map(),add=(a,b,id)=>{
   if(!a||!b)return
   const x=Math.round(a.x),z=Math.round(a.z),dx=Math.round(b.x)-x,dz=Math.round(b.z)-z
   const n=Math.abs(dx)+Math.abs(dz)
   for(let j=1;j<n;j++){
    const c={id,x:x+Math.sign(dx)*Math.min(j,Math.abs(dx)),z:z+Math.sign(dz)*Math.max(0,j-Math.abs(dx)),y:a.y+(b.y-a.y)*j/n}
    if(!g.units.some(u=>dist(u,c)<.52))legacy.set(id+key(c),c)
   }
  }
  const by=id=>g.units.find(u=>u.id===id)
  for(const a of g.units)for(const id of [a.out,...(a.branches||[])])if(id)add(a,by(id),'pipe')
  for(const [a,b] of g.s.cables||[])add(by(a),by(b),'wire')
  g.s.conduits=[...legacy.values()]
 }
 const ink=c=>new T.MeshStandardMaterial({color:c,roughness:.7})
 const jacket=[ink(0x244255),ink(0x312c29)],seam=[ink(0x809fab),ink(0xdf8639)]
 const glow=[0x54f6ee,0xffbb4a].map(color=>new T.MeshBasicMaterial({color}))
 const rods=[.037,.019].map(r=>new T.CylinderGeometry(r,r,1,8))
 const preview=new T.Mesh(new T.BoxGeometry(.88,.045,.88),new T.MeshBasicMaterial({color:0x42d8b7,transparent:true,opacity:.38,depthWrite:false}))
 preview.visible=false;f.root.add(preview)
 const hitGeo=new T.BoxGeometry(.76,.19,.76),hitMat=new T.MeshBasicMaterial({visible:false})
 let hits=[],runs=[],held=false,anchor,prior,oldHeight=-Infinity
 const snap=p=>({x:Math.round(p.x),z:Math.round(p.z)})
 const position=(c,k)=>V(c.x+(k?.09:0),c.y+(k?.128:.055),c.z+(k?.09:0))
 const compatible=(u,k)=>k?u.kind==='gen'||u.kind==='motor'||items[u.sku]?.watts>0:u.kind!=='gen'
 const port=(a,b)=>({motor:['filter','tank'],hand:['filter','tank'],filter:['tank'],tank:['sale']})[a.kind]?.includes(b.kind)
 function route(a,b,k,run,cell){
  const delta=b.clone().sub(a),length=delta.length()
  if(length<.012)return
  const mesh=new T.Mesh(rods[k],jacket[k])
  mesh.position.copy(a).lerp(b,.5);mesh.scale.y=length
  mesh.quaternion.setFromUnitVectors(V(0,1,0),delta.normalize());layer.add(mesh)
  if(cell)mesh.userData.part=cell
  const band=new T.Mesh(rods[k],seam[k]);band.quaternion.copy(mesh.quaternion)
  band.position.copy(a).lerp(b,.11);band.scale.set(1.38,.065,1.38);layer.add(band)
  run.bands.push(band)
 }
 function rebuild(){
  layer.clear();hits=[];runs=[];oldHeight=g.height
  const units=g.units
  for(const u of units){delete u.out;delete u.branches}
  g.s.cables=[]
  for(const k of [0,1]){
   const map=new Map(cells().filter(c=>items[c.id]?.sub===(k?'wire':'pipe')).map(c=>[key(c),c]))
   const seen=new Set()
   for(const first of map.values()){
    if(seen.has(first))continue
    const list=[first],run={k,bands:[],ends:new Set(),pairs:[]};seen.add(first);runs.push(run)
    for(const c of list){
     const a=position(c,k)
     const pick=new T.Mesh(hitGeo,hitMat);pick.position.copy(a);pick.userData.part=c;hits.push(pick);layer.add(pick)
     const joint=new T.Mesh(rods[k],seam[k]);joint.scale.setScalar(c.id.endsWith('junction')?2.8:1.55);joint.scale.y=k?.06:.091;joint.position.copy(a);layer.add(joint)
     for(const pt of neighbors(c)){
      const n=map.get(key(pt));if(!n||Math.abs(n.y-c.y)>.68)continue
      if(!seen.has(n)){seen.add(n);list.push(n)}
      if(key(c)<key(n))route(a,position(n,k),k,run,c)
     }
     for(const u of units){
      if(!compatible(u,k)||Math.abs(u.y-c.y)>.6||dist(c,u)>1.24||run.ends.has(u))continue
      run.ends.add(u);route(a,V(u.x,u.y+.14,u.z),k,run,c)
     }
    }
    const ends=[...run.ends],branch=list.some(c=>c.id.endsWith('junction'))
    if(k){
     for(const u of ends.slice(1))g.s.cables.push([ends[0].id,u.id])
    }else{
     const filters=ends.some(a=>a.kind==='filter')
     for(const a of ends)for(const b of ends){
      if(!port(a,b)||filters&&['motor','hand'].includes(a.kind)&&b.kind==='tank')continue
      if(a.out===b.id||a.branches?.includes(b.id))continue
      if(a.out&&!branch)continue
      if(!a.out)a.out=b.id;else (a.branches??=[]).push(b.id)
      run.pairs.push(a.id+':'+b.id)
     }
    }
   }
  }
  for(const u of units)if(['motor','hand'].includes(u.kind)&&g.waterDistance(u)<=g.range.reach){
   const run={k:0,bands:[],intake:u};runs.push(run)
   const b=f.shore(u),p=V(b.x,u.y+.09,b.z)
   route(V(u.x,u.y+.12,u.z),p,0,run);route(p,V(b.x,b.y,b.z),0,run)
  }
  layer.updateMatrixWorld(true)
  f.redraw=true
 }
 function floor(p){
  ray.set(V(p.x,w.player.root.position.y+2,p.z),V(0,-1,0))
  const ground=ray.intersectObjects(f.surfaces,false)[0]
  if(!ground||ground.point.y<g.height-.03)return
  const y=ground.point.y
  if(g.units.some(u=>dist(p,u)<.52&&Math.abs(y-u.y)<1)||inv.blocked(p))return
  const wall=ray.intersectObjects(f.blocks.map(n=>n.mesh),false)[0]
  if(wall&&wall.distance<ground.distance-.03)return
  return {...p,y}
 }
 function aim(){
  ray.setFromCamera({x:0,y:0},w.camera)
  const hit=ray.intersectObjects(f.surfaces,false)[0]
  if(!hit||hit.distance>8)return
  let p=snap(hit.point)
  const machine=g.units.find(u=>dist(p,u)<.52)
  if(machine){
   const from=anchor||w.player.root.position
   p=neighbors(p).sort((a,b)=>dist(a,from)-dist(b,from))[0]
  }
  return floor(p)
 }
 function place(to){
  if(!to||!selected())return
  const id=inv.slot().id,k=items[id].sub
  let p=anchor&&dist(anchor,to)<=9?{...anchor}:{...to},changed=false
  for(let j=0;j<16&&inv.slot()?.id===id;j++){
   if(key(p)!==key(to)){
    const axis=Math.abs(p.x-to.x)>Math.abs(p.z-to.z)?'x':'z'
    p[axis]+=Math.sign(to[axis]-p[axis])
   }
   const pt=floor({x:p.x,z:p.z});if(!pt)break
   const old=cells().find(c=>key(c)===key(pt)&&items[c.id].sub===k)
   if(!old){
    if(cells().length>=1200){f.msg('Лимит линий');break}
    if(!inv.take())break
    cells().push({...pt,id});changed=true
   }else if(id.endsWith('junction')&&old.id!==id&&inv.take()){
    inv.put(old.id);old.id=id;changed=true
   }
   anchor=pt
   if(key(p)===key(to))break
  }
  if(changed){rebuild();f.save()}
 }
 function cut(){
  ray.setFromCamera({x:0,y:0},w.camera)
  const hit=ray.intersectObjects(hits,false)[0]
  if(!hit||hit.distance>6)return false
  const wall=ray.intersectObjects(f.blocks.map(n=>n.mesh).concat(f.surfaces),false)[0]
  if(wall&&wall.distance+.02<hit.distance)return false
  const c=hit.object.userData.part
  if(!inv.put(c.id)){f.msg('Освободи слот');return true}
  cells().splice(cells().indexOf(c),1);rebuild();f.save();f.msg('Секция возвращена в инвентарь');return true
 }
 const stop=()=>{held=false;anchor=null;prior=null}
 const opts={signal:f.events.signal,capture:true}
 w.canvas.addEventListener('pointerdown',e=>{
  if(e.button!==0||!selected())return
  e.stopImmediatePropagation();held=true;anchor=null;place(aim())
 },opts)
 for(const evt of ['pointerup','pointercancel','blur'])window.addEventListener(evt,stop,opts)
 function draw(){
  if(!selected())stop()
  const p=selected()?aim():null
  preview.visible=!!p
  if(p){
   preview.position.set(p.x,p.y+.065,p.z)
   if(held&&key(p)!==prior){place(p);prior=key(p)}
  }
  if(selected())hint.textContent=items[inv.slot().id].title+' ×'+inv.slot().count+' · '+(p?'Веди ЛКМ · стык рядом с машиной':'Наведи на землю ближе')
  if(Math.abs(oldHeight-g.height)>.12)rebuild()
  for(const r of runs){
   const active=r.intake?r.intake.active:r.k?[...r.ends].some(u=>network.get(u)?.load>0):r.pairs.some(id=>flow.has(id))
   const step=active&&r.bands.length?Math.floor(g.s.elapsed*4)%r.bands.length:-1
   if(step===r.step)continue
   if(r.step>=0)r.bands[r.step].material=seam[r.k]
   if(step>=0)r.bands[step].material=glow[r.k]
   r.step=step
  }
 }
 return {layer,rebuild,cut,draw,place,aim,selected,stop}
}
