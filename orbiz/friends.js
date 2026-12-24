'use strict';
const gamesTogether={below:'Ниже отметки',exile:'Изгнанник'};
const socialCall=(action,data={})=>rpc(['inbox','dismiss'].includes(action)?'orbiz_mail':'orbiz_social',{p_token:sessionToken(),p_action:action,p_data:data});
const avatarOk=src=>typeof src==='string'&&src.startsWith('data:image/jpeg;base64,');
function personNick(person){return typeof person==='string'?person:person?.nick||''}
function paintFriendAvatar(host,person){
 const nick=personNick(person),avatar=document.createElement('b');
 avatar.setAttribute('aria-hidden','true');
 avatar.textContent=Array.from(nick).slice(0,2).join('').toUpperCase()||'?';
 const src=typeof person==='object'?person.avatar:'';
 if(avatarOk(src)){
  const image=new Image();
  image.alt='';image.decoding='async';image.src=src;
  image.onload=()=>{avatar.replaceChildren(image);avatar.classList.add('has-photo')};
  image.onerror=()=>image.remove();
 }
 host.append(avatar);return avatar
}
function friendRow(host,person,desc){
 const nick=personNick(person),el=document.createElement('section'),info=document.createElement('div');
 el.className='friend-row';
 const title=typeof person==='object'&&person.display_name&&person.display_name!==nick?person.display_name:nick;
 info.append(profileLink(nick,title,'text-link'),paragraph(desc));
 paintFriendAvatar(el,person);el.append(info);host.append(el);return el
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
    const row=friendRow(list,p,{received:'Хочет добавить тебя',sent:'Заявка отправлена',friend:text}[p.state])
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
  finally{if(list.isConnected&&$('dialog').open)setTimeout(update,document.hidden?12000:4500)}
 }
 await update()
}
function activity(action,data={}){
 return rpc('orbiz_activity',{p_token:sessionToken(),p_action:action,p_data:data})
}

function chooseTogether(nick){
 const body=dialog('Играть с '+nick);
 body.append(paragraph('Выбери игру. Когда комната откроется, друг получит приглашение.'));
 for(const game of Object.keys(gamesTogether))body.append(button(gamesTogether[game],()=>partyMenu(game,nick),'button outline party-option'))
}
function partyMenu(game,nick){
 const body=dialog(gamesTogether[game]);
 if(!nick)body.append(button('Одиночная игра',()=>launchRoom(game,{launch:'solo'}),'button outline party-option'));
 if(!user){body.append(button('Войти для игры с друзьями',()=>{nextAfterAuth=()=>partyMenu(game);signForm()},'button primary party-option'));return}
 const launch=document.createElement('details'),head=document.createElement('summary')
 head.textContent=nick?'Пригласить '+nick:'Создать комнату';head.className='button outline party-option';launch.open=!!nick;launch.append(head);body.append(launch)
 const access=document.createElement('label'),check=document.createElement('input')
 check.type='checkbox';access.className='friends-access'
 access.append(check,'Открыть для друзей');launch.append(access)
 const modes=actionRow()
 for(const [mode,label] of [['light','Интернет'],['lan','LAN / VPN']]){
  modes.append(button(label,()=>launchRoom(game,{launch:'host',mode,access:check.checked?'friends':'private'},nick),'button primary'))
 }
 launch.append(modes)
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
 return openStage(url,gamesTogether[game])
}
function openStage(url,title){
 const child=window.open(url.href,'_blank','popup,width=1280,height=800,resizable=yes')
 if(!child){toast('Разреши всплывающие окна Orbiz и повтори вход');return false}
 child.opener=null;$('dialog').close();return true
}
function renderInbox(host,data){
 host.replaceChildren();
 const empty=$('mailEmpty');if(empty)empty.hidden=!!(data.invites.length||data.requests.length);
 for(const inv of data.invites){
  const row=friendRow(host,inv,'Приглашает в «'+gamesTogether[inv.game]+'»');
  row.append(button('Принять',()=>{if(launchRoom(inv.game,{launch:'join',room:inv.room,code:inv.code}))socialCall('dismiss',{id:inv.id}).catch(()=>{})},'button primary'),
   button('Отклонить',async()=>{try{await socialCall('dismiss',{id:inv.id});row.remove();refreshSummary()}catch(err){toast(err.message)}}))
 }
 for(const person of data.requests){
  const nick=personNick(person);
  relation(friendRow(host,person,'Заявка в друзья'),nick,'received',openMessages)
 }
}
