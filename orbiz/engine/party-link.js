// A worker clock keeps networking independent of requestAnimationFrame and window focus.
window.orbizClock=signal=>{
 let worker,timer,callback
 function fallback(){
  worker?.terminate();worker=null
  if(callback)timer=setTimeout(fire,100)
 }
 function fire(){
  const fn=callback;callback=null
  if(!signal.aborted)fn?.()
 }
 try{
  const path=URL.createObjectURL(new Blob(['let t;onmessage=e=>{clearTimeout(t);t=setTimeout(()=>postMessage(1),e.data)}'],{type:'text/javascript'}))
  try{worker=new Worker(path)}finally{URL.revokeObjectURL(path)}
  worker.onmessage=fire;worker.onerror=fallback
 }catch{fallback()}
 signal.addEventListener('abort',()=>{callback=null;worker?.terminate();clearTimeout(timer)},{once:true})
 return (fn,delay)=>{
  if(signal.aborted)return
  callback=fn
  if(worker)worker.postMessage(delay)
  else{clearTimeout(timer);timer=setTimeout(fire,delay)}
 }
}
// Orbiz rooms. Supabase owns membership, chat, identity and RTC negotiation.
window.orbizLink=function(game,signal){
 const report=window.orbizHealth.bind(signal)
 const q=new URLSearchParams(location.search),peers=new Map()
 let lastPing=null,rtt=0,chatReady=false,friendsOpen=false,host=false,local=false,room,roster=[],chat=[],last=0,pending=false,failed,stamp=0,stopped=false
 function reset(){
  for(const p of peers.values())p.pc.close()
  peers.clear();chatReady=false;roster=[];chat=[];last=0;stamp++;pending=false;failed=null
 }
 signal?.addEventListener('abort',()=>{stopped=true;reset()},{once:true})
 function connect(player){
  if(!window.RTCPeerConnection||!player.direct||!local)return
  let peer=peers.get(player.id)
  const offer=room.id<player.id,remote=player.rtc?.[room.id]
  if(!peer){
   const pc=new RTCPeerConnection({iceServers:[],iceTransportPolicy:'all',bundlePolicy:'max-bundle'})
   peer={pc};peers.set(player.id,peer)
   const attach=ch=>{
    peer.ch=ch
    let highest=0
    ch.onmessage=e=>{
     if(e.data==='ping'){if(ch.readyState==='open')ch.send('pong');return}
     if(e.data==='pong'){peer.rtt=Math.round(performance.now()-peer.pingAt);return}
     if(typeof e.data!=='string'||e.data.length>262144)return
     try{
      const data=JSON.parse(e.data)
      if(data._order&&data._order<=highest)return
      highest=data._order||highest
      if(!player.host){delete data.world;delete data.ack;delete data.map}
      peer.latest={...data,id:player.id,nick:player.nick,host:player.host}
      peer.seen=Date.now()
     }catch{}
    }
   }
   pc.ondatachannel=e=>attach(e.channel)
   pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')peer.sdp=pc.localDescription?.toJSON()}
   if(offer){
    attach(pc.createDataChannel('state',{ordered:false,maxRetransmits:0}))
    pc.setLocalDescription().catch(()=>pc.close())
   }
  }
  if(!peer.busy&&remote?.type===(offer?'answer':'offer')&&typeof remote.sdp==='string'&&remote.sdp.length<12000){
   peer.busy=true
   peer.pc.setRemoteDescription(remote).then(()=>{if(!offer)return peer.pc.setLocalDescription()}).catch(()=>peer.pc.close())
  }
 }
 async function call(action,args,remote){
  if(action==='create'||action==='join'){
   reset();report("reset");host=action==='create';friendsOpen=host&&args.friendsOpen===true;local=host&&args.mode==='lan'
   room=await remote(action,args);rtt=0;lastPing=null
   if(stopped)throw Error('Комната закрыта')
   const ticket='invite.'+q.get('ticket')
   const nick=host&&q.has('ticket')&&sessionStorage.getItem(ticket)
   if(nick){
    sessionStorage.removeItem(ticket)
    remote('invite',{nick,room:room.room,game}).then(()=>notice('Приглашение отправлено · '+nick),e=>notice(e.message))
   }
   return room
  }
  if(action!=='sync'||!room||room.id!==args.id)return remote(action,args)
  if(failed){const e=failed;failed=null;if(!e.transient)throw e}
  const tick=stamp,now=Date.now(),packet={...args.packet,ping:lastPing}
  if(local){
   const data=JSON.stringify({...packet,_order:performance.now()})
   for(const p of peers.values())if(p.ch?.readyState==='open'&&p.ch.bufferedAmount<65536&&data.length<60000){
    try{if(!p.pingAt||performance.now()-p.pingAt>1800){p.pingAt=performance.now();p.ch.send('ping')}p.ch.send(data)}catch{}
   }
  }
  const direct=p=>now-(peers.get(p.id)?.seen||0)<1250
  const fast=local&&roster.length>0&&roster.every(direct)
  async function refresh(){
   pending=true;last=now
   try{
    const rtc={}
    for(const [id,p] of peers)if(p.sdp&&!direct({id}))rtc[id]=p.sdp
    const begin=performance.now()
    const response=await remote('sync',{...args,packet:{...packet,channel:game,friendsOpen,direct:local||!host,lanHost:host&&local,rtc}})
    rtt=Math.round(performance.now()-begin)
    if(tick!==stamp)return
    if(response.players.some(p=>p.host&&p.channel&&p.channel!==game))throw Error('Код от другой игры')
    roster=response.players.filter(p=>!p.channel||p.channel===game)
    if(!host)local=!!roster.find(p=>p.host)?.lanHost
    for(const [id,p] of peers)if(!roster.some(r=>r.id===id)){p.pc.close();peers.delete(id)}
    for(const p of roster)try{connect(p)}catch{}
    if(chatReady)for(const [id,nick,text] of response.chat){
     if(nick!==room.nick)window.orbizAlert?.('chat:'+room.room+':'+id,nick,text)
    }
    chatReady=true
    chat.push(...response.chat)
   }finally{if(tick===stamp)pending=false}
  }
  if(!pending){
   if(!fast)await refresh()
   else if(now-last>1100)refresh().catch(e=>{if(stamp===tick)failed=e})
  }
  const players=roster.map(p=>direct(p)?peers.get(p.id).latest:p)
  const sample=fast?Math.max(...roster.map(p=>peers.get(p.id)?.rtt??rtt)):rtt
  if(sample>0)lastPing=lastPing==null?sample:Math.round(lastPing*.65+sample*.35)
  report(fast?'Прямая сеть':local?'Сервер · поиск LAN':'Сервер Orbiz',sample)
  return {players,chat:chat.splice(0),fast,local,ping:lastPing??0}
 }
 function notice(text){
  const n=document.createElement('div')
  n.textContent=text;n.style.cssText='position:fixed;top:8%;left:50%;transform:translateX(-50%);z-index:9999;padding:12px 20px;background:#201938;color:white;border-radius:14px;font:600 15px system-ui;pointer-events:none'
  ;(document.querySelector('dialog.vehicle-preview[open]')||document.body).append(n);setTimeout(()=>n.remove(),3800)
 }
 return async (...args)=>{
  try{return await call(...args)}catch(error){
   if(args[0]==='sync')report('error')
   throw error
  }
 }
}

// The overlay never records nicknames, chat, session identifiers or game state.
window.orbizHealth=(()=>{
 let panel,owner,raf,previous,paintAt,frames=0,worst=0,fps=null
 let history=[],rtt=[],last=0,errors=0,route=''
 const stamp=()=>performance.now()
 const reset=()=>{history=[];rtt=[];last=errors=0;route=''}
 const metric=(n,suffix)=>n==null?'—':Math.round(n)+' '+suffix
 function draw(now){
  if(!panel?.isConnected)return hide()
  const gap=now-previous
  previous=now
  worst=Math.max(worst,gap);frames++
  if(now-paintAt>=500){
   fps=1000*frames/(now-paintAt)
   const delay=last?now-last:0,late=route&&delay>1600
   const color=late||errors?'#ff957c':worst>90||rtt.at(-1)>200?'#ffd282':'#80ecc4'
   const elapsed=history.at(-1)-history[0]
   const hz=elapsed>0?1000*(history.length-1)/elapsed:null
   const jitter=rtt.length<2?null:rtt.slice(1).reduce((sum,n,i)=>sum+Math.abs(n-rtt[i]),0)/(rtt.length-1)
   const title=panel.querySelector('b')
   title.textContent=(late?'Нет обновлений':errors?'Повторная попытка':route||'Производительность')+'   ·   F8'
   title.style.color=color
   const cells=panel.querySelectorAll('span')
   cells[0].textContent=metric(fps,'FPS')
   cells[1].textContent='Кадр до '+metric(worst,'мс')
   cells[2].textContent=route?'Пинг '+metric(rtt.at(-1),'мс'):''
   cells[3].textContent=route?'Разброс '+metric(jitter,'мс'):''
   cells[4].textContent=route?'Обмен '+metric(hz,'Гц'):''
   cells[5].textContent=route?(late?'Пауза '+(delay/1000).toFixed(1)+' с':'Ошибок '+errors):''
   const canvas=panel.querySelector('canvas'),ctx=canvas.getContext('2d')
   ctx.drawImage(canvas,-6,0)
   ctx.clearRect(canvas.width-6,0,6,canvas.height)
   const height=Math.min(canvas.height,Math.max(1,(route?(late?400:rtt.at(-1)||0)/400:worst/100)*canvas.height))
   ctx.fillStyle=color;ctx.fillRect(canvas.width-6,canvas.height-height,4,height)
   frames=worst=0;paintAt=now
  }
  raf=requestAnimationFrame(draw)
 }
 function hide(){cancelAnimationFrame(raf);panel?.remove();panel=null}
 function toggle(){
  if(panel)return hide()
  panel=document.createElement('aside');panel.id='orbizHealth'
  panel.style.cssText='position:fixed;z-index:2147483646;top:17%;right:14px;width:min(254px,85vw);box-sizing:border-box;padding:13px 15px;border:1px solid #ffffff30;border-radius:14px;background:#0d1529ed;box-shadow:0 6px 26px #0004;color:#edf4ff;font:600 13px/1.6 system-ui;font-variant-numeric:tabular-nums;pointer-events:none;text-align:left'
  panel.innerHTML='<b>Orbiz · F8</b><div style="display:grid;grid-template-columns:1fr 1fr;margin:6px 0"><span></span><span></span><span></span><span></span><span></span><span></span></div><canvas width="222" height="32" style="position:static;display:block;width:100%;height:32px;background:#ffffff09;border-radius:5px"></canvas>'
  ;(document.querySelector('dialog.vehicle-preview[open]')||document.fullscreenElement?.closest('div,dialog')||document.body).append(panel)
  frames=worst=0;paintAt=previous=stamp();raf=requestAnimationFrame(draw)
 }
 function hotkey(e){
  if(e.code!=='F8'||e.repeat)return
  e.preventDefault();e.stopImmediatePropagation();toggle()
 }
 addEventListener('keydown',hotkey,true)
 document.addEventListener('load',e=>{
  const frame=e.target
  if(frame.tagName!=='IFRAME'||frame.hasAttribute('sandbox')||!frame.closest('dialog.vehicle-preview'))return
  const src=frame.getAttribute('src')
  if(src==='arcade.html'||src==='alpine/?preview')frame.contentDocument?.addEventListener('keydown',hotkey,true)
 },true)
 document.addEventListener('close',e=>{if(panel&&e.target.contains(panel))hide()},true)
 document.addEventListener('visibilitychange',()=>{paintAt=previous=stamp();frames=worst=0})
 return {toggle,bind(signal){
  const key=owner=Symbol()
  reset()
  signal?.addEventListener('abort',()=>{if(owner===key){reset();hide()}},{once:true})
  return (mode,ms)=>{
   if(key!==owner||signal?.aborted)return
   if(mode==='reset')return reset()
   if(mode==='error'){errors++;return}
   if(mode!==route){rtt=[];history=[];route=mode}
   last=stamp();errors=0
   history.push(last);if(history.length>24)history.shift()
   if(Number.isFinite(ms)){rtt.push(ms);if(rtt.length>24)rtt.shift()}
  }
 }}
})()
