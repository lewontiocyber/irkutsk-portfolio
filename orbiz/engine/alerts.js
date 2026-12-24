(()=>{
 const settings='orbiz.notify.',enabled=key=>localStorage.getItem(settings+key)!=='off'
 let audio,lastTone=0,previous,owner
 function unlock(){
  if(!enabled('sound')||!window.AudioContext)return
  try{
   audio??=new AudioContext()
   if(audio.state==='suspended')audio.resume().catch(()=>{})
  }catch{}
 }
 for(const evt of ['pointerdown','keydown'])addEventListener(evt,unlock,{capture:true})
 function tone(){
  unlock()
  if(!audio||Date.now()-lastTone<650)return
  lastTone=Date.now()
  for(const [hz,offset] of [[660,0],[988,.105]]){
   const t=audio.currentTime+offset,o=audio.createOscillator(),v=audio.createGain()
   o.frequency.value=hz
   v.gain.setValueAtTime(.0001,t)
   v.gain.exponentialRampToValueAtTime(.095,t+.012)
   v.gain.exponentialRampToValueAtTime(.0001,t+.32)
   o.connect(v).connect(audio.destination);o.start(t);o.stop(t+.34)
  }
 }
 window.orbizAlert=(id,title,body)=>{
  if(self!==top&&parent.orbizAlert)return parent.orbizAlert(id,title,body)
  const key=settings+'recent'
  let recent=[]
  try{recent=JSON.parse(localStorage.getItem(key))||[]}catch{}
  if(recent.includes(id))return
  localStorage.setItem(key,JSON.stringify([...recent.slice(-49),id]))
  if(enabled('sound'))tone()
  if((document.hidden||!document.hasFocus())&&enabled('desktop')&&window.Notification?.permission==='granted'){
   try{
    const n=new Notification('Orbiz · '+title,{body,tag:'orbiz-'+id,silent:enabled('sound')&&audio?.state==='running'})
    n.onclick=()=>{window.focus();if(!id.startsWith('chat:')&&!document.querySelector('.party-stage[open]'))document.getElementById('messageButton')?.click();n.close()}
    setTimeout(()=>n.close(),10000)
   }catch{}
  }
 }
 window.orbizInbox=(nick,count,mail)=>{
  const items=new Map()
  for(const i of mail.invites)items.set(i.id,['Приглашение в игру',i.nick+' · '+gamesTogether[i.game]])
  for(const name of mail.requests)items.set('request:'+name,['Заявка в друзья',name])
  if(previous&&owner===nick){
   const fresh=[...items].filter(([id])=>!previous.items.has(id))
   const [key,details]=fresh[0]||[]
   if(details)orbizAlert(nick+':'+key,...details)
   else if(count>previous.count)orbizAlert(nick+':mail:'+count+':'+Math.floor(Date.now()/30000),'Новое сообщение','Проверь сообщения в библиотеке')
  }
  previous={count,items};owner=nick
 }
 window.alertControls=()=>{
  const sound=button('',()=>{localStorage.setItem(settings+'sound',enabled('sound')?'off':'on');render();if(enabled('sound'))tone()})
  const desktop=button('',async()=>{
   if(!window.Notification)return
   if(Notification.permission==='default')await Notification.requestPermission()
   else if(Notification.permission==='granted')localStorage.setItem(settings+'desktop',enabled('desktop')?'off':'on')
   if(Notification.permission==='denied')toast('Разреши уведомления в настройках сайта в браузере')
   render()
  })
  function render(){
   sound.textContent='Звук · '+(enabled('sound')?'вкл':'выкл')
   desktop.disabled=!window.Notification
   desktop.textContent=!window.Notification?'Уведомления недоступны':Notification.permission==='granted'&&enabled('desktop')?'Уведомления · вкл':'Включить уведомления'
  }
  render();return actionRow(sound,desktop)
 }
})()
