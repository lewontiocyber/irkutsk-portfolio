import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {vessel,accessory} from './hand.mjs'
import {equipment} from './equipment.mjs'

const ink=0x172c40,boot=0x12212a,orange=0xf16a22,white=0xf6f5da,amber=0xffb521
const group=(root,x=0,y=0,z=0)=>{
 const o=new T.Group();root.add(o);o.position.set(x,y,z);return o
}
function piece(root,geo,c,x,y,z){
 const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.65}))
 root.add(m);m.position.set(x,y,z);return m
}
const box=(o,c,x,y,z,a,b,d,r=.025)=>piece(o,new RoundedBoxGeometry(a,b,d,1,r),c,x,y,z)
const tube=(o,c,x,y,z,r,h)=>piece(o,new T.CylinderGeometry(r,r,h,18),c,x,y,z)
function free(root){
 root?.removeFromParent()
 root?.traverse(m=>{if(m.isMesh){m.geometry.dispose();m.material.dispose()}})
}
export function worker(f,nick){
 const root=group(f.root),body=group(root,0,-.897),head=group(body,0,1.455)
 const tag=document.createElement('canvas');tag.width=512;tag.height=88
 const c=tag.getContext('2d')
 c.font='700 44px system-ui';c.textAlign='center'
 const w=Math.min(510,c.measureText(nick).width+44)
 c.fillStyle='#061d2be0';c.beginPath();c.roundRect(256-w/2,6,w,76,24);c.fill()
 c.fillStyle='#efffff';c.fillText(nick,256,59,465)
 const map=new T.CanvasTexture(tag);map.colorSpace=T.SRGBColorSpace
 const label=new T.Sprite(new T.SpriteMaterial({map,depthWrite:false,transparent:true}))
 label.position.y=1.19;label.scale.set(2.4,.4125,1);root.add(label)
 root.name='crew';root.visible=false
 box(body,ink,0,.81,0,.42,.21,.33,.07)
 box(body,orange,0,1.093,0,.49,.59,.344,.085)
 box(body,ink,0,.866,0,.51,.096,.36)
 box(body,white,0,1.03,0,.496,.065,.352)
 box(body,ink,0,1.165,-.175,.017,.37,.017)
 box(body,amber,0,.87,-.187,.098,.067,.024)
 box(body,ink,0,1.16,.206,.36,.422,.163,.045)
 box(body,0x34627c,0,1.15,.297,.283,.29,.04)
 box(body,white,0,1.2,.322,.24,.046,.017)
 tube(body,ink,0,1.377,0,.16,.12)
 box(head,0x263e50,0,.084,0,.37,.337,.35,.102)
 box(head,boot,0,.102,-.151,.372,.16,.115,.056)
 box(head,0x50c6dd,0,.106,-.179,.327,.109,.083,.038)
 box(head,0xc0fbff,.075,.132,-.222,.101,.016,.006)
 box(head,amber,0,.269,0,.415,.213,.403,.097)
 box(head,amber,0,.205,-.045,.469,.056,.493)
 box(head,ink,0,.288,-.202,.145,.09,.055)
 box(head,white,0,.288,-.233,.106,.056,.014)
 const legs=[],arms=[]
 for(const side of [-1,1]){
  const x=side*.124
  box(body,white,x,1.202,-.167,.052,.294,.022)
  box(head,ink,side*.198,.08,0,.069,.151,.117)
  const leg=group(body,x,.802);legs.push(leg)
  box(leg,0x285069,0,-.204,0,.197,.409,.237,.055)
  const knee=group(leg,0,-.392)
  box(knee,ink,0,-.127,0,.177,.344,.196,.034)
  box(knee,0x44576a,0,-.02,-.102,.157,.15,.057)
  tube(knee,white,0,-.235,0,.125,.043)
  box(knee,boot,0,-.312,-.045,.209,.173,.329,.049)
  box(knee,0x304353,0,-.385,-.045,.214,.045,.335)
  const arm=group(body,side*.311,1.298),elbow=group(arm,0,-.308)
  box(arm,orange,0,-.125,0,.174,.378,.21,.071)
  tube(arm,white,0,-.191,0,.111,.052)
  box(elbow,ink,0,-.116,0,.154,.328,.169,.054)
  tube(elbow,amber,0,-.23,0,.091,.052)
  box(elbow,boot,0,-.314,0,.155,.156,.145,.047)
  box(elbow,0x405765,-side*.072,-.291,-.044,.063,.097,.06)
  arms.push({arm,elbow})
 }
 const grip=group(arms[1].elbow,0,-.32)
 let held='',prop,model,owned=false,phase=0,speed=0
 function replace(id){
  if(owned)free(prop);else prop?.removeFromParent()
  held=id;prop=model=null;owned=true
  if(!id)return
  if(/^v[0-9]$/.test(id)){
   model=vessel(Number(id[1]));prop=model.group
   prop.scale.setScalar(id==='v0'?.58:.7)
   prop.position.set(-.088,-.091,-.065)
  }else if(id==='hammer'){
   prop=new T.Group();box(prop,0xb26833,0,.06,0,.045,.43,.045)
   box(prop,0x899aa4,0,.245,0,.083,.095,.258)
  }else if(f.catalog[id]?.kind){
   prop=equipment(id);owned=false
   const bounds=new T.Box3().setFromObject(prop),size=bounds.getSize(new T.Vector3())
   prop.scale.multiplyScalar(.36/Math.max(size.x,size.y,size.z));prop.position.set(-.14,-.07,-.09)
  }else if(f.catalog[id]){
   if(['pipe','wire'].includes(f.catalog[id].sub)){
    prop=new T.Group();tube(prop,id.startsWith('wire')?0x513524:0x356a88,0,0,0,.04,.45)
    for(const n of [-1,1])tube(prop,amber,0,n*.17,0,.053,.04)
   }else{prop=accessory(id);prop.scale.setScalar(.7);prop.position.set(-.13,-.08,-.06)}
  }else return
  prop.name='held';grip.add(prop)
 }
 function pose(p,dt,distance){
  if(held!==p.tool)replace(p.tool)
  model?.update(p.level,p.clean)
  speed=T.MathUtils.lerp(speed,Math.min(1,distance/Math.max(.001,dt*3)),1-Math.exp(-11*dt))
  phase+=dt*(6+speed*5)
  const stride=speed<.08?0:Math.sin(phase)*speed
  body.position.y=-.897+.042*Math.abs(stride)
  head.rotation.x=-p.pitch*.57
  for(let i=0;i<2;i++){
   const swing=i?stride:-stride,{arm,elbow}=arms[i]
   legs[i].rotation.x=swing*.55;legs[i].children[1].rotation.x=-Math.max(0,-swing)*.47
   arm.rotation.x=i&&prop ? .42+swing*.08:-swing*.35
   elbow.rotation.x=i&&prop?1.19-p.pitch*.23:.15
  }
  grip.rotation.x=-arms[1].arm.rotation.x-arms[1].elbow.rotation.x
  root.rotation.y+=Math.atan2(Math.sin(p.yaw-root.rotation.y),Math.cos(p.yaw-root.rotation.y))*(1-Math.exp(-16*dt))
 }
 return {o:root,pose,dispose(){replace('');map.dispose();label.material.dispose();free(root)}}
}
export function roster(f,hud,id,guest,peers){
 const el=document.createElement('section')
 el.style.cssText='position:absolute;z-index:60;top:12%;left:50%;transform:translateX(-50%);width:min(420px,90%);max-height:76%;overflow:auto;box-sizing:border-box;padding:16px 21px;color:#eff8ff;background:#0c1c2af5;border:1px solid #587084;border-radius:14px;box-shadow:0 12px 45px #06182666;font:600 15px/1.5 system-ui;pointer-events:none'
 el.hidden=true;hud.append(el)
 let last=''
 const update=()=>{
  if(el.hidden)return
  const rows=[{id,nick:f.myNick||'Я',host:!guest,ping:f.ping,tool:f.heldItem()},...peers.values()].sort((a,b)=>+b.host-+a.host||a.id.localeCompare(b.id))
  const key=rows.map(p=>p.id+p.nick+p.tool+p.ping).join()+f.ping
  if(key===last)return
  last=key;el.replaceChildren()
  const title=document.createElement('strong');title.style.cssText='display:block;font-size:19px;padding-bottom:10px'
  title.textContent='F8 · Сеть   /   Игроки  ·  '+rows.length+(f.ping!=null?'   ·   '+f.ping+' мс':'');el.append(title)
  for(const p of rows){
   const line=document.createElement('div'),label=document.createElement('span'),item=document.createElement('span')
   line.style.cssText='display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 0;border-top:1px solid #ffffff24'
   label.style.color=p.id===id?'#74ebbd':'#f6fbff'
   label.textContent=(p.host?'★ ':'')+p.nick+(p.id===id?' · ты':'')
   item.style.cssText='color:#b0cddd;font-size:13px;text-align:right'
   item.textContent=p.tool==='hammer'?'Молоток':f.catalog[p.tool]?.title||'—'
   const latency=document.createElement('span');latency.textContent=Number.isFinite(p.ping)?p.ping+' мс':'—';latency.style.cssText='font-variant-numeric:tabular-nums;min-width:60px;text-align:right;color:'+(p.ping>200?'#ff9b80':p.ping>95?'#ffda84':'#76edc2');item.style.marginLeft='auto';line.append(label,item,latency);el.append(line)
  }
 }
 const opts={capture:true,signal:f.events.signal}
 window.addEventListener('keydown',e=>{
  if(e.code!=='Tab'||!f.ready||f.w.ui.paused()||e.target.closest?.('input,textarea,dialog'))return
  e.preventDefault();e.stopImmediatePropagation();el.hidden=false;update()
 },opts)
 const hide=()=>el.hidden=true
 window.addEventListener('keyup',e=>{if(e.code==='Tab')hide()},opts)
 window.addEventListener('blur',hide,opts)
 f.events.signal.addEventListener('abort',()=>el.remove(),{once:true})
 return update
}
