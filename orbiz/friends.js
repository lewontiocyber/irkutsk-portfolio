'use strict';
const gamesTogether={below:'Ниже отметки',exile:'Изгнанник'};
const socialCall=(action,data={})=>rpc(['inbox','dismiss'].includes(action)?'orbiz_mail':'orbiz_social',{p_token:sessionToken(),p_action:action,p_data:data});
function friendRow(host,nick,desc){
 const el=document.createElement('section'),info=document.createElement('div'),avatar=document.createElement('b');
 el.className='friend-row';avatar.textContent=Array.from(nick)[0].toUpperCase();
 info.append(profileLink(nick,nick,'text-link'),paragraph(desc));el.append(avatar,info);host.append(el);return el
}
function relation(row,nick,state,reload){
 function act(label,action){
  row.append(button(label,async e=>{
   e.currentTarget.disabled=true;
   try{await socialCall(action,{nick});refreshSummary();reload()}catch(err){toast(err.message);row.querySelectorAll('button').forEach(b=>b.disabled=false)}
  },action==='accept'?'button primary':'button outline'))
 }
 if(state==='received')act('Принять','accept');
 act(state==='received'?'Отклонить':state==='sent'?'Отозвать':'Удалить','remove')
}
async function openFriends(){
 if(!user){nextAfterAuth=openFriends;return signForm()}
 const body=dialog('Друзья'),form=document.createElement('form'),input=document.createElement('input'),list=document.createElement('div');
 form.className='friend-search';input.placeholder='Ник в Orbiz';input.maxLength=32;input.required=true;
 const add=button('Добавить',null,'button primary');add.type='submit';form.append(input,add);
 body.append(form,actionRow(button('Сообщения',openMessages),button('Обновить',openFriends)),list);
 form.onsubmit=async e=>{e.preventDefault();add.disabled=true;try{await socialCall('request',{nick:input.value.trim()});openFriends()}catch(err){toast(err.message);add.disabled=false}};
 list.textContent='Загружаем друзей…';
 let last='',busy=false
 async function update(){
  if(!list.isConnected||!$('dialog').open)return
  try{
   if(document.hidden||busy)return
   const [{list:people},states]=await Promise.all([socialCall('friends'),activity('list')])
   const next=JSON.stringify([people,states])
   if(!list.isConnected||last===next)return
   last=next
   const byName=new Map(states.map(s=>[s.nick,s]))
   const priority=p=>p.state==='received'?0:byName.get(p.nick)?.joinable?1:byName.get(p.nick)?.online?2:p.state==='friend'?3:4
   people.sort((a,b)=>priority(a)-priority(b))
   list.textContent=people.length?'':'Добавь друга по нику, чтобы пригласить его в игру.'
   for(const p of people){
    const status=byName.get(p.nick),title=gamesTogether[status?.game]||status?.title
    const text=status?.online?'Онлайн'+(title?' · '+title:' · В библиотеке')+(status.full?' · Комната заполнена':''):'Офлайн'
    const row=friendRow(list,p.nick,{received:'Хочет добавить тебя',sent:'Заявка отправлена',friend:text}[p.state])
    if(p.state==='friend'){
     row.dataset.status=status?.online?'online':'offline'
     if(status?.joinable)row.append(button('Подключиться',async e=>{
      const b=e.currentTarget;b.disabled=true;busy=true
      try{
       const r=await activity('connect',{nick:p.nick,game:status.game})
       if(row.isConnected&&$('dialog').open)launchRoom(r.game,{launch:'join',room:r.room,code:r.code})
      }catch(err){toast(err.message);b.disabled=false;last=''}
      finally{busy=false}
     },'button primary'))
     row.append(button('Пригласить',()=>chooseTogether(p.nick),status?.joinable?'button outline':'button primary'))
    }
    relation(row,p.nick,p.state,openFriends)
   }
  }catch(err){list.textContent=err.message;last=''}
  finally{if(list.isConnected&&$('dialog').open)setTimeout(update,4500)}
 }
 await update()
}
function activity(action,data={}){
 return rpc('orbiz_activity',{p_token:sessionToken(),p_action:action,p_data:data})
}
$('navFriends').onclick=openFriends;
function chooseTogether(nick){
 const body=dialog('Играть с '+nick);
 body.append(paragraph('Выбери игру. Когда комната откроется, друг получит приглашение.'));
 for(const game of Object.keys(gamesTogether))body.append(button(gamesTogether[game],()=>partyMenu(game,nick),'button outline party-option'))
}
function partyMenu(game,nick){
 const body=dialog(gamesTogether[game]);
 if(!nick)body.append(button('Одиночная игра',()=>launchRoom(game,{launch:'solo'}),'button outline party-option'));
 if(!user){body.append(button('Войти для игры с друзьями',()=>{nextAfterAuth=()=>partyMenu(game);signForm()},'button primary party-option'));return}
 body.append(paragraph(nick?'Пригласить '+nick:'Создать комнату'));
 const access=document.createElement('label'),check=document.createElement('input')
 check.type='checkbox';access.className='friends-access'
 access.append(check,'Открыть для друзей');body.append(access)
 const hint=paragraph('Вход по приглашению или коду')
 check.onchange=()=>hint.textContent=check.checked?'Друзья смогут зайти без кода из списка друзей':'Вход по приглашению или коду'
 body.append(hint)
 for(const [mode,label,detail] of [['light','Лёгкий','Через сервер Orbiz · для разных сетей'],['lan','Локальная сеть','Прямое соединение в одной сети Wi-Fi или по кабелю. Вход через интернет.']]){
  const el=button(label,()=>launchRoom(game,{launch:'host',mode,access:check.checked?'friends':'private'},nick),'button outline party-option');
  el.append(paragraph(detail));body.append(el)
 }
 if(!nick){
  const code=document.createElement('input');code.placeholder='Код комнаты';code.maxLength=8;
  const form=document.createElement('div');form.className='friend-search';
  const enter=()=>{const v=code.value.trim().toUpperCase();if(!/^[A-F0-9]{8}$/.test(v))return toast('Введи 8 символов кода');launchRoom(game,{launch:'join',code:v})};
  code.onkeydown=e=>{if(e.key==='Enter')enter()};form.append(code,button('Войти',enter,'button primary'));body.append(form,button('Пригласить друга',openFriends))
 }
}
function launchRoom(game,options,nick){
 const url=new URL(engineBase);
 url.searchParams.set(game==='below'?'example':'library',game==='below'?'below':'example-exile');
 for(const [k,v] of Object.entries({...options,play:1,theme:document.documentElement.dataset.theme}))url.searchParams.set(k,v);
 if(nick){const id=crypto.randomUUID();sessionStorage.setItem('invite.'+id,nick);url.searchParams.set('ticket',id)}
 if(options.launch==='join'&&options.code&&game==='exile')url.hash='exile-'+options.code;
 if(options.room&&game==='below')url.hash='pit-'+options.room;
 openStage(url,gamesTogether[game])
}
function openStage(url,title){
 $('dialog').close();
 const stage=document.createElement('dialog'),frame=document.createElement('iframe');
 stage.className='party-stage';frame.title=title;frame.allow='fullscreen; autoplay';frame.src=url;
 const leave=button('× Выйти',()=>{
  const inner=frame.contentDocument?.querySelector('dialog.vehicle-preview[open]');
  if(inner&&url.searchParams.get('library')==='example-exile'){
   inner.addEventListener('close',()=>stage.close(),{once:true});
   inner.querySelector('button').click()
  }else stage.close()
 },'stage-leave');
 stage.oncancel=e=>e.preventDefault();
 window.orbizNowPlaying?.(title);
 stage.onclose=()=>{stage.remove();window.orbizNowPlaying?.('');refreshSummary()};
 stage.append(frame,leave);document.body.append(stage);stage.showModal();
 // Fullscreen is requested on a regular ancestor during a trusted gesture.
 document.documentElement.requestFullscreen?.().catch(()=>{});
 stage.addEventListener('close',()=>{if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})});
 frame.onload=()=>{
  frame.focus();
  if(url.searchParams.get('library')==='example-exile'){
   const doc=frame.contentDocument;
   const watch=new MutationObserver(()=>{
    const panel=doc.querySelector('dialog.vehicle-preview[open]');
    if(panel){watch.disconnect();panel.addEventListener('close',()=>stage.close(),{once:true})}
   });
   watch.observe(doc.body,{childList:true});
   if(doc.querySelector('dialog.vehicle-preview[open]')){
    watch.disconnect();doc.querySelector('dialog.vehicle-preview').addEventListener('close',()=>stage.close(),{once:true})
   }
  }
 }
}
function renderInbox(host,data){
 host.replaceChildren();
 const empty=$('mailEmpty');if(empty)empty.hidden=!!(data.invites.length||data.requests.length);
 for(const inv of data.invites){
  const row=friendRow(host,inv.nick,'Приглашает в «'+gamesTogether[inv.game]+'»');
  row.append(button('Принять',()=>{launchRoom(inv.game,{launch:'join',room:inv.room,code:inv.code});socialCall('dismiss',{id:inv.id}).catch(()=>{})},'button primary'),
   button('Отклонить',async()=>{try{await socialCall('dismiss',{id:inv.id});row.remove();refreshSummary()}catch(err){toast(err.message)}}))
 }
 for(const nick of data.requests)relation(friendRow(host,nick,'Заявка в друзья'),nick,'received',openMessages)
}
