import {worker,roster} from './crew.mjs'
import {shared} from './shared.mjs'
import {social,rpc} from './social.mjs'
import * as T from 'three'
export function campaign(f,hud){
 const g=f.net,base=g.zones[1].capacity,save=f.save.bind(f),use=g.use.bind(g),reset=g.reset.bind(g)
 const capacity=()=>g.zones[1].capacity=base*(g.s.flood?100:1)
 const guest=f.guest=/^#pit-[a-f0-9-]{36}$/.test(location.hash)
 let notice=0
 const height=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(g),'height')?.get
 if(height)Object.defineProperty(g,'height',{get(){
  const h=height.call(g),t=Math.max(0,Math.min(1,(notice-performance.now()-4800)/3400))
  return sFlooding()?h-g.zones[1].depth*g.ratio(1)*t*t*(3-2*t):h
 }})
 function sFlooding(){return g.s.flood&&notice>performance.now()}
 // Store a normalized depth for the original loader's capacity validation.
 if(g.s.flood){capacity();g.s.level[1]*=100}
 f.save=()=>{
  const s=g.s,v=s.level[1]
  if(!s.flood)return save()
  try{s.level[1]=v/100;save()}finally{s.level[1]=v}
 }
 g.reset=()=>{g.zones[1].capacity=base;reset()}
 function flood(){
  Object.assign(g.s,{part:false,installed:false,won:false,flood:true})
  g.s.level[1]=capacity()
  f.transferJob=null;f.home();notice=performance.now()+8200;f.save()
 }
 if(g.s.won&&!g.s.flood&&!guest)flood()
 g.use=(a,...args)=>{
  if(a.kind!=='finish')return use(a,...args)
  if(guest)return 'Маяк включает ведущий'
  if(g.s.level[1]>1e-6)return 'Сначала откачай остаток воды'
  const msg=use(a,...args)
  if(g.s.won&&!g.s.flood){flood();return 'Маяк зажжён'}
  return msg
 }
 const party=f.party=connect(f,guest,flood,capacity,hud)
 const bar=document.createElement('div')
 bar.style.cssText='position:absolute;top:14px;left:50%;transform:translateX(-50%);background:#081f30e8;color:#f5fcff;padding:8px 14px;border:1px solid #78e1ed44;border-radius:12px;font:700 clamp(11px,1.3vw,15px)/1.4 Segoe UI,sans-serif;text-align:center;pointer-events:none;max-width:49%;font-variant-numeric:tabular-nums'
 bar.innerHTML='<div></div><div style="background:#365265;border-radius:4px;margin:5px 0;overflow:hidden"><div style="background:#54dcff;height:4px"></div></div><div style="font-size:.83em;color:#9beede"></div>'
 hud.append(bar)
 const draw=f.draw
 f.draw=(dt,paused)=>{
  draw(dt,paused);party.move(dt)
  bar.hidden=paused
  if(paused)return
  const s=g.s,litres=Math.ceil(Math.max(0,s.level[1]-1e-6)),alert=performance.now()<notice
  const top=s.won?'Маяк спасён · обе смены пройдены':alert?'Шлюзы открылись! Вода ×100':(s.flood?'II · Паводок':'I · Плотина')+'  ·  '+litres.toLocaleString('ru')+' л'+party.status()
  const sub=s.won?'Плотина закрыта':alert?'Техника и навыки сохранены. Осуши котлован снова':!litres?(guest?'Ведущий зажигает маяк':s.part?(s.installed?'E · Зажги маяк':'Установи линзу на маяке'):'Забери линзу из шлюза'):'P · Прокачка и кооператив'
  if(bar.firstChild.textContent!==top)bar.firstChild.textContent=top
  if(bar.lastChild.textContent!==sub)bar.lastChild.textContent=sub
  bar.children[1].firstChild.style.width=(100*g.ratio(1)).toFixed(2)+'%'
 }
}
function connect(f,guest,flood,capacity,hud){
 const g=f.net,peers=new Map(),world=shared(f,guest,flood,capacity)
 const call=window.orbizLink('below',f.events.signal)
 const remote=(action,args)=>rpc(action,args,f.events.signal)
 let fast=false
 const socialUI=social(f,hud,peers,guest,start)
 const later=window.orbizClock(f.events.signal)
 let failures=0,lastTick=performance.now(),savedAt=lastTick
 if(!guest){
  const tick=g.tick
  g.tick=dt=>{if(dt>0)lastTick=performance.now();tick(dt)}
  const service=()=>{
   const now=performance.now()
   if(live&&(document.hidden||!document.hasFocus()||f.w.ui.paused())&&now-lastTick>=100){
    f.holding=false
    let time=Math.min(2,(now-lastTick)/1000)
    while(time>0){const step=Math.min(time,.1);tick(step);time-=step}
    lastTick=now
    if(now-savedAt>5000){f.save();savedAt=now}
   }
   serviceClock(service,live?120:1000)
  }
  const serviceClock=window.orbizClock(f.events.signal)
  serviceClock(service,500)
 }
 let live=false,busy=false,error='',refresh=()=>{},lastHost=0,host,seq=0,lastSeq=0,session,updateList=roster(f,hud,'self',guest,peers)
 function remove(key,p){p.dispose();peers.delete(key)}
 function close(msg=''){
  live=busy=false;error=msg
  peers.forEach((p,k)=>remove(k,p));socialUI.failed(msg);refresh()
 }
 function receive(m){
  if(!Array.isArray(m.pos)||m.pos.length!==3||!m.pos.every(x=>Number.isFinite(x)&&Math.abs(x)<500))return
  if(guest&&m.host){
   if(!Number.isSafeInteger(m.seq)||m.seq<=lastSeq||host&&host!==m.id)return
   lastSeq=m.seq;host=m.id;lastHost=Date.now()
   if(m.world)world.accept(m.world,m.ack?.[session.id])
  }else if(!guest&&!m.host&&m.to===session.id&&m.job)world.submit(m.id,m.job)
  if(!peers.has(m.id)){
   const rig=worker(f,m.nick);rig.o.position.fromArray(m.pos)
   peers.set(m.id,{...rig,id:m.id,nick:m.nick,host:m.host,target:new T.Vector3(),yaw:0})
  }
  const p=peers.get(m.id);p.ping=m.ping
  p.target.fromArray(m.pos);if(Number.isFinite(m.angle))p.yaw=m.angle
  p.pitch=Number.isFinite(m.pitch)?T.MathUtils.clamp(m.pitch,-1.4,1.4):0
  p.tool=typeof m.tool==='string'&&(Object.hasOwn(f.catalog,m.tool)||m.tool==='hammer')?m.tool:''
  p.level=Number.isFinite(m.fill)?T.MathUtils.clamp(m.fill,0,1):0;p.clean=!!m.clean
 }
 async function send(){
  if(!live||f.events.signal.aborted)return
  if(guest&&Date.now()-lastHost>90000)return close('Ведущий недоступен. Попробуй ещё раз.')
  const now=performance.now()
  try{
   const pos=f.w.player.root.position.toArray()
   const packet={pos,angle:f.w.yaw,pitch:f.w.pitch,tool:f.heldItem(),fill:g.s.carry/g.capacity,clean:g.s.pack?.clean}
   if(guest){if(host)Object.assign(packet,{to:host,job:world.job()})}
   else Object.assign(packet,{seq:++seq,world:world.snapshot(),ack:Object.fromEntries(world.acks)})
   const data=await call('sync',{...session,packet,after:socialUI.after},remote)
   fast=data.fast;f.ping=data.ping;failures=0
   if(!live)return
   for(const [k,p] of peers)if(!data.players.some(m=>m.id===k))remove(k,p)
   for(const m of data.players)receive(m)
   socialUI.messages(data.chat)
   later(send,Math.max(12,(fast?50:150)-(performance.now()-now)))
  }catch(e){
   if(!live||f.events.signal.aborted)return
   if(e.transient||['TypeError','TimeoutError','AbortError','SyntaxError','NetworkError'].includes(e.name)){
    failures++
    later(send,Math.min(4000,300*2**Math.min(4,failures-1)))
   }else close(e.message)
  }
 }
 async function start(mode='light',friendsOpen=false){
  if(live||busy)return
  busy=true;error='';refresh()
  try{
   session=await call(guest?'join':'create',{room:location.hash.slice(5),mode,friendsOpen},remote)
   if(f.events.signal.aborted)return
   if(!guest&&!f.key.includes(':room:')){
    f.key+=':room:'+session.room
    g.reset();g.s.halfGrid=true;f.cancel();f.refresh();f.home()
   }
   failures=0;lastTick=performance.now();socialUI.connected(session);lastSeq=0;host=null;live=true;busy=false;lastHost=Date.now();refresh();send()
  }catch(e){if(busy)close(e.message)}
 }
 f.events.signal.addEventListener('abort',()=>{refresh=()=>{};close()},{once:true})
 if(guest)start()
 else if(new URLSearchParams(location.search).get('launch')==='host')start(new URLSearchParams(location.search).get('mode'),new URLSearchParams(location.search).get('access')==='friends')
 return {
  get active(){return live||guest||busy},
  move(dt){
   socialUI.tick();updateList()
   const me=f.w.player.root.position
   for(const p of peers.values()){
    const alpha=1-Math.exp(-11*dt),d=p.o.position.distanceTo(p.target)
    const at=p.o.position.lerp(p.target,alpha)
    p.pose(p,dt,d*alpha)
    p.o.visible=Math.hypot(me.x-at.x,me.z-at.z)>.95||Math.abs(me.y-at.y)>2
   }
  },
  status(){return live&&failures?' · Восстанавливаем связь…':error?' · Нет связи':guest&&!host?' · Поиск ведущего':live?(fast?' · LAN ':' · В сети ')+(1+peers.size)+(f.ping?' · '+f.ping+' мс':''):''},
  panel(entry,btn,content,redraw){
   refresh=redraw
   socialUI.panel(entry,btn,content,redraw,busy)
  }
 }
}
