'use strict';
function exileOptions(source){
 const all=source.sprites.flatMap(s=>s.scripts.filter(stack=>stack[0]?.type==='start').flat())
 if(!all.some(b=>b.type==='exileWorld'))return null
 const config=type=>all.find(b=>b.type===type)?.params||{}
 const {seed,intro}=config('exileWorld'),{speed,jump,health}=config('exileHero')
 return {seed:Math.round(seed||0),intro:intro!=='off',speed:speed||355,jump:jump||615,health:health||100,online:config('exileParty').online!=='off'}
}
async function exilePack(){
 if(!window.exileScene)await new Promise((ok,fail)=>{
  const s=document.createElement('script');s.src='exile-pack.js?v=hud10';s.onload=ok;s.onerror=()=>{s.remove();fail(Error('Не удалось загрузить ресурсы мира'))};document.head.append(s)
 })
 return window.exileScene
}
async function previewExile(source){
 const panel=document.createElement('dialog'),frame=document.createElement('iframe'),close=document.createElement('button')
 panel.className='vehicle-preview';frame.title=source.title;frame.sandbox='allow-scripts allow-pointer-lock'
 close.textContent=playingFile?'× Выйти':'× В редактор';close.onclick=()=>{
  if(!port)return panel.close()
  port.postMessage({kind:'quit'})
  setTimeout(()=>{if(panel.open)panel.close()},600)
 }
 panel.oncancel=e=>{e.preventDefault();close.click()}
 panel.append(frame,close);document.body.append(panel);panel.showModal()
 const prefix='orbiz.exile.',controller=new AbortController()
 let port
 panel.onclose=()=>{controller.abort();port?.close();panel.remove()}
 try{
  const view=await exilePack()
  const share=document.createElement('button'),inviteButton=document.createElement('button')
  inviteButton.textContent='Пригласить друга'
  inviteButton.style.bottom='96px'
  share.style.bottom='52px'
  function boot(){
   share.remove();inviteButton.remove()
   if(!panel.open)return
   port?.close()
   const channel=new MessageChannel()
   port=channel.port1;panel.adminPort=port;port.postMessage({adminKey:window.orbizAdminReady?.()})
   const data={}
   for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(prefix))data[k.slice(prefix.length)]=localStorage.getItem(k)}
   const options=exileOptions(source)
   const params=new URLSearchParams(location.search)
   options.launch=params.get('launch')
   options.mode=params.get('mode')
   options.friendsOpen=params.get('access')==='friends'
   options.editor=(source.sprites||[]).filter(s=>s.world?.exile&&s.visible!==false).map(s=>({name:s.name,x:s.x/12,y:s.y/12,z:(s.modelDepth||0)/12,visible:s.visible!==false}))
   const call=orbizLink('exile',controller.signal)
   const later=orbizClock(controller.signal)
   frame.onload=()=>{frame.contentWindow.postMessage({options,data,code:location.hash.match(/^#exile-([A-F0-9]{8})$/)?.[1]},'*',[channel.port2]);frame.focus()}
   port.onmessage=async({data:{kind,key,value,id,action,args}})=>{
    if(kind==='diagnostics')return window.orbizHealth.toggle()
    if(kind==='delay'){
     const dest=port
     return later(()=>dest.postMessage({id,result:true}),Math.min(5000,Math.max(20,value)))
    }
    if(kind==='adminMenu')return window.orbizAdminMenu?.()
    if(kind==='closed')return panel.close()
    if(kind==='restart')return boot()
    if(kind==='save'&&/^rubup_[a-z0-9_]+$/i.test(key)){
     try{if(value==null)localStorage.removeItem(prefix+key);else localStorage.setItem(prefix+key,value)}catch{port.postMessage({warning:'Не хватает места для сохранения'})}
    }
    if(kind==='rpc'&&options.online&&['create','resolve','join','sync','chat','friends','request','accept','remove','invite'].includes(action)){
     const reply=port
     try{
      const remote=async(action,args)=>{
      const token=localStorage.getItem('orbiz.session')
      if(!token)throw Error('Сначала войди в аккаунт Orbiz в Библиотеке')
      const {supabaseUrl,supabaseAnonKey}=await orbizLoadConfig()
      const res=await fetch(supabaseUrl+'/rest/v1/rpc/'+(action==='invite'?'orbiz_mail':'orbiz_social'),{method:'POST',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(9000)]),headers:{apikey:supabaseAnonKey,authorization:'Bearer '+supabaseAnonKey,'content-type':'application/json'},body:JSON.stringify({p_token:token,p_action:action,p_data:args})})
      const result=await res.json()
      if(!res.ok)throw Object.assign(Error(result.message||'Нет соединения'),{transient:res.status>=500||[429,408].includes(res.status)})
      return result
      }
      const result=await call(action,args,remote)
      if(reply===port && ['create','join'].includes(action) && /^[A-F0-9]{8}$/.test(result.code)){
       const link='https://lewontiocyber.github.io/irkutsk-portfolio/orbiz/engine/?library=example-exile&play=1#exile-'+result.code
       share.textContent='Ссылка на комнату'
       share.onclick=async()=>{
        try{await navigator.clipboard.writeText(link);share.textContent='Скопировано'}
        catch{window.prompt('Ссылка на комнату',link)}
        frame.focus()
        setTimeout(()=>share.textContent='Ссылка на комнату',1800)
       }
       panel.append(share)
       if(action==='create'){
        panel.append(inviteButton)
        inviteButton.onclick=async()=>{
         const list=document.createElement('dialog'),title=document.createElement('h2'),done=document.createElement('button')
         list.style.cssText='max-width:min(390px,90vw);padding:24px;border:1px solid #67607e;background:#181725;color:#fff;border-radius:20px'
         title.textContent='Пригласить в комнату'
         done.textContent='Закрыть';done.onclick=()=>list.close()
         list.onclose=()=>{list.remove();frame.focus()}
         list.append(title,done);panel.append(list);list.showModal()
         try{
          const friends=(await remote('friends',{})).list.filter(p=>p.state==='friend')
          if(!friends.length)title.after('Добавь друга в Library по нику. ')
          for(const {nick} of friends){
           const send=document.createElement('button')
           send.style.cssText='display:block;width:100%;margin:12px 0;padding:10px;background:#5742ae;color:white;border-radius:10px'
           send.textContent=nick+' · Пригласить'
           send.onclick=async()=>{
            send.disabled=true
            try{await remote('invite',{room:result.room,game:'exile',nick});send.textContent=nick+' · Отправлено'}
            catch(e){send.textContent=e.message;send.disabled=false}
           }
           done.before(send)
          }
         }catch(e){title.after(e.message)}
        }
       }
      }
      reply.postMessage({id,result})
     }catch(e){reply.postMessage({id,error:e.message,transient:e.transient||['TypeError','TimeoutError','AbortError','SyntaxError','NetworkError'].includes(e.name)})}
    }
   }
   frame.srcdoc=view.replace('</body>','<script>(function(){const wait=setInterval(()=>{if(typeof player==="undefined"||typeof options==="undefined"||!options.editor)return;clearInterval(wait);const hero=options.editor.find(o=>o.name==="Кай");if(hero&&typeof TILE==="number"){player.x=(Math.round(player.x/TILE)+hero.x/.55)*TILE;}},200);setTimeout(()=>clearInterval(wait),8000)})();</scr'+'ipt></body>')
  }
  boot()
 }catch(e){panel.close();toast(e.message)}
}
async function exportExile(source){
 const view=await exilePack(),options={...exileOptions(source),online:false}
 const init='const channel=new MessageChannel();channel.port1.onmessage=e=>{const {kind,key,value}=e.data;if(kind==="restart")location.reload();if(kind==="save"){if(value==null)localStorage.removeItem(key);else localStorage.setItem(key,value)}};window.postMessage({options:'+JSON.stringify(options)+',data:Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith("rubup_")))},"*",[channel.port2])'
 const a=document.createElement('a');a.download=fileTitle(source.title)+'.html';a.href=URL.createObjectURL(new Blob([view.replace('</body>','<script>'+init+'</scr'+'ipt></body>')],{type:'text/html'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
