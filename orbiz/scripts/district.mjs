import * as T from 'three'
import {group,kit} from './props.mjs'
import {plaque} from './signage.mjs'
const blue=0x304960,steel=0x889da7,ink=0x182737,gold=0xf3ac37,white=0xe0e7e4,red=0xc54c29
const trucks=[
 ['Вихрь 40',45000,40000,4800,12,0xff9634],
 ['Атлас 180',280000,180000,28000,16,0x24aca9],
 ['Полюс 600',1600000,600000,85000,20,0xd53536]
]
// Recipe, setup in dollars, batch litres, seconds, value per litre, machine colour.
export const processes=[
 ['Дистиллят',25,5,6,.49,0x61d4ef],['Газированная вода',90,16,9,.68,0x34baba],
 ['Лимонад',340,40,12,.87,0xffc33e],['Энергетик',1100,75,14,1.05,0xe75047],
 ['Технический пар',4000,300,18,.61,0xb4bfcd],['Водород',12000,500,24,1.25,0x7387fd]
]
const fmt=x=>Math.round(x).toLocaleString('ru')
const fleet=()=>({machines:{},lots:0,truck:-1,x:8,z:54,load:0,route:0,delivered:0})
function vehicle(root,id){
 const rig=group(root),part=kit(rig),{box,tube,ball}=part
 const paint=trucks[id][5],l=3.5+id*.66
 box(ink,0,.76,0,l+2,.36,1.66)
 const nose=l/2+.24
 box(paint,nose,1.62,0,1.62,1.98,1.94)
 box(ink,nose+.47,1.08,0,.89,.41,1.88)
 box(0x243849,nose+.08,2,0,1.51,.79,1.98)
 box(paint,nose,2.52,0,1.75,.24,2.07)
 box(ink,nose+.847,1.39,0,.11,.44,1.06)
 for(let i=0;i<4;i++)box(steel,nose+.917,1.21+i*.09,0,.04,.034,.95)
 for(const j of [-1,1]){
  box(white,nose+.86,1.38,j*.693,.11,.25,.31)
  box(paint,nose-.31,2.06,j,.11,.96,.08)
  box(ink,nose+.55,2.05,j*1.14,.24,.31,.16)
  box(gold,nose,2.71,j*.61,.27,.12,.17)
  box(steel,-.88,1.02,j*.95,l,.12,.11)
 }
 tube(steel,-.75,1.88,0,.86,l,0,0,Math.PI/2)
 for(const side of [-1,1])ball(white,-.75+side*l/2,1.88,0,.28,.84,.84)
 for(let i=-1;i<=1;i++)tube(i?ink:paint,-.75+i*l*.39,1.88,0,.887,i?.094:.48,0,0,Math.PI/2)
 for(let i=0;i<=id;i++)tube(paint,-1+i*.7,2.8,0,.231,.14)
 for(let i=0;i<2+id;i++)for(const d of [-1,1]){
  const x=i===0?nose:-l/2+(i-1)*1.01
  tube(0x121a22,x,.554,d*.93,.54,.35,Math.PI/2)
  tube(steel,x,.554,d*1.119,.31,.06,Math.PI/2)
  tube(ink,x,.554,d*1.156,.15,.06,Math.PI/2)
 }
 part.finish().castShadow=true
 return rig
}
function ruins(root,shop,market){
 const city=group(root),parts=kit(city),{box,tube}=parts
 let seed=9107
 const rand=()=>((seed=seed*16807%2147483647)/2147483647)
 for(let i=0;i<43;i++){
  const x=i<22?(i-10)*8.6:i%2?97:-97,z=i<22?-70-rand()*12:(i-32)*5.82
  const side=i<22?1:x>0?-1:1,levels=4+Math.floor(rand()*10)
  const tint=[0x495253,0x62544b,0x625e5e,0x383c46][i%4]
  for(let j=0;j<levels;j++){
   const h=j*3.4
   const damaged=j>levels-4
   box(tint,x,h+1.53,z,6.45,3.35,5.75,0,0,damaged?.03*(j-levels+4):0)
   box(ink,x,h+3.1,z,6.73,.35,5.96)
   for(let v=-1;v<=1;v++){
    if(damaged&&rand()<.42)continue
    box(rand()>.87?0xfead41:0x151f26,x+(i<22?v*1.86:side*3.24),h+1.8,z+(i<22?2.89:v*1.74),i<22?1.26:.12,1.56,i<22?.12:1)
   }
  }
  for(let j=0;j<8;j++)box(tint,x+rand()*5-2.5,levels*3.4,z+rand()*4-2,.67,rand()*6+.8,1.4,rand()-.5,0,rand()-.5)
 }
 for(let i=0;i<65;i++){
   const side=i%2?1:-1
   box(i%3?0x484644:0x615e55,side*(89+rand()*2),.5,rand()*98-49,1+rand()*2,.44+rand()*1.7,1+rand()*3,rand(),rand(),-.4)
 }
 // Broken expressway, arcades and avenues of the flooded port
 for(let j=0;j<20;j++){
   const x=-86+j*9
   if(j===8||j===9)continue
   box(0x454451,x,10,-55,8.94,.83,7,0,0,j===7?-.18:j===10?.23:0)
   box(0x68626a,x,5,-55,1.52,10,2.4)
   box(gold,x,10.5,-52,8.97,.35,.21)
   box(white,x,10.46,-55,4,.06,.12)
 }
 // Rusted gantries and suspended carriers across the industrial canal
 for(const x of [-36,26]){
  for(const z of [-40,40]){
   for(const a of [-1,1]){
    box(0x9b4432,x+2*a,10,z,.54,20,.67,0,0,.052*a)
    for(let i=0;i<5;i++)box(0xf79635,x,2+i*4,z,4.7,.19,.25,0,0,a*.6)
   }
  }
  for(const a of [-1,1])box(gold,x+a,20,0,.5,.94,86)
  for(let i=-19;i<=19;i++)box(red,x,20.56,i*2,2.4,.15,.22)
  const Z=x*.43
  for(const a of [-1,1])tube(ink,x+a,16,Z,.068,8)
  box(x>0?blue:red,x,11,Z,3,2.4,6)
  for(let i=-6;i<=6;i++)box(steel,x,11,Z+i*.45,3.04,2.43,.052)
 }
 for(const sign of [-1,1]){
  const X=sign*68
  box(0x303640,X,.018,0,38,.024,119)
  for(let i=-9;i<=9;i++){
   box(white,X,.038,i*6,.18,.01,2.85)
   for(const a of [-1,1])box(gold,X+a*6,.039,i*6,.114,.01,6)
  }
  for(const z of [-28,0,28]){
   const x=X+sign*11
   box(0x434047,x,5,z,6,10,12)
   for(let j=0;j<3;j++){
    box(ink,x-sign*3.1,2.3+3*j,z,.29,1.3,11)
    for(let k=-2;k<=2;k++)box(j===1?gold:steel,x-sign*3.26,2.3+3*j,z+k*2,.09,.96,.93)
   }
   box(red,x,10,z,6.6,.59,12.3,0,0,.07)
  }
  for(let i=0;i<10;i++){
    const x=(i-5)*18,z=sign*92
    box(i%2?steel:blue,x,18,z,15,37+i%4*6,14)
    for(let j=0;j<10;j++)box(ink,x,3+j*3,z-sign*7.1,14,1.26,.2)
  }
 }
 for(const x of [-32,32]){
   for(const z of [51.5,56.5]){tube(gold,x,2.6,z,.13,5.2);box(ink,x,3,z,.29,.45,.29)}
   box(ink,x,5.2,54,.44,.36,5.4)
 }
 // A new freight canopy follows the real shop and intake, including edited maps.
 const front=shop.z-5.19
 box(ink,shop.x,3.63,front,8.55,.95,.12)
 plaque(city,'ДЕПО   /   03',4,.72,shop.x,3.6,front-.08,true,'#251d1b','#ffbe58')
 for(const a of [-1,1]){
  const X=shop.x+a*3.59
  box(red,X,1.56,front,.39,3.12,.33)
  for(let i=0;i<5;i++)box(gold,X,.26+.54*i,front-.2,.45,.2,.08,0,0,.47)
  tube(ink,X,5.23,shop.z-1,.46,3.6)
  for(const h of [6.25,6.64])tube(red,X,h,shop.z-1,.467,.19)
 }
 if(market){
   const {x,z}=market
   box(red,x,2.96,z,4.22,.35,2.9)
   for(const a of [-1,1]){
     box(ink,x+a*1.82,1.44,z,.22,2.88,.28)
     tube(gold,x+a*1.59,1.33,z,.081,2.66)
     plaque(city,'СТАНЦИЯ СЛИВА  03',3.65,.53,x,2.93,z+a*1.48,a<0,'#2b1e19','#ffe8cb')
   }
 }
 box(red,-4,3.62,48,5.55,.28,4.4)
 box(ink,3,4.34,47,9,.5,7.9)
 for(let j=0;j<5;j++)box(gold,-.3+j*1.6,4.75,47,1.1,.35,6.3,0,0,.17)
 plaque(city,'ДЕПО  /  03',7,1.29,3,4.42,42.92,true,'#251d1b','#ffbe58')
 plaque(city,'ГРУЗОВОЙ ТЕРМИНАЛ',5.36,.71,-4,3.63,45.73,true)
 plaque(city,'СЛИВ   /   E',6,1.1,-32,5.37,54,false)
 plaque(city,'ЗАБОР   /   E',6,1.1,32,5.37,54,false)
 parts.finish()
 return city
}
function fracture(root){
 const fx=group(root),part=kit(fx)
 // Fragments on the far rim of the basin, with glowing mineral seams.
 for(let i=0;i<25;i++){
  const h=3+9*Math.sin(i*.94)**2,x=(i-12)*4.2,z=-60+Math.cos(i)*2
  part.box(i%2?0x433334:0x362c36,x,h*.23,z,3.81,h,4,.27,0,.38)
  part.box(i%3?0xff8440:0xffcb65,x,h*.22,z+2.18,.19,h*.88,.31,.27,0,.38)
 }
 part.finish()
 return fx
}
export function district(f,hud,shop){
 const g=f.net,w=f.w,signal=f.events.signal
 const state=()=>g.s.industry??=fleet()
 const shift=()=>g.s.city?3:g.s.flood?2:1

 const range=()=>shift()===3?100:shift()===2?5:1
 f.industrial=range
 let city,scar,driving=false,speed=0,mode='truck',previous=null,direction=1
 const models=new Map(),keys=new Set()
 f.cityReveal=()=>{
  if(!city)city=ruins(f.root,shop,f.props.find(d=>d.p.kind==="market")?.model.getWorldPosition(new T.Vector3()))
  city.visible=true
 }
 // Settle legacy remote factories once. Never draw water without a pipe.
 if(!f.guest&&g.s.industry?.machines){
  for(const [key,line] of Object.entries(state().machines)){
   const r=processes[key]
   if(r)g.s.money+=10*(r[1]+(line.stock+line.input)*r[4])
  }
  state().machines={}
 }
 const modal=document.createElement('dialog')
 modal.className='pitFactory'
 modal.style.cssText='width:min(720px,94vw);max-height:88vh;overflow:auto;background:#0b1722;color:#eef6fa;border:1px solid #536775;border-radius:20px;padding:20px;box-shadow:0 12px 70px #0009;font:500 14px/1.45 Segoe UI,sans-serif'
 const caption=document.createElement('div')
 caption.style.cssText='position:absolute;bottom:12%;left:50%;transform:translateX(-50%);background:#061a27ec;border:1px solid #ccdce444;border-radius:12px;padding:12px;color:white;font:600 15px Segoe UI;text-align:center;min-width:55%;pointer-events:none'
 caption.hidden=true;hud.append(caption)
 const message=document.createElement('p');message.style.color='#ffca72'
 const make=(tag,label,parent=modal)=>{const a=document.createElement(tag);a.textContent=label;parent.append(a);return a}
 function btn(parent,label,fn,primary){
  const a=make('button',label,parent)
  a.style.cssText='font:600 14px Segoe UI;padding:10px 14px;border:1px solid #97c8de39;border-radius:10px;margin:3px;cursor:pointer;background:'+(primary?'#ffbf6b;color:#151c21':'#203545;color:#e5f6ff')
  a.onclick=()=>{message.textContent='';fn();if(modal.open)render()}
  return a
 }
 const pay=cost=>{
  if(g.s.money<cost*10){message.textContent='Не хватает $'+fmt(cost-g.s.money/10);return false}
  g.s.money-=cost*10;return true
 }
 function sale(n,price){
  g.s.money+=n*price*10;g.s.sold+=n
  message.textContent='Продано '+fmt(n)+' л за $'+fmt(n*price)
 }
 function render(){
  const s=g.s,d=state(),vehicle=mode==='truck'
  const scroll=modal.scrollTop
  modal.replaceChildren()
  const head=make('div','')
  head.style.cssText='display:flex;align-items:center;justify-content:space-between;color:#91c9ef;letter-spacing:1px'
  make('strong','ГИДРОУЗЕЛ  07    /    СМЕНА '+shift()+'     ·     $'+fmt(s.money/10),head)
  btn(head,'Закрыть ×',()=>modal.close())
  make('p','За переработкой — в магазин. Установите оборудование, подключите воду и электричество.')
  btn(modal,'Сохранить',()=>{f.save();message.textContent=f.unsaved?'Хранилище недоступно':'Сохранено в этом браузере'})
  modal.append(message)
  const row=()=>{const r=make('div','');r.style.cssText='display:flex;align-items:center;gap:12px;flex-wrap:wrap;border-top:1px solid #ffffff20;padding:10px 0';return r}
  const label=(r,name,sub,color)=>{
   const a=make('div','',r);a.style.cssText='flex:1;min-width:180px;padding-left:13px;border-left:3px solid #'+color.toString(16).padStart(6,'0')
   make('strong',name,a).style.fontSize='16px'
   make('div',sub,a).style.color='#acc4d3'
  }
  if(vehicle){
   if(!s.city){make('p','Автоколонна прибудет в третью смену.');return}
   make('strong','Доставлено: '+fmt(d.delivered)+' л  ·  Рейсов: '+fmt(d.route));make('p','W/S — газ и задний ход, A/D — руль. У берега набери воду, сдай у терминала на юге. E — насос или сдача, V — выйти. Загрузка занимает несколько секунд.')
   for(const [i,[name,cost,cap,rate,limit,c]] of trucks.entries()){
    const a=row()
    label(a,name,fmt(cap)+' л   ·   '+fmt(rate)+' л/с   ·   '+Math.round(limit*3.6)+' км/ч',c)
    if(d.truck===i)btn(a,'За руль · '+fmt(d.load)+' л',()=>{modal.close();driving=true;speed=0;keys.clear();w.keys.clear();f.cancel();f.holding=false},true)
    else if(d.truck<i)btn(a,'Купить · $'+fmt(cost),()=>{
     if(d.load>0){message.textContent='Сначала разгрузите цистерну';return}
     if(pay(cost)){d.truck=i;f.save()}
    })
    else make('span','Заменена',a)
   }
  }
  modal.scrollTop=scroll
 }
 f.depot=()=>{
  if(modal.open){modal.close();return}
  if(f.guest){f.msg('Цехами и гаражом управляет хозяин комнаты');return}
  if(f.cinematic||g.s.won||driving||f.ghost)return
  document.exitPointerLock?.();w.keys.clear();f.holding=false;message.textContent=''
  ;(document.fullscreenElement||document.body).append(modal);render();modal.showModal()
 }
 const park=()=>{driving=false;speed=0;keys.clear();w.keys.clear();caption.hidden=true;f.save()}
 function input(e){
  if(modal.open){
   e.stopImmediatePropagation()
   if(e.code==='KeyN'&&!e.repeat)modal.close()
   return
  }
  if(w.ui.paused()||f.cinematic||e.ctrlKey||e.altKey||e.metaKey||e.target.closest?.('input,textarea,dialog'))return
  if(e.code==='KeyN'&&!e.repeat&&!driving){e.preventDefault();e.stopImmediatePropagation();f.depot();return}
  if(!driving||['Escape','F5','F11','KeyP'].includes(e.code))return
  e.preventDefault();e.stopImmediatePropagation();keys.add(e.code)
  if(e.code==='KeyV')park()
 }
 window.addEventListener('keydown',input,{capture:true,signal})
 window.addEventListener('keyup',e=>keys.delete(e.code),{signal})
 window.addEventListener('blur',()=>keys.clear(),{signal})
 signal.addEventListener('abort',()=>{modal.remove();caption.remove()},{once:true})
 const draw=f.draw
 let last=0
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  const d=state(),s=g.s
  if(modal.open&&performance.now()-last>220){
   last=performance.now();for(const n of modal.querySelectorAll('.processStatus'))n.update()
  }
  if(f.cinematic||s.won||!s.city){
   if(driving)park()
   if((f.cinematic||s.won)&&modal.open)modal.close()
  }
  if(s.flood&&!s.city&&!f.cinematic&&!scar)scar=fracture(f.root)
  if(scar)scar.visible=!!s.flood&&!s.city
  if(city&&!s.city)city.visible=false
  const urban=!!(s.city&&city?.visible)
  if(urban!==f.inTown){
    f.inTown=urban
    for(const name of ['Долина','oldDam']){const o=f.root.getObjectByName(name);if(o)o.visible=!urban}
    if(!f.daySky)f.daySky=w.scene.background?.clone()
    if(f.daySky?.isColor)w.scene.background.copy(urban?new T.Color(0xe4ac87):f.daySky)
  }
  if(s.city&&!f.cinematic&&!city?.visible)f.cityReveal()
  if(s.city){
   for(const [u,{group:mesh}] of f.units){
    if(!mesh||!(f.sim.tank(u)||['motor','filter'].includes(u.kind))||mesh.userData.upgrade)continue
    mesh.userData.upgrade=true
    const shield=kit(mesh)
    const b=new T.Box3().setFromObject(mesh),size=b.getSize(new T.Vector3())
    if(size.length()<=0)continue
    const x=size.x/2,z=size.z/2,y=size.y
    for(const a of [-1,1]){
     shield.box(gold,a*x,.48*y,0,.063,.87*y,2*z+.08)
     for(const m of [-1,1])shield.box(ink,a*x,.51*y,m*z,.094,y,.104)
     shield.box(ink,0,y*.84,a*z,2*x,.12,.064)
     for(let i=0;i<5;i++)shield.box(white,(i-2)*x*.31,y*.84,a*(z+.05),x*.15,.1,.036,0,0,.35)
    }
    if(u.kind==='tank'){
     shield.tube(steel,0,y+.045,0,Math.min(x,z)*.65,.12)
     shield.tube(ink,0,y+.13,0,Math.min(x,z)*.48,.093)
     for(const m of [-1,1])shield.tube(red,x*m*.74,y*.54,z*.93,.053,y)
    }else if(u.kind==='motor'){
     for(let j=0;j<6;j++)shield.box(steel,(j-2.5)*x*.31,y*1.01,0,x*.12,.063,z*1.38)
     shield.tube(red,.75*x,1.02*y,-.63*z,.086,.34*y)
    }else for(let j=0;j<3;j++)shield.tube(j===1?blue:steel,(j-1)*x*.56,y*.73,z,.075,y*.55)
    shield.finish()
   }
  }
  if(previous!==d.truck){
    if(previous!=null&&models.has(previous))models.get(previous).visible=false
    previous=d.truck
    if(trucks[previous]){
     if(!models.has(previous))models.set(previous,vehicle(f.root,previous))
     models.get(previous).visible=true
    }
  }
  const car=models.get(d.truck)
  if(!car)return
  if(f.guest){
    car.position.z=d.z;car.rotation.y=d.yaw||0
    if(car.userData.active&&Math.abs(d.x-car.position.x)<10){
     if(Math.abs(d.x-car.position.x)>.15)direction=Math.sign(d.x-car.position.x)
     car.position.x=T.MathUtils.damp(car.position.x,d.x,9,dt)

    }else car.position.set(d.x,.025,d.z)
    car.userData.active=true
  }else car.position.set(d.x,.025,d.z)
  if(paused||!driving){if(!f.guest)car.rotation.y=d.yaw||0;caption.hidden=true;return}
  const [, ,cap,rate,limit]=trucks[d.truck]
  const pressed=(a,b)=>Number(keys.has(a))-Number(keys.has(b))
  const gas=pressed('KeyW','KeyS'),turn=pressed('KeyD','KeyA')
  const near=Math.hypot(Math.max(0,Math.abs(d.x)-48),Math.max(0,Math.abs(d.z)-36))
  const gate=Math.hypot(d.x+32,d.z-54)<6||Math.hypot(d.x+4,d.z-48)<7
  const pump=near<8,work=keys.has('KeyE')&&(pump||gate)
  speed=T.MathUtils.damp(speed,work||keys.has('Space')?0:gas*limit,work||keys.has('Space')?11:4,dt)
  const blocked=(x,z)=>Math.abs(x)>89||Math.abs(z)>60||(Math.abs(x)<48&&Math.abs(z)<36)||
   (Math.abs(Math.abs(x)-79)<3&&Math.abs(z-Math.round(z/28)*28)<6&&Math.abs(z)<35)||
   (Math.abs(z+55)<1.2&&Math.abs(x+86-9*Math.round((x+86)/9))<.8)||
   (Math.abs(x-shop.x)<4&&Math.abs(z-shop.z+2)<3)||Math.hypot(x+15,z-38)<2||
   g.units.some(u=>Math.hypot(x-u.x,z-u.z)<.7)
  const steps=Math.max(1,Math.ceil(Math.abs(speed*dt)/.36))
  for(let j=0;j<steps;j++){
   let yaw=(d.yaw||0)-turn*1.52*dt/steps*(speed<-.3?-1:1)
   const dx=Math.cos(yaw),dz=-Math.sin(yaw),x=d.x+speed*dt/steps*dx,z=d.z+speed*dt/steps*dz
   if([-2.3,0,2.3].some(l=>[-1,1].some(a=>blocked(x+l*dx-a*dz,z+l*dz+a*dx)))){speed=0;break}
   Object.assign(d,{x,z,yaw})
  }
  car.position.set(d.x,.06,d.z);car.rotation.y=d.yaw||0
  if(work&&Math.abs(speed)<1){
    if(pump){
     const n=Math.max(0,Math.min(dt*rate,cap-d.load,s.level[1]))
     d.load+=n;s.level[1]-=n
    }else if(d.load){sale(d.load,.53);d.delivered+=d.load;d.route++;d.load=0;f.save()}
  }
  const dx=Math.cos(d.yaw||0),dz=-Math.sin(d.yaw||0)
  w.camera.position.set(d.x-7*dx,6.4,d.z-7*dz);w.camera.lookAt(d.x+3*dx,.72,d.z+3*dz)
  caption.hidden=false
  caption.textContent=fmt(d.load)+' / '+fmt(cap)+' л   ·   '+(pump?'E · наполнять':gate?'E · продать':'WASD · тормоз — пробел · '+(d.load?'Слив X −32 Z 54':'К берегу')+' · X '+Math.round(d.x)+' Z '+Math.round(d.z))+'   ·   V выйти'
 }
}
