import {routing} from './routing.mjs'
import * as T from 'three'
import {equipment} from './equipment.mjs'
import {box,placement} from './grid.mjs'
import {hydraulics} from './hydraulics.mjs'
export function utilities(f,items,equipped,hint,target,inv){
 const g=f.net,w=f.w,spec=u=>items[u?.sku]||{}
 const network=new Map(),flow=new Set(),footprint=placement(f,inv)
 const preview=f.preview.bind(f),refresh=f.refresh.bind(f)
 const model=u=>u?.sku&&items[u.sku]?.kind?equipment(u.sku==='conveyor'&&u.r>=Math.PI?'conveyor_bend':u.sku):null
 f.replaceBelt=r=>{
  const m=model({sku:'conveyor',r});f.ghost.removeFromParent();f.ghost=m
  m.traverse(c=>{if(c.isMesh)c.material=f.previewMaterial});f.root.add(m)
 }
 f.preview=(k,u)=>{
  preview(k,u)
  const m=model(u||{sku:equipped()?.id})
  if(m){f.ghost.removeFromParent();f.ghost=m;m.traverse(c=>{if(c.isMesh)c.material=f.previewMaterial});f.root.add(m)}
 }
 const line=f.line=routing(f,items,inv,hint,network,flow,footprint)
 const distance=g.waterDistance
 g.waterDistance=u=>{
  if(!['motor','hand'].includes(u.kind))return distance(u)
  const b=box(u),edge=f.shore(u)
  return Math.hypot(Math.max(0,Math.abs(u.x-edge.x)-b.x),Math.max(0,Math.abs(u.z-edge.z)-b.z))
 }
 const sim=f.sim=hydraulics(f,items,network,flow)
 const Cuboid=f.ground.find(d=>d.p.kind==='bank').n.collider.shape.constructor
 f.refresh=()=>{
  refresh()
  for(const [u,v] of f.units){
   v.tag.removeFromParent()
   v.tag.update=()=>{} // The reticle is the only equipment label.
   const m=model(u);if(!m)continue
   const size=new T.Box3().setFromObject(m).getSize(new T.Vector3())
   const h=Math.min(size.y,2.4),r=box(u),side=u.sku?.startsWith('wind_')?.22:null
   v.body.setTranslation({x:u.x,y:u.y+h/2,z:u.z},true)
   const rotated=Math.round((u.r||0)/(Math.PI/2))%2
   v.body.collider(0).setShape(new Cuboid(side||Math.min(r.x,(rotated?size.z:size.x)*.5),h/2,side||Math.min(r.z,(rotated?size.x:size.z)*.5)))
   v.group.removeFromParent();m.position.copy(u);m.rotation.y=u.r||0;v.group=m;f.root.add(m)
  }
  line.rebuild()
 }
 const closest=f.closest.bind(f)
 f.closest=(r=3.1,unitsOnly=false)=>{
  const u=target()
  if(u&&Math.hypot(Math.max(0,Math.abs(u.x-w.player.root.position.x)-box(u).x),Math.max(0,Math.abs(u.z-w.player.root.position.z)-box(u).z))<r+.85)return u
  if(unitsOnly)return
  const p=closest(r)
  return p?.p?p:undefined
 }
 const use=f.use
 f.use=r=>{
  if(g.s.won||f.transferJob)return use(r)
  if(f.closest(r)?.kind==='hand'){
   const pump=f.closest(r)
   if(w.keys.has('ShiftLeft')||w.keys.has('ShiftRight')){
    pump.closed=!pump.closed;pump.strokeLeft=0;f.cranking=null;f.save();return f.msg(pump.closed?'Кран закрыт':'Кран открыт')
   }
   f.cranking=pump;if(f.guest)f.pulse=pump.id;sim.crank(pump);f.save();return
  }
  if(f.ghost||inv.hammer()||line.selected()||equipped())return use(r)
  const jet=catchable()
  if(jet){f.catchOutlet=jet;return f.msg('Держи E под струёй')}
  const u=f.closest(r)
  if((u?.sku==='bottling_line'||u?.sku==='ice_station')&&u.litres>0&&g.s.cup&&!g.s.pack.noVessel&&g.s.carry<g.capacity-1e-8){
   sim.exchange(u,false);f.action('scoop');f.save();return f.msg('Остаток собран')
  }
  if(u?.sku==='hand_crank'){u.spin=5;return f.msg('Генератор · 5 с')}
  if(u?.kind){
   if(sim.chest(u))return inv.open(u)
   if(u.kind==='motor'||u.kind==='hand'&&(w.keys.has('ShiftLeft')||w.keys.has('ShiftRight'))){
    u.closed=!u.closed;u.strokeLeft=0;f.cranking=null;f.save();return f.msg(u.closed?'Кран закрыт':'Кран открыт')
   }
   if(u.kind==='hand'){
    f.cranking=u;if(f.guest)f.pulse=u.id
    if(!sim.crank(u)&&!(u.handle>0))f.msg(g.status(u))
    return
   }
   if(sim.tank(u)){
    if(g.s.pack.noVessel)return f.msg('Нужна тара')
    if(!g.s.cup)return f.msg('Возьми стакан')
    const pour=g.s.carry>0&&(g.s.carry>=g.capacity-1e-8||w.keys.has('ShiftLeft')||w.keys.has('ShiftRight'))
    const q=sim.exchange(u,pour)
    if(!q)return f.msg(pour?'Бак полон':'Бак пуст')
    f.action(pour?'pour':'scoop');f.save()
    return f.msg((pour?'Перелито в бак ':'Набрано ')+(q<1-1e-8?Math.floor(q*1000+1e-7)+' мл':Math.floor(q+1e-8)+' л'))
   }
   return f.msg(g.status(u))
  }
  const c=line.target()
  if(c&&items[c.id].sub==='pipe'){
   c.closed=!c.closed;line.rebuild();f.save();return f.msg(c.closed?'Кран закрыт':'Кран открыт')
  }
  return use(r)
 }
 const dial=document.createElement('div')
 dial.style.cssText='position:absolute;left:50%;top:58%;transform:translateX(-50%);align-items:center;gap:8px;color:white;background:#091921e6;padding:5px 11px;border-radius:10px;font:600 14px/1.35 "Segoe UI",sans-serif;pointer-events:none;display:none;max-width:90%'
 dial.innerHTML='<i style="border-radius:50%;width:56px;height:56px;box-sizing:border-box;aspect-ratio:1;place-items:center;flex:0 0 56px;padding:0"><b style="background:#132431;border-radius:50%;width:48px;height:48px;display:grid;place-items:center;white-space:nowrap;font:700 11px/1 Arial;letter-spacing:-.3px"></b></i><span style="white-space:pre-line"></span>'
 hint.parentElement.append(dial)
 const meter=dial.firstChild,label=dial.lastChild
 function inspect(u,c){
  if(!u&&!c){dial.style.display='none';return}
  dial.style.display='flex'
  const n=sim.meter(u),pump=u?.kind==='motor'
  meter.style.display=n?'grid':'none'
  if(n){
   const q=Math.round(n.value),pct=Math.round(100*n.ratio)
   if(meter.dataset.pct!==String(pct)){
    meter.dataset.pct=String(pct)
    meter.style.background='conic-gradient(#ffc34e '+pct+'%,#40525d 0)'
   }
   if(meter.firstChild.textContent!==q+' Вт')meter.firstChild.textContent=q+' Вт'
  }
  const action=u?.kind==='hand'?' · Shift+E кран':pump?' · E кран':''
  const media=items[u?.mineral]
  const life=u?.kind==='filter'||u?.sku==='bottling_line'?('\n'+(media?media.title+' · '+(media.life?Math.ceil(100*u.life/media.life)+'%':'∞'):'Картридж не установлен')):''
  const text=u?(spec(u).title||'Станция')+'\n'+g.status(u)+action+life:items[c.id].title+(items[c.id].sub==='pipe'?(c.closed?' · E открыть':' · E закрыть'):'')
  const note=n?.idle?'Доступно '+Math.round(n.value)+' Вт':n&&n.ratio<1&&u.kind!=='gen'?'Питание '+Math.round(n.ratio*100)+'%':''
  const rate=c&&items[c.id].sub==='pipe'&&!c.closed?((line.rates.get(c)||0).toLocaleString('ru',{maximumFractionDigits:2})+' л/с'):''
  const caption=rate?text+' · '+rate:note?text+'\n'+note:text
  if(label.textContent!==caption)label.textContent=caption
 }
 const drops=new T.InstancedMesh(new T.SphereGeometry(1,6,5),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.8}),48*14)
 drops.frustumCulled=false;f.root.add(drops)
 const q=new T.Object3D(),clear=new T.Color(0x49cfff),mud=new T.Color(0x9c9b64)
 const sight=new T.Ray(),test=new T.Vector3()
 f.canCatch=leak=>{
  if(!leak.end||!g.s.cup||g.s.pack.noVessel||inv.active()||f.ghost||g.s.carry>=g.capacity-1e-8)return false
  w.camera.getWorldPosition(sight.origin);w.camera.getWorldDirection(sight.direction)
  if(sight.origin.distanceTo(leak.end)>3.4)return false
  for(let i=0;i<8;i++){
   const t=i*.05
   test.copy(leak.end).addScaledVector(leak.v,t*1.5);test.y+=t*.5-5*t*t
   if(test.y<leak.floor)break
   if(sight.distanceSqToPoint(test)<.0196)return true
  }
  return false
 }
 function catchable(){
  for(const leak of sim.sprays.values())if(f.canCatch(leak))return leak
 }

 function spill(){
  let count=0
  for(const [a,leak] of sim.sprays){
   const v=leak.v??=new T.Vector3(Math.sin(a.r),0,Math.cos(a.r))
   const end=leak.end??=f.units.get(a)?.group.getObjectByName('outlet')?.getWorldPosition(new T.Vector3())||new T.Vector3(a.x,a.y+.2,a.z).addScaledVector(v,.36)
   leak.floor=leak.c?.y??a.y
   const flight=(.5+Math.sqrt(.25+20*Math.max(.001,end.y-leak.floor)))/10
   for(let j=0;j<14;j++){
    const t=(g.s.elapsed/flight+j/14)%1*flight
    q.position.copy(end).addScaledVector(v,t*1.5);q.position.y+=t*.5-5*t*t
    if(q.position.y<leak.floor)continue
    q.position.x+=Math.sin(j*4)*t*.045;q.scale.setScalar(.034+t*.03);q.updateMatrix();drops.setColorAt(count,leak.clean?clear:mud);drops.setMatrixAt(count++,q.matrix)
   }
  }
  if(count)drops.instanceColor.needsUpdate=true
  drops.count=count;drops.instanceMatrix.needsUpdate=true
 }
 const draw=f.draw
 f.draw=(dt,paused)=>{
  f.hideCells()
  draw(dt,paused)
  if(paused)f.hideCells()
  for(const child of f.root.children){
   if(child!==line.layer&&child.children[0]?.geometry?.type==='TubeGeometry'&&child.children[0].geometry.parameters.radius===.075)child.visible=false
   if(child.geometry?.parameters?.radius===.095&&child.scale.x===.46)child.visible=false
  }
  for(const [u,{group}] of f.units){
   const rotor=group.getObjectByName('rotor'),bar=group.getObjectByName('charge'),lever=group.getObjectByName('lever')
   if(u.kind==='motor'){
    const lamp=group.getObjectByName('lamp')
    if(lamp){
     lamp.material.color.setHex(u.active?0x56ffc3:u.closed?0xef643a:0x274159)
     lamp.material.emissive.setHex(u.active?0x128665:0x000000)
    }
   }
   if(u.active&&!paused){
    group.traverse(part=>{if(part.name==='impeller')part.rotation.z-=dt*5.6})
   }
   if(u.kind==='filter'||u.sku==='bottling_line'){
    const media=items[u.mineral],ratio=media?.life?Math.min(1,(u.life??media.life)/media.life):1
    for(let i=0;i<4;i++){
     const m=group.getObjectByName('media'+i);if(!m)break
     m.visible=!!media;m.scale.y=.49*ratio;m.position.y=.23+.245*ratio
    }
   }
   if(rotor&&!paused)rotor.rotation.z+=dt*(u.sku==='wind_turbine'?2.4:1.55)*(1+.85*(f.rain||0))/Math.sqrt(group.scale.x)
   if(bar)bar.scale.x=Math.max(.001,(u.energy??72000)/72000)
   if(lever){
    const driving=!u.closed&&(u.handle>0||f.holding&&f.cranking?.id===u.id&&f.closest(3.2,true)===u)
    if(!paused){
     let phase=lever.userData.phase||0
     if(driving||phase)phase+=dt/.45
     lever.userData.phase=phase>=1?(driving?phase%1:0):phase
    }
    lever.rotation.z=.36-(u.spin>0?.55*Math.sin(g.s.elapsed*12):.94*Math.sin(lever.userData.phase*Math.PI||0))
   }
  }
  if(paused||g.s.won||line.selected()||f.ghost)dial.style.display='none'
  if(paused||g.s.won)return
  spill()
  if(f.ghost){
   const {pos,error}=f.spot(),sku=equipped()?.id
   const message=sku?.startsWith('conveyor')?f.beltHint({...pos,sku}):'ЛКМ поставить'
   hint.textContent=(items[sku]?.title||'Установка')+' · '+(error||message)+' · R поворот'
  }
  else if(!line.selected()){
   const u=target();inspect(u,u?null:line.target())
  }
  line.draw();inv.prompt()
  if(!f.holding)f.catchOutlet=null
  else if(f.cranking&&sim.sprays.has(f.cranking)&&f.canCatch(sim.sprays.get(f.cranking)))f.catchOutlet=sim.sprays.get(f.cranking)
  if(catchable())f.shortHint('Держи E · набрать из струи')
 }
 f.refresh()
}
