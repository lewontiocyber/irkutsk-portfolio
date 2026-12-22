'use strict';
// A single viewer is shared by the three worlds. Catalog and account requests never wait for WebGL.
const libraryUI=(()=>{
 const worlds={
  hornli:['Экспедиция','Пройди по гребню Хёрнли до вершины на высоте 4 478 метров. Береги силы для спуска и следи за метелью.'],
  below:['Кооператив','Осуши долину вместе с друзьями. Собери сеть насосов, очисти воду и зажги маяк.'],
  district:['FPV-гонка','Проведи дрон сквозь 14 колец над кварталом и опереди запись своего лучшего полёта.']
 };
 const pref=(name,value)=>{try{if(value==null)return localStorage.getItem('orbiz-'+name);localStorage.setItem('orbiz-'+name,value);return true}catch{return null}};
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const guestKey='bookmarks-guest';
 const local=()=>{try{const ids=JSON.parse(pref(guestKey));if(Array.isArray(ids))return new Set(ids.filter(i=>typeof i==='string'))}catch{}return new Set()};
 let bookmarks=local(),token='',queue=Promise.resolve(),version=0,status='',pending=0;
 let scene,loading=false,failed=false,slides=[],current='',paused=pref('motion')==='off'||motion.matches||!!navigator.connection?.saveData;
 function mark(node){
  const active=bookmarks.has(node.dataset.save);
  node.title=(active?'Убрать из закладок':'В закладки')+' · '+node.dataset.name;
  node.setAttribute('aria-pressed',String(active));node.setAttribute('aria-label',node.title);
 }
 function book(item){
  const el=button('',()=>toggle(item.id),'save-item','bookmark');
  el.dataset.save=item.id;el.dataset.name=item.title;mark(el);return el
 }
 function update(){
  if(api.scope==='saved')renderCatalog();else sync();
  document.querySelectorAll('[data-save]').forEach(mark)
 }
 function fetchSaved(){
  if(!token||pending||token!==sessionToken())return;
  const n=++version;status='Загрузка…';sync();
  rpc('orbiz_bookmarks',{p_token:token}).then(list=>{
   if(n!==version||token!==sessionToken())return;
   bookmarks=new Set(list);status='В аккаунте';update()
  }).catch(()=>{if(n===version){status='Нет связи с сервером';sync()}})
 }
 function userChanged(){
  const next=user?sessionToken():'';
  if(next===token)return;
  token=next;version++;queue=Promise.resolve();pending=0;status='';
  bookmarks=next?new Set():local();
  if(next)fetchSaved();else update()
 }
 function toggle(id){
  if(sessionToken()!==token){toast('Обнови страницу, чтобы синхронизировать аккаунт');return}
  const active=!bookmarks.has(id),owner=token;
  if(active)bookmarks.add(id);else bookmarks.delete(id);
  if(!owner){
   if(!pref(guestKey,JSON.stringify([...bookmarks])))toast('Закладки останутся только до закрытия страницы');
   update();return
  }
  ++version;pending++;status='Сохранение…';update();
  queue=queue.then(async()=>{
   if(owner!==token)return;
   try{
    const list=await rpc('orbiz_bookmarks',{p_token:owner,p_id:id,p_saved:active});
    if(owner===token&&pending===1){bookmarks=new Set(list);status='В аккаунте'}
   }catch{
    if(owner===token){
     if(active)bookmarks.delete(id);else bookmarks.add(id);
     status='Ошибка сохранения';toast('Не удалось сохранить закладку. Проверь подключение.')
    }
   }finally{if(owner===token){pending--;update()}}
  })
 }
 function sync(){
  const available=items.filter(i=>!archivedExamples.has(i.id));
  const projects=available.filter(i=>i.kind==='project'),count=available.filter(i=>bookmarks.has(i.id)).length;
  const counts={projects:projects.length,assets:available.length-projects.length,saved:count};
  const page=api.scope==='home'&&kind==='project'?'projects':api.scope;
  for(const node of document.querySelectorAll('[data-section]')){
   const key=node.dataset.section;
   node.setAttribute('aria-pressed',String(key===page));
   if(key!=='home')node.querySelector('span').textContent=counts[key]
  }
  $('saveState').hidden=page!=='saved'||managing;
  $('saveState').textContent=token?status:'На этом устройстве';
  if(!managing&&page==='saved')$('catalogTitle').textContent='Закладки';
  if(!managing&&page==='projects')$('catalogTitle').textContent='Игры';
  if(!managing&&page==='assets'&&kind==='all')$('catalogTitle').textContent='Ассеты';
  if(!managing&&page==='home'&&kind==='all'&&!$('welcome').hidden)$('catalogTitle').textContent='Каталог ассетов';
  const recent=projects.find(i=>i.id===pref('last-play'));
  const box=$('recentPlay');box.hidden=!recent;
  if(recent&&box.dataset.item!==recent.id){
   const link=play(recent,recent.title,'recent-link');
   link.title='Сыграть снова · '+recent.title;
   const label=document.createElement('span');label.textContent='Недавно';
   box.dataset.item=recent.id;box.replaceChildren(label,link)
  }
 }
 function go(scope){
  api.scope=scope==='projects'?'home':scope;
  kind=scope==='projects'?'project':'all';modelSet='all';$('sort').value='relevance';$('search').value='';
  catalogChanged();window.scrollTo(0,0);
  if(scope==='saved')fetchSaved()
 }
 function play(item,label,style,symbol='play'){
  const url=new URL(engineBase);url.searchParams.set('library',item.id);url.searchParams.set('play','1');
  return flightAction(item,label,url.href,symbol,style)
 }
 function control(id,name,glyph){
  const el=$(id);el.title=name;el.setAttribute('aria-label',name);el.innerHTML=icon(glyph)
 }
 function loadStage(){
  if(loading||failed||scene||!current||$('welcome').hidden)return;
  loading=true;
  const script=document.createElement('script');script.src='gallery.js?v=sky50';
  const fallback=()=>{failed=true;$('island').classList.remove('rendered');$('island').tabIndex=-1;$('animateScene').hidden=true;$('welcome').classList.add('still')};
  script.onerror=fallback;
  script.onload=()=>{try{scene=new OrbizStage($('island'));scene.select(current,paused)}catch{fallback()}};
  document.head.append(script)
 }
 function motionButton(){
  control('animateScene',paused?'Включить анимацию':'Остановить анимацию',paused?'play':'pause');
  $('welcome').classList.toggle('paused',paused)
 }
 function show(projects){
  const prior=slides.join(',');
  slides=Object.keys(worlds).filter(key=>projects.some(p=>p.id==='example-'+key));
  if(!slides.length)return;
  if(prior!==slides.join(',')){
   $('sceneTabs').replaceChildren(...slides.map(key=>{
    const b=button('',()=>select(key),'scene-tab');
    b.title=projects.find(p=>p.id==='example-'+key).title;b.setAttribute('aria-label',b.title);return b
   }))
  }
  select(slides.includes(current)?current:slides[0])
 }
 function select(id){
  const slide=items.find(i=>i.id==='example-'+id);if(!slide)return;
  const changed=id!==current,heading=$('welcomeTitle'),tray=$('welcome');
  const index=slides.indexOf(id);
  [...$('sceneTabs').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(index===i)));
  $('scenePage').textContent=String(index+1).padStart(2,'0')+' / '+String(slides.length).padStart(2,'0');
  if(changed){
   tray.dataset.scene=id;current=id;
   $('islandStill').src='island-'+id+'.webp';
   $('gameKicker').innerHTML=icon('sparkle')+'Выбор Orbiz <b></b> '+worlds[id][0];
   heading.textContent=slide.title;$('heroSummary').textContent=worlds[id][1];
   $('heroActions').replaceChildren(play(slide,'Играть','button primary'),button('Подробнее',()=>detail(slide),'button outline'),book(slide));
   if(scene&&!failed)scene.select(id,paused);
   if(!paused&&heading.animate)for(const el of [heading.parentElement,$('heroActions'),$('island')])
    el.animate([{opacity:.32,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:320,easing:'ease-out'})
  }
  if(!scene&&!paused)requestAnimationFrame(loadStage)
 }
 function layout(mode){
  $('cards').dataset.layout=mode;
  for(const el of document.querySelectorAll('[data-layout]:is(button)'))el.setAttribute('aria-pressed',String(el.dataset.layout===mode))
 }
 function init(){
  const hero=$('welcome');
  const expand=value=>{
   hero.classList.toggle('immersive',value);document.body.classList.toggle('in-scene',value);
   for(const el of document.querySelectorAll('body>.top,main > :not(#welcome)'))el.inert=value;
   control('enlargeScene',value?'Закрыть сцену':'Развернуть сцену',value?'collapse':'expand');
   $('enlargeScene').focus({preventScroll:true});if(value)loadStage()
  };
  $('enlargeScene').onclick=()=>expand(!hero.classList.contains('immersive'));
  motionButton();
  $('animateScene').onclick=()=>{
   paused=!paused;pref('motion',paused?'off':'on');motionButton();
   if(scene)scene.select(current,paused);else loadStage()
  };
  $('island').addEventListener('pointerdown',loadStage);$('island').addEventListener('focus',loadStage);
  $('scenePrev').onclick=()=>select(slides[(slides.indexOf(current)+slides.length-1)%slides.length]);
  $('sceneNext').onclick=()=>select(slides[(slides.indexOf(current)+1)%slides.length]);
  document.addEventListener('keydown',e=>{
   if($('dialog').open)return;
   if(e.key==='Escape'&&hero.classList.contains('immersive')){expand(false);return}
   if((e.ctrlKey||e.metaKey)&&e.code==='KeyK'&&!document.body.classList.contains('in-scene')){
    e.preventDefault();$('search').focus();$('search').select()
   }
  });
  document.querySelectorAll('[data-section]').forEach(b=>b.onclick=()=>go(b.dataset.section));
  document.querySelectorAll('#densityChoice button').forEach(b=>b.onclick=()=>{layout(b.dataset.layout);pref('layout',b.dataset.layout)});
  layout(pref('layout')==='list'?'list':'grid');
  addEventListener('storage',e=>{
   if(e.key==='orbiz-'+guestKey&&!token){bookmarks=local();update()}
   if(e.key==='orbiz-last-play')sync()
  });
  document.addEventListener('visibilitychange',()=>{if(!document.hidden){sync();fetchSaved()}});
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  for(const group of [$('featured'),$('games'),$('cards')]){
   let last=null;
   const clear=()=>{if(last){last.style.removeProperty('--tilt-x');last.style.removeProperty('--tilt-y');last=null}};
   group.addEventListener('pointermove',e=>{
    if(!fine.matches||motion.matches||group.dataset.layout==='list')return;
    const card=e.target.closest('.card');
    if(card!==last)clear();if(!card)return;
    const r=card.getBoundingClientRect();last=card;
    card.style.setProperty('--tilt-x',((.5-(e.clientY-r.top)/r.height)*3).toFixed(1)+'deg');
    card.style.setProperty('--tilt-y',(((e.clientX-r.left)/r.width-.5)*4).toFixed(1)+'deg')
   },{passive:true});group.addEventListener('pointerleave',clear)
  }
 }
 const api={init,show,sync,userChanged,go,book,scope:'home',visible:i=>api.scope==='saved'?bookmarks.has(i.id):api.scope!=='assets'||i.kind!=='project'};
 return api
})();

