// One lease per top-level tab. Library owns the lease for its embedded games.
(()=>{
 if(self!==top||!window.ORBIZ_CONFIG)return
 const tab=crypto.randomUUID(),key='orbiz.session'
 const {supabaseUrl,supabaseAnonKey}=window.ORBIZ_CONFIG
 let title=document.currentScript.dataset.game||'',previous='',timer
 function send(action,token){
  if(!token)return
  fetch(supabaseUrl+'/rest/v1/rpc/orbiz_activity',{method:'POST',keepalive:true,
   headers:{apikey:supabaseAnonKey,authorization:'Bearer '+supabaseAnonKey,'content-type':'application/json'},
   body:JSON.stringify({p_token:token,p_action:action,p_data:{tab,title}})}).catch(()=>{})
 }
 function pulse(){
  const token=localStorage.getItem(key)
  if(previous&&previous!==token)send('leave',previous)
  previous=token;send('pulse',token)
  clearTimeout(timer);timer=setTimeout(pulse,12000)
 }
 window.orbizNowPlaying=name=>{title=String(name||'');pulse()}
 addEventListener('storage',e=>{if(e.key===key)pulse()})
 addEventListener('pagehide',()=>{clearTimeout(timer);send('leave',previous)})
 addEventListener('pageshow',pulse)
})()
