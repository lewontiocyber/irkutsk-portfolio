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
  const s=document.createElement('script');s.src='exile-pack.js?v=1';s.onload=ok;s.onerror=()=>{s.remove();fail(Error('Не удалось загрузить ресурсы мира'))};document.head.append(s)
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
  const share=document.createElement('button')
  share.style.bottom='52px'
  function boot(){
   share.remove()
   if(!panel.open)return
   port?.close()
   const channel=new MessageChannel()
   port=channel.port1
   const data={}
   for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k.startsWith(prefix))data[k.slice(prefix.length)]=localStorage.getItem(k)}
   const options=exileOptions(source)
   frame.onload=()=>{frame.contentWindow.postMessage({options,data,code:location.hash.match(/^#exile-([A-F0-9]{8})$/)?.[1]},'*',[channel.port2]);frame.focus()}
   port.onmessage=async({data:{kind,key,value,id,action,args}})=>{
    if(kind==='closed')return panel.close()
    if(kind==='restart')return boot()
    if(kind==='save'&&/^rubup_[a-z0-9_]+$/i.test(key)){
     try{if(value==null)localStorage.removeItem(prefix+key);else localStorage.setItem(prefix+key,value)}catch{port.postMessage({warning:'Не хватает места для сохранения'})}
    }
    if(kind==='rpc'&&options.online&&['create','resolve','join','sync','chat','friends','request','accept','remove'].includes(action)){
     const reply=port
     try{
      const token=localStorage.getItem('orbiz.session')
      if(!token)throw Error('Сначала войди в аккаунт Orbiz в Библиотеке')
      const {supabaseUrl,supabaseAnonKey}=await orbizLoadConfig()
      const res=await fetch(supabaseUrl+'/rest/v1/rpc/orbiz_social',{method:'POST',signal:AbortSignal.any([controller.signal,AbortSignal.timeout(9000)]),headers:{apikey:supabaseAnonKey,authorization:'Bearer '+supabaseAnonKey,'content-type':'application/json'},body:JSON.stringify({p_token:token,p_action:action,p_data:args})})
      const result=await res.json()
      if(!res.ok)throw Error(result.message||'Нет соединения')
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
      }
      reply.postMessage({id,result})
     }catch(e){reply.postMessage({id,error:e.message})}
    }
   }
   frame.srcdoc=view
  }
  boot()
 }catch(e){panel.close();toast(e.message)}
}
async function exportExile(source){
 const view=await exilePack(),options={...exileOptions(source),online:false}
 const init='const channel=new MessageChannel();channel.port1.onmessage=e=>{const {kind,key,value}=e.data;if(kind==="restart")location.reload();if(kind==="save"){if(value==null)localStorage.removeItem(key);else localStorage.setItem(key,value)}};window.postMessage({options:'+JSON.stringify(options)+',data:Object.fromEntries(Object.entries(localStorage).filter(([k])=>k.startsWith("rubup_")))},"*",[channel.port2])'
 const a=document.createElement('a');a.download=fileTitle(source.title)+'.html';a.href=URL.createObjectURL(new Blob([view.replace('</body>','<script>'+init+'</scr'+'ipt></body>')],{type:'text/html'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
