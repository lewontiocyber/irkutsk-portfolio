import {finish,casting} from './finish.mjs'
import {applyMaps} from './surfaces.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {plaque} from './signage.mjs'
const V=(...a)=>new T.Vector3(...a),dark=0x203443,iron=0x8cabb4,yellow=0xf5b439
export function shore(f){
 const geometry=[],w=f.w,g=f.net,body=w.player.body
 function add(geo,c,x,y,z,rx=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv');geo.rotateX(rx);geo.rotateZ(rz);geo.translate(x,y,z)
  const v=new T.Color(c),rgb=[]
  for(let i=0;i<geo.attributes.position.count;i++)rgb.push(v.r,v.g,v.b)
  geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geometry.push(geo)
 }
 const box=(x,y,z,a,b,d,c)=>add(new T.BoxGeometry(a,b,d),c,x,y,z)
 const tube=(x,y,z,r,h,c,rx,rz)=>add(new T.CylinderGeometry(r,r,h,r<.06?8:18,1,r===.033),c,x,y,z,rx,rz)
 for(const n of w.nodes.values())if(['bay-79','bay-80'].includes(n.a.id)&&!n.config.replaced)n.mesh.visible=false
 tube(-4,2.25,49.34,.53,4.5,0x307b83)
 tube(-4,1.05,48.92,.38,.84,0x307b83,Math.PI/2)
 for(const h of [.31,1.66,3.98])tube(-4,h,49.34,.58,.14,dark)
 add(new T.TorusGeometry(1,.53,14,20,Math.PI/2).rotateY(Math.PI/2),0x307b83,-4,4.5,50.34)
 tube(-4,5.5,62.34,.53,24,0x337984,Math.PI/2)
 for(let i=0;i<=6;i++){
  const z=50.4+3.9*i
  tube(-4,5.5,z,.596,.164,dark,Math.PI/2)
  tube(-4,5.5,z+.12,.558,.075,yellow,Math.PI/2)
 }
 for(const z of [58,68,74]){
  box(-4,4.82,z,2,.22,.38,dark)
  for(const a of [-1,1])box(-4+a*.79,2.4,z,.21,4.8,.26,iron)
 }
 const pipe=geometry.splice(0)
 box(-5.43,.31,47.87,1.18,.52,1.59,dark)
 box(-5.43,.93,48.21,1.17,.175,1.01,0x287a80)
 box(-5.43,.699,48.2,1.06,.4,.06,0x0a141b)
 for(const a of [-1,1])box(-5.43+a*.53,.67,47.95,.104,.49,1.37,iron)
 box(-5.43,.39,46.94,1.12,.155,.39,dark)
 for(let j=-2;j<10;j++)tube(-5.43,.555,46.98+j*.115,.051,.96,j%3?iron:yellow,0,Math.PI/2)
 plaque(f.root,'ПРИЁМ ГРУЗА',1.05,.15,-5.43,.936,47.695,true)
 const sign=f.root.children.at(-1)
 const paint=casting({roughness:.4,metalness:.46})
 applyMaps(paint,'steel',{repeat:1.8,bump:.03})
 function flush(name){
  const m=new T.Mesh(finish(mergeGeometries(geometry)),paint)
  m.name=name;m.receiveShadow=true;m.castShadow=true;f.root.add(m);geometry.length=0
 }
 const belt=geometry.splice(0)
 geometry.push(...pipe)
 for(const y of [.31,1.66,3.98])for(let i=0;i<12;i++){
  const t=i*Math.PI/6
  tube(-4+Math.sin(t)*.555,y+.078,49.34+Math.cos(t)*.555,.029,.041,iron)
 }
 flush('Труба')
 window.bindQuarryArt(w,'bay-79',[-4,1.2,49.5],[1.4,2.4,1.6],f.root.children.at(-1))
 geometry.push(...belt)
 for(let i=-3;i<=3;i++)add(new T.BoxGeometry(.076,.124,.029),i%2?dark:yellow,-5.43+i*.132,.265,47.062,0,-.55)
 flush('Приёмка')
 window.bindQuarryArt(w,'bay-80',[-5.43,.5,47.9],[1.18,1,1.65],f.root.children.at(-1),sign)
 const ladders=[]
 for(const d of f.props)if(d.p.kind==='ladder'){
  d.model.removeFromParent()
  const p=d.n.root.position,side=Math.abs(p.x)>47
  const axis=side?'x':'z',lateral=side?'z':'x',sign=Math.sign(p[axis]),edge=side?48:36
  ladders.push({axis,lateral,sign,edge,p})
  for(const a of [-1,1]){
   const v=p.clone();v[lateral]+=.54*a
   tube(v.x,-5.72,v.z,.052,12.56,yellow)
   for(let j=0;j<5;j++)box(v.x,-11.65+j*2.9,v.z,side?.31:.11,.095,side?.11:.31,dark)
  }
  for(let j=0;j<36;j++)tube(p.x,-11.78+j*.334,p.z,.033,1.09,j%5?iron:yellow,side?Math.PI/2:0,side?0:Math.PI/2)
  flush('Лестница')
  window.bindQuarryArt(w,d.n.a.id,[p.x,-5.875,p.z],side?[.25,12.25,1.3]:[1.3,12.25,.25],f.root.children.at(-1))
 }
 for(const d of f.props)if(d.tag)d.tag.removeFromParent()
 const near=p=>ladders.find(a=>Math.abs(p[a.axis]-a.p[a.axis])<1.38&&Math.abs(p[a.lateral]-a.p[a.lateral])<.87)
 const step=f.afterStep,home=f.home.bind(f),use=f.use
 let attached,auto=0,rearm=false,exit=0
 f.home=()=>{attached=null;auto=exit=0;home()}
 const key=w.keys
 f.use=r=>{
  const p=body.translation(),a=near(p)
  if(a&&!f.ghost&&!f.line.selected()){
   if(attached){attached=null;auto=0;rearm=true;return}
   attached=a;auto=p.y>.67?-1:1;exit=0;return
  }
  return use(r)
 }
 f.afterStep=()=>{
  const p=body.translation(),a=near(p),forward=key.has('KeyW'),back=key.has('KeyS')
  if(!forward&&!back)rearm=false
  if(attached&&(!a||key.has('Space')||key.has('KeyA')||key.has('KeyD'))){attached=null;rearm=true;auto=exit=0}
  const look=a&&-(a.axis==='x'?Math.sin(w.yaw):Math.cos(w.yaw))*a.sign
  if(!attached&&a&&!rearm&&forward&&look>.48&&p.y<.85){attached=a;auto=exit=0}
  if(!attached){step();return}
  const {axis,lateral,sign,edge}=attached
  const dt=Math.min(.05,w.physics.timestep||1/60)
  const dir=forward?1:back?-1:auto
  const goal=sign*(edge-.73)
  if(!exit){
   const dx=goal-p[axis]
   if(p.y>.8&&Math.abs(dx)>.06)p[axis]+=T.MathUtils.clamp(dx,-dt*3,dt*3)
   else{
    p[axis]=goal;p.y+=dir*dt*3.1
    if(p.y>=.96&&dir>0){p.y=.97;exit=1}
    if(dir<0&&p.y<=Math.max(-11.08,g.height+.19)){p.y=Math.max(-11.07,g.height+.19);attached=null;auto=0;rearm=true}
   }
  }else{
   p.y=.98;p[axis]+=sign*dt*3.35
   if(p[axis]*sign>edge+.54){attached=null;exit=auto=0;rearm=true}
  }
  p[lateral]+=T.MathUtils.clamp(a.p[lateral]-p[lateral],-dt*3,dt*3)
  body.setTranslation(p,true);body.setLinvel(V(),true)
 }
 const draw=f.draw
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  if(!paused&&!g.s.won&&!f.ghost&&performance.now()>f.until){
   const k=f.closest(2.9)?.p?.kind
   if(k==='cup')f.shortHint('E · взять стакан')
   if(k==='part')f.shortHint('E · забрать линзу')
   if(k==='finish')f.shortHint(g.s.part?(g.s.installed?'E · зажечь маяк':'E · установить линзу'):'Нужна линза из шлюза')
   if(k==='market'&&g.s.cup)f.shortHint('E · сдать всю воду   '+(g.price?('$'+(f.sim.price()/10).toFixed(2)+'/л'):''))
  }
  if(!paused&&near(body.translation())&&!f.ghost&&!g.s.won)f.shortHint(attached?'W / S · лестница    E · отпустить':'E · лестница')
 }
 // Reject pointer-lock recenter spikes without accumulating stale input across a pause.
 const look=w.lookWithMouse,opts={signal:f.events.signal}
 let discard=false
 document.addEventListener('pointerlockchange',()=>{discard=true},opts)
 w.lookWithMouse=e=>{
  const x=e.movementX,y=e.movementY,d=Math.hypot(x,y)
  if(!Number.isFinite(d)||d>380||discard&&d>48){discard=false;return}
  discard=false
  const k=Math.min(1,105/Math.max(1,d))
  look.call(w,{movementX:x*k,movementY:y*k})
 }
 f.events.signal.addEventListener('abort',()=>{w.lookWithMouse=look},{once:true})
}
