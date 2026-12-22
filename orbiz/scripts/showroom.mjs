import * as T from 'three'
import {equipment,updateStation} from './equipment.mjs'
import {stations,mediaIds} from './filtration.mjs'

const ids=[...stations,...mediaIds]
export const displayable=id=>ids.includes(id)
export function showroom(f,panel,items,icons){
 let renderer=null,frame=0,dismiss=null
 const stop=()=>{cancelAnimationFrame(frame);frame=0;dismiss?.();dismiss=null}
 f.events.signal.addEventListener('abort',()=>{
  stop();renderer?.dispose();renderer?.forceContextLoss();renderer=null
 },{once:true})
 function open(id,button){
  stop()
  const item=items[id],machine=stations.includes(id),additive=id.startsWith('mineral_')
  const row=button.closest('.row17')
  const dialog=document.createElement('div')
  dialog.className='exhibit';dialog.setAttribute('role','dialog');dialog.setAttribute('aria-label',item.title)
  const sub=machine?'Станция очистки':additive?'Добавка для розлива':'Сменный картридж'
  const detail=machine?(item.watts?item.watts.toLocaleString('ru')+' Вт':'Без электричества')+' · '+item.lps.toLocaleString('ru')+' л/с':additive?'Цена бутылки ×'+item.mult:'К множителю очистки +'+item.bonus.toLocaleString('ru')
  const guide=machine?'Подключи трубу от насоса или бака, а выход направь в чистый бак или цех. Установи картридж клавишей E.':(item.life?(additive?'Хватит на '+item.life+' бутылок.':'Ресурс '+item.life+' с при полной загрузке. При слабом потоке хватит дольше.'):'Замена не требуется.')+' Выбери в хотбаре и нажми E у '+(additive?'линии розлива.':'станции очистки.')
  dialog.innerHTML='<div class="exBody"><div class="exStage"></div><div class="exData"><small>'+sub+'</small><strong>'+item.title+'</strong><b>'+detail+'</b><p>'+guide+'</p><div class="exSocket"></div><div class="exActions"><button type="button">Назад</button></div></div></div>'
  panel.append(dialog)
  const stage=dialog.querySelector('.exStage'),back=dialog.querySelector('button'),actions=dialog.querySelector('.exActions')
  const buy=row.querySelector('button[data-id]'),copy=buy.cloneNode(true)
  copy.removeAttribute('data-id');copy.textContent=buy.disabled?buy.textContent:'Купить · '+buy.textContent
  copy.onclick=()=>{stop();buy.click()};actions.append(copy)
  for(const node of panel.children)if(node!==dialog)node.inert=true
  dismiss=()=>{dialog.remove();for(const node of panel.children)node.inert=false;if(button.isConnected)button.focus({preventScroll:true})}
  back.onclick=stop;dialog.onclick=e=>{if(e.target===dialog)stop()}
  back.focus({preventScroll:true})
  const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,80)
  try{
   renderer??=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'})
  }catch{
   stage.innerHTML='<img alt="" src="'+icons[id]+'">'
   return
  }
  stage.append(renderer.domElement)
  scene.add(new T.HemisphereLight(0xfffcfa,0xb7d2f6,1.92))
  for(const [x,y,z,light,power] of [[-2,4,3,0xfff8ea,2.38],[3,2,-3,0xc0eaff,2.85],[2,1,3,0xeaedff,.65]]){
   const l=new T.DirectionalLight(light,power)
   l.position.set(x,y,z);scene.add(l)
  }
  const model=equipment(id)
  scene.add(model)
  if(machine)updateStation(model,null,0,false)
  const bounds=new T.Box3().setFromObject(model,true),centre=bounds.getCenter(new T.Vector3()),size=bounds.getSize(new T.Vector3())
  const radius=Math.max(Math.hypot(size.x,size.z),size.y)*.65
  let az=.46,el=.36,drag=null,spin=!matchMedia('(prefers-reduced-motion: reduce)').matches,last=0,dirty=true
  if(machine){
   const bar=dialog.querySelector('.exSocket')
   for(const media of [null,...mediaIds.slice(0,7)]){
    const swatch=document.createElement('button')
    swatch.title=media?items[media].title:'Без картриджа';swatch.setAttribute('aria-label',swatch.title)
    swatch.innerHTML=media?'<img alt="" src="'+icons[media]+'">':'–'
    swatch.setAttribute('aria-pressed',String(!media))
    swatch.onclick=()=>{
     for(const child of bar.children)child.setAttribute('aria-pressed',String(child===swatch))
     updateStation(model,media,1,true);dirty=true;spin=false;az=.29;el=.22
    }
    bar.append(swatch)
   }
  }
  const hint=document.createElement('small');hint.textContent='Потяни, чтобы повернуть';stage.append(hint)
  stage.onpointerdown=e=>{drag=[e.clientX,e.clientY,az,el];spin=false;stage.setPointerCapture(e.pointerId)}
  stage.onpointermove=e=>{if(drag){az=drag[2]-(e.clientX-drag[0])*.012;el=T.MathUtils.clamp(drag[3]+(e.clientY-drag[1])*.009,-.39,1.32);dirty=true}}
  stage.onlostpointercapture=()=>{drag=null}
  stage.tabIndex=0;stage.setAttribute('aria-label','Повернуть модель стрелками')
  stage.onkeydown=e=>{
   if(!e.key.startsWith('Arrow'))return
   e.preventDefault();spin=false;dirty=true
   az+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0
   el=T.MathUtils.clamp(el+(e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0),-.39,1.32)
  }
  function show(now){
   if(panel.hidden||!dialog.isConnected){stop();return}
   frame=requestAnimationFrame(show)
   if(now-last<33)return
   const w=Math.min(680,Math.round(stage.clientWidth*1.5)),h=Math.min(680,Math.round(stage.clientHeight*1.5))
   if(!(w*h))return
   if(renderer.domElement.width!==w||renderer.domElement.height!==h){renderer.setSize(w,h,false);dirty=true}
   if(!spin&&!dirty)return
   if(spin)az+=Math.min(.045,(now-last)/1000)*.32
   last=now;dirty=false
   const aspect=stage.clientWidth/stage.clientHeight
   camera.top=radius/Math.min(1,aspect);camera.bottom=-camera.top;camera.right=camera.top*aspect;camera.left=-camera.right
   camera.position.setFromSphericalCoords(14,Math.PI/2-el,az).add(centre);camera.lookAt(centre);camera.updateProjectionMatrix()
   renderer.render(scene,camera)
  }
  frame=requestAnimationFrame(show)
 }
 return {open,stop,visible:()=>!!dismiss}
}
export const showroomCss=`
.supply17{background:linear-gradient(125deg,#174359,#0d2636 76%);outline:0;border:1px solid #718c99;border-radius:20px;box-shadow:0 12px 64px #010d1f99;padding:clamp(10px,2.2vw,20px);gap:10px;font:700 clamp(13px,1.9cqw,17px)/1.22 "Segoe UI",sans-serif}
.supply17 .stabs{border:0;gap:4px;padding-bottom:2px;scrollbar-width:thin}
.supply17 button,.supply17 .stabs button{border:1px solid #ffffff20;background:#ffffff0b;border-radius:8px;min-height:32px}
.supply17 .stabs button{padding:9px 5px}
.supply17 .stabs .sel{background:#a5ffe5;color:#103a38}
.supply17 .hd17{font-size:1.13em;padding:13px 0 10px 4px;color:#d7e9f2;text-shadow:none}
.supply17 .row17{border-left-width:3px;border-radius:10px;background:#113f3d;gap:10px;padding:5px 9px;margin:0 3px 6px 0}
.supply17 .row17.locked{background:#243643;color:#d4dde2;border-color:#3e5460;border-left-color:#708591}
.supply17 .row17 i,.supply17 .row17.locked i{background:#0b1c2a61;border-radius:7px;filter:none;opacity:1}
.supply17 .row17 .view3d{display:grid;place-items:center;position:relative;cursor:grab;width:3.26em;height:3.26em;flex:none}
.supply17 .row17 .view3d::after{content:"3D";position:absolute;bottom:0;right:0;font:700 9px "Segoe UI";color:#e1f4ff;background:#183245e8;padding:1px 3px;border-radius:3px}
.supply17 .row17 .view3d:is(:hover,:focus-visible){outline:2px solid #78ffe1;background:#38867d}
.supply17 .row17 span{overflow-wrap:anywhere;min-width:0}
.supply17 .row17 small{text-align:right;font-size:.81em;max-width:31%}
.supply17 .row17 button{font-variant-numeric:tabular-nums;background:#147d56}
.supply17 .row17 button:disabled{background:#445664;color:#cddbe2}
.supply17 section{scrollbar-color:#77aabb #1a3445;scrollbar-width:thin}
.supply17 .exhibit{position:absolute;inset:0;display:grid;place-items:center;background:#03101be8;border-radius:20px;z-index:9;padding:12px;overflow:auto}
.exBody{display:grid;grid-template-columns:1fr 1fr;width:min(100%,760px);border:1px solid #527482;border-radius:18px;background:#142f3e;overflow:hidden}
.exStage{position:relative;min-height:260px;cursor:grab;touch-action:none;background:radial-gradient(ellipse at 50% 40%,#357081,#0f2234 84%)}
.exStage:active{cursor:grabbing}
.exStage canvas,.exStage>img{width:100%;height:100%;position:absolute;inset:0}
.exStage small{position:absolute;bottom:10px;left:0;right:0;text-align:center;color:#c7e9ed;font-size:12px}
.exData{padding:clamp(12px,2.2vw,26px);display:flex;flex-direction:column;justify-content:center;gap:10px}
.exData small{color:#8fbdce;font-size:13px}.exData strong{font-size:1.34em}
.exData b{font-size:.92em;color:#84efd1}
.exData p{font-weight:500;line-height:1.42;font-size:.88em;color:#cee4ef;margin:0}
.exActions,.exSocket{display:flex;gap:5px}.exActions{margin-top:5px}
.exActions button{flex:1}
.exActions button+button{flex:1.5;background:#117e5b}.exActions button:disabled{background:#465c68}
.exSocket button{min-width:0;width:12%;aspect-ratio:1;padding:1px}.exSocket [aria-pressed=true]{border-color:#90fdd5;background:#347162}
@media(max-width:600px){
 .supply17 .row17{display:grid;grid-template-columns:auto 1fr auto;gap:2px 6px}
 .supply17 .row17 small{grid-area:2/2;max-width:none;text-align:left;margin:0}
 .supply17 .row17 i{grid-row:1/3}.supply17 .row17 button{grid-area:1/3/3;width:auto}
 .exBody{grid-template-columns:1fr}.exStage{min-height:clamp(135px,32vh,260px)}
}
`
