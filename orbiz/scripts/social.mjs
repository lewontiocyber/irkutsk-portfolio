const token=()=>localStorage.getItem('orbiz.session')
export async function rpc(action,data={},signal){
 const {supabaseUrl,supabaseAnonKey:key}=window.ORBIZ_CONFIG
 if(!token())throw Error('Войди в аккаунт Orbiz')
 const res=await fetch(supabaseUrl+'/rest/v1/rpc/'+(action==='invite'?'orbiz_mail':'orbiz_social'),{method:'POST',signal:signal?AbortSignal.any([signal,AbortSignal.timeout(8500)]):AbortSignal.timeout(8500),
 headers:{apikey:key,authorization:'Bearer '+key,'content-type':'application/json'},
 body:JSON.stringify({p_token:token(),p_action:action,p_data:data})})
 const v=await res.json()
 if(!res.ok)throw Object.assign(Error(v.message||'Нет связи'),{transient:res.status>=500||res.status===429||res.status===408})
 return v
}
let online=false
if(new URLSearchParams(location.search).get('example')==='below'){
 const add=()=>{
  const play=document.querySelector('#cleanPlay')?.previousElementSibling
  if(play?.textContent!=='Играть')return
  observer.disconnect()
  const b=document.createElement('button')
  b.className='primary';b.textContent='Играть онлайн'
  b.style.cssText='background:#107965;color:white;white-space:nowrap'
  b.onclick=()=>{online=true;play.click();b.remove()}
  play.before(b)
 }
 const observer=new MutationObserver(add)
 observer.observe(document.documentElement,{childList:true,subtree:true});add()
 window.addEventListener('load',()=>setTimeout(()=>observer.disconnect(),5000),{once:true})
}
export function social(f,hud,peers,guest,start){
 const signal=f.events.signal,opts={signal,capture:true}
 let friends,error='',redraw=()=>{},room,after=0,hide,loading=false
 const box=document.createElement('section'),log=document.createElement('div'),input=document.createElement('input')
 const style='width:100%;min-width:0;box-sizing:border-box;border:1px solid #6394af;border-radius:8px;padding:10px 12px;color:#f5fbff;background:#081e2f;font:600 15px system-ui'
 box.style.cssText='position:absolute;bottom:18%;left:2%;width:min(360px,75%);background:#081b2deb;font:500 15px/1.5 system-ui;color:white;border-radius:12px;padding:12px;overflow-wrap:anywhere;z-index:65'
 box.hidden=input.hidden=true;input.placeholder='Чат комнаты · Enter отправить';input.maxLength=200;input.style.cssText=style
 box.append(log,input);hud.append(box)
 function line(name,text){
  const row=document.createElement('div'),nick=document.createElement('b')
  nick.textContent=name+'  ';nick.style.color='#75edc9';row.append(nick,document.createTextNode(text));log.append(row)
  while(log.children.length>5)log.firstChild.remove()
  box.hidden=false;clearTimeout(hide);hide=setTimeout(()=>{if(input.hidden)box.hidden=true},6500)
 }
 function end(){input.blur();box.hidden=input.hidden=true;f.w.keys.clear()}
 window.addEventListener('keydown',e=>{
  if(!input.hidden){
   e.stopImmediatePropagation()
   if(e.key==='Escape'||e.key==='Enter'){
    e.preventDefault()
    if(!e.repeat&&!e.isComposing){
     const text=input.value.trim()
     input.value='';end()
     if(text&&e.key==='Enter'&&room)rpc('chat',{...room,text},signal).catch(err=>line('Чат',err.message))
    }
   }
  }else if(e.key==='Enter'&&room&&f.ready&&!f.w.ui.paused()&&!e.repeat&&!e.target.closest?.('input,textarea,dialog')){
   e.preventDefault();e.stopImmediatePropagation();f.w.keys.clear()
   input.hidden=box.hidden=false;input.focus({preventScroll:true})
  }else if(e.target.closest?.('.pit-sheet input')&&e.key!=='Escape')e.stopImmediatePropagation()
 },opts)
 window.addEventListener('blur',e=>{if(e.target===window)end()},opts)
 signal.addEventListener('abort',()=>{box.remove();clearTimeout(hide)})
 async function refresh(action='friends',nick){
  if(loading)return
  loading=true;error=''
  try{friends=await rpc(action,{nick},signal);f.myNick=friends.nick}
  catch(e){error=e.message;if(error.includes('Войди'))friends=null}
  finally{loading=false;redraw()}
 }
 window.addEventListener('storage',e=>{if(e.key==='orbiz.session')location.reload()},opts)
 let open=online;online=false
 if(token())refresh()
 return {
  get after(){return after},
  messages(rows){for(const [n,nick,text] of rows){after=n;line(nick,text)}},
  connected(v){room=v;f.myNick=v.nick;after=0},
  failed(msg){room=null;error=msg;open=true;end()},
  tick(){if(open&&f.ready&&f.openOnline){open=false;f.openOnline()}},
  panel(entry,btn,content,update,busy){
   redraw=update
   function field(hint,len=32){
    const i=document.createElement('input');i.style.cssText=style;i.placeholder=hint;i.maxLength=len;content.append(i);return i
   }
   if(error)entry('Онлайн',error)
   if(!friends){
    entry('Orbiz','Для игры по сети войди в аккаунт. Код комнаты не заменяет вход.')
    btn('Войти в Orbiz',()=>window.top.location.href=new URL('../#login',location.href).href,true)
    btn('Обновить',()=>refresh());return
   }
   entry(friends.nick,'Tab · игроки     Enter · чат')
   if(!room){
    if(!guest){
     entry('Создать комнату','Лёгкий — через Orbiz. Локальный — в одной сети, с резервом через сервер.')
     const access=document.createElement('label'),check=document.createElement('input')
     check.type='checkbox';access.append(check,' Открыть для друзей');content.append(access)
     btn(busy?'Подключение…':'Лёгкий',()=>start('light',check.checked),true)
     btn('Локальная сеть',()=>start('lan',check.checked))
    }else btn('Войти по ссылке',start,true)
    const code=field('Код комнаты · 8 знаков',8)
    btn('Войти по коду',async()=>{
     try{
      const data=await rpc('resolve',{code:code.value},signal)
      const u=new URL(location.href);u.hash='pit-'+data.room
      location.href=u.href;location.reload()
     }catch(e){error=e.message;redraw()}
    })
   }else{
    entry('Код комнаты',room.code)
    const url=field('');url.readOnly=true;url.value=new URL('./?example=below&play=1&v=37#pit-'+room.room,location.href).href
    url.onclick=()=>url.select()
    btn('Скопировать ссылку',async()=>{try{await navigator.clipboard.writeText(url.value);url.select()}catch{url.select()}})
   }
   entry('Друзья','Заявки и контакты Orbiz')
   const nick=field('Ник друга')
   btn('Добавить в друзья',()=>refresh('request',nick.value))
   btn('Обновить список',()=>refresh())
   for(const p of peers.values())if(!friends.list.some(a=>a.nick===p.nick))btn('+ '+p.nick,()=>refresh('request',p.nick))
   for(const a of friends.list){
    entry(a.nick,{received:'Входящая заявка',sent:'Заявка отправлена',friend:'В друзьях'}[a.state])
    if(a.state==='friend'&&room&&!guest)btn('Пригласить '+a.nick,async()=>{
     try{await rpc('invite',{room:room.room,nick:a.nick,game:'below'},signal);error='Приглашение отправлено'}catch(e){error=e.message}redraw()
    })
    if(a.state==='received')btn('Принять',()=>refresh('accept',a.nick))
    btn({received:'Отклонить',sent:'Отозвать',friend:'Убрать из друзей'}[a.state],()=>refresh('remove',a.nick))
   }
  }
 }
}
