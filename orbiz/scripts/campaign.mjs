import {worker,roster} from './crew.mjs'
import {shared} from './shared.mjs'
import {social,rpc} from './social.mjs'
import * as T from 'three'
export function campaign(f,hud){
 const g=f.net,base=g.zones[1].capacity,save=f.save.bind(f),use=g.use.bind(g),reset=g.reset.bind(g)
 let replaced=false
 window.addEventListener('storage',e=>{
  if(e.key===f.key&&!replaced){replaced=true;f.msg('Мир открыт в другом окне · автосохранение остановлено')}
 },{signal:f.events.signal})
 const scale=()=>g.s.city?10000:g.s.flood?100:1
 const capacity=()=>g.zones[1].capacity=base*scale()
 const guest=f.guest=/^#pit-[a-f0-9-]{36}$/.test(location.hash)
 let notice=0
 f.floodComplete=()=>{notice=performance.now()+3600}
 const height=Object.getOwnPropertyDescriptor(Object.getPrototypeOf(g),'height')?.get
 if(height)Object.defineProperty(g,'height',{get(){
  const h=height.call(g)
  return ['flood','strike'].includes(f.cinematic)?h-g.zones[1].depth*g.ratio(1)*(1-(f.fillProgress||0)):h
 }})
 const step=g.tick
 g.tick=dt=>{if(!f.cinematic)step(dt)}
 const action=f.use
 f.use=(...args)=>{
  if(f.cinematic)return
  const d=f.closest(args[0]||3.1)
  if(d?.p?.kind==='part'||d?.p?.kind==='finish'){
   if(f.transferJob||g.s.won)return
   if(d.p.kind==='part'){
    if(!g.gate||g.s.part)return
    if(guest)return f.requestBeacon('lens')
    g.s.part=true;f.save();return f.msg('Линза получена · поднимись к маяку')
   }
   f.msg(g.use({kind:'finish'}));f.save();return
  }
  return action(...args)
 }
 // Store a normalized depth for the original loader's capacity validation.
 if(g.s.flood){capacity();g.s.level[1]*=scale()}
 f.save=()=>{
  if(replaced)return
  const s=g.s,v=s.level[1]
  if(!s.flood)return save()
  try{s.level[1]=v/scale();save()}finally{s.level[1]=v}
 }
 g.reset=()=>{notice=0;f.cinematic=null;g.zones[1].capacity=base;reset()}
 function flood(city=!!g.s.flood){
  Object.assign(g.s,{part:false,installed:false,won:false,flood:true,city})
  g.s.level[1]=capacity()
  f.transferJob=null;f.holding=false;f.cranking=null;f.lever=null;f.cancel()
  f.w.keys.clear();f.home();f.fillProgress=0;f.cinematic=city?'strike':'flood';f.save()
 }
 if(g.s.won&&!g.s.city&&!guest)flood()
 else if(!guest&&!g.s.introSeen&&!g.s.flood&&g.s.elapsed<2&&!g.s.sold){
  g.s.introSeen=true;f.cinematic='arrival'
 }
 g.use=(a,...args)=>{
  if(f.cinematic)return ''
  if(a.kind!=='finish')return use(a,...args)
  if(g.s.won)return 'Маяк зажжён'
  if(g.s.level[1]>1e-6)return 'Сначала откачай остаток воды'
  if(!g.s.part)return 'Нужна линза из шлюза'
  if(guest)return f.requestBeacon(g.s.installed?'ignite':'install')
  const msg=use(a,...args)
  if(g.s.won&&!g.s.city){flood();return 'Маяк зажжён'}
  if(g.s.won&&g.s.city)f.cinematic='victory'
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
  const top=s.won?'Маяк спасён · три смены пройдены':(s.city?'III · Разлом ×10 000':s.flood?'II · Паводок ×100':'I · Плотина')+'  ·  '+litres.toLocaleString('ru')+' л'+party.status()
  const sub=s.won?'Плотина закрыта':alert?'Откачай воду снова · техника сохранена':!litres?(s.part?(s.installed?'E · Зажги маяк':'Установи линзу на маяке'):'Забери линзу из шлюза'):'N · Гараж   /   P · Меню'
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
 function remove(key,p){f.remoteHands?.delete(key);p.dispose();peers.delete(key)}
 function close(msg=''){
  live=busy=false;error=msg
  peers.forEach((p,k)=>remove(k,p));socialUI.failed(msg);refresh()
 }
 f.roster=peers;f.remoteHands=new Map()
 function receive(m){
  if(!Array.isArray(m.pos)||m.pos.length!==3||!m.pos.every(x=>Number.isFinite(x)&&Math.abs(x)<500))return
  if(guest&&m.host){
   if(!Number.isSafeInteger(m.seq)||m.seq<=lastSeq||host&&host!==m.id)return
   lastSeq=m.seq;host=m.id;lastHost=Date.now()
   if(m.world)world.accept(m.world,m.ack?.[session.id])
  }else if(!guest&&!m.host&&m.to===session.id){
   if(m.job)world.submit(m.id,m.job,m.pos)
   const u=g.units.find(u=>u.kind==='hand'&&u.id===m.pump)
   if(u&&Math.hypot(u.x-m.pos[0],u.z-m.pos[2])<4.6&&Math.abs(u.y-m.pos[1])<4){
    const old=f.remoteHands.get(m.id)
    if(!old||old.serial<m.serial)f.remoteHands.set(m.id,{serial:m.serial,id:u.id,until:performance.now()+Math.min(1100,Math.max(520,(f.ping||0)*2.5))})
   }else f.remoteHands.delete(m.id)
  }
  if(!peers.has(m.id)){
   const rig=worker(f,m.nick);rig.o.position.fromArray(m.pos)
   peers.set(m.id,{...rig,id:m.id,nick:m.nick,host:m.host,target:new T.Vector3(),yaw:0})
  }
  const p=peers.get(m.id);p.ping=m.ping
  const now=performance.now()
  if(p.sample!==m.serial||m.host||!p.frames){
   p.sample=m.serial
   const frames=p.frames??=[]
   frames.push({time:now,pos:new T.Vector3().fromArray(m.pos)})
   if(frames.length>18)frames.shift()
  }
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
   if(guest){if(host)Object.assign(packet,{to:host,serial:++seq,pump:(f.holding&&f.cranking&&f.closest(3.2,true)?.id===f.cranking.id?f.cranking.id:f.pulse)||0,job:world.job()})}
   else Object.assign(packet,{seq:++seq,world:world.snapshot(),ack:Object.fromEntries(world.acks)})
   const data=await call('sync',{...session,packet,after:socialUI.after},remote)
   if(packet.pump===f.pulse)f.pulse=null;fast=data.fast;f.ping=data.ping;failures=0
   if(!live)return
   for(const [k,p] of peers)if(!data.players.some(m=>m.id===k))remove(k,p)
   for(const m of data.players)receive(m)
   socialUI.messages(data.chat)
   later(send,Math.max(12,(fast?34:105)-(performance.now()-now)))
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
    const frames=p.frames,t=performance.now()-(fast?68:Math.min(325,Math.max(145,f.ping||0)))
    while(frames.length>2&&frames[1].time<t)frames.shift()
    if(frames.length>=2){
     const [a,b]=frames
     p.target.lerpVectors(a.pos,b.pos,T.MathUtils.clamp((t-a.time)/Math.max(1,b.time-a.time),0,1.18))
     if(t>b.time+75)p.target.copy(b.pos)
    }
    const alpha=1-Math.exp(-21*dt),d=p.o.position.distanceTo(p.target)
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
