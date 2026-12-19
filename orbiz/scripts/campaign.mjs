import {worker,roster} from './crew.mjs'
import {shared} from './shared.mjs'
import {DeepLink} from './transport.mjs'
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
  if(g.s.won&&!g.s.flood){flood();return 'Открылись шлюзы! Воды в 100 раз больше'}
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
 const g=f.net,id=crypto.randomUUID(),room=guest?location.hash.slice(1):'pit-'+crypto.randomUUID()
 const url=new URL('./',location.href);url.search='?example=below&play=1&v=33';url.hash=room
 const peers=new Map()
 let link,timer,timeout,live=false,busy=false,error='',refresh=()=>{},lastHost=0,host,seq=0,lastSeq=0
 const world=shared(f,guest,flood,capacity)
 const updateList=roster(f,hud,id,guest,peers)
 function remove(key,p){p.dispose();peers.delete(key)}
 function close(msg=''){
  clearInterval(timer);clearTimeout(timeout);link?.close();link=null;live=busy=false;error=msg
  peers.forEach((p,k)=>remove(k,p));refresh()
 }
 function receive(_,m){
  if(!live||m.id===id||typeof m.id!=='string'||!/^[a-f0-9-]{36}$/.test(m.id)||!Array.isArray(m.pos)||m.pos.length!==3||!m.pos.every(x=>Number.isFinite(x)&&Math.abs(x)<500))return
  if(m.version!==33)return
  if(guest&&m.host){
   if(!Number.isSafeInteger(m.seq)||m.seq<=lastSeq||host&&host!==m.id)return
   lastSeq=m.seq;host=m.id;lastHost=Date.now()
   if(m.world)world.accept(m.world,m.ack?.[id])
  }else if(!guest&&!m.host&&m.to===id&&m.job)world.submit(m.id,m.job)
  if(!peers.has(m.id)&&peers.size<12){
   const rig=worker(f);rig.o.position.fromArray(m.pos);peers.set(m.id,{...rig,id:m.id,host:!!m.host,target:new T.Vector3(),yaw:0})
  }
  const p=peers.get(m.id)
  if(p){p.time=Date.now();p.target.fromArray(m.pos);if(Number.isFinite(m.angle))p.yaw=m.angle
   p.pitch=Number.isFinite(m.pitch)?T.MathUtils.clamp(m.pitch,-1.4,1.4):0
   p.tool=typeof m.tool==='string'&&(Object.hasOwn(f.catalog,m.tool)||m.tool==='hammer')?m.tool:''
   p.level=Number.isFinite(m.fill)?T.MathUtils.clamp(m.fill,0,1):0;p.clean=!!m.clean}
 }
 function send(){
  if(guest&&Date.now()-lastHost>18000)return close('Ведущий недоступен. Открой приглашение заново.')
  if(guest&&!host)return
  const pos=f.w.player.root.position.toArray()
  const msg={id,pos,version:33,angle:f.w.yaw,pitch:f.w.pitch,tool:f.heldItem(),fill:g.s.carry/g.capacity,clean:g.s.pack?.clean}
  if(guest)Object.assign(msg,{to:host,job:world.job()})
  else{
   Object.assign(msg,{host:true,seq:++seq})
   if(seq%3===1){msg.world=world.snapshot();msg.ack=Object.fromEntries(world.acks)}
  }
  link.send(room,msg)
  for(const [k,p] of peers)if(Date.now()-p.time>5500)remove(k,p)
 }
 async function start(){
  if(live||busy)return
  busy=true;error='';refresh()
  const fail=()=>close('Нет связи. Проверь интернет.')
  try{
   const cfg=window.ORBIZ_CONFIG
   if(f.events.signal.aborted)return
   timeout=setTimeout(fail,12000)
   link=new DeepLink(cfg,receive,()=>link.join(room,()=>{
    clearTimeout(timeout);live=true;busy=false;lastHost=Date.now()
    timer=setInterval(send,125);refresh()
   }),fail)
  }catch{fail()}
 }
 f.events.signal.addEventListener('abort',()=>{refresh=()=>{};close()},{once:true})
 if(guest)start()
 return {
  get active(){return live||guest||busy},
  move(dt){
   updateList()
   const me=f.w.player.root.position
   for(const p of peers.values()){
    const alpha=1-Math.exp(-14*dt),d=p.o.position.distanceTo(p.target)
    const at=p.o.position.lerp(p.target,alpha)
    p.pose(p,dt,d*alpha)
    p.o.visible=Math.hypot(me.x-at.x,me.z-at.z)>.95||Math.abs(me.y-at.y)>2
   }
  },
  status(){return error?' · Нет связи':guest&&!host?' · Поиск ведущего':live?' · В сети '+(1+peers.size):''},
  panel(entry,btn,content,redraw){
   refresh=redraw
   entry('Общая цель','Вместе откачайте воду. Маяк включает ведущий.')
   entry('Общее','Касса, вода, техника, трубы и ящики')
   entry('Личное','Инвентарь и навыки')
   if(error)entry('Связь',error)
   if(guest){entry('Гость','Чтобы вернуться в свою игру, открой её из Library.');return}
   if(!live){btn(busy?'Подключение…':'Создать комнату',start,true);return}
   entry('Приглашение','Отправь ссылку другу. Оставь вкладку открытой.')
   const input=document.createElement('input')
   input.readOnly=true;input.value=url.href;input.onclick=()=>input.select()
   input.style.cssText='min-width:0;width:100%;padding:10px;border-radius:8px;background:#081925;color:white;box-sizing:border-box'
   content.append(input)
   btn('Скопировать ссылку',async()=>{try{await navigator.clipboard.writeText(url.href);input.value='Ссылка скопирована';setTimeout(()=>input.value=url.href,1500)}catch{input.select()}},true)
  }
 }
}
