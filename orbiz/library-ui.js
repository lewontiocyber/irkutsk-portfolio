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
  api.format='all';
  kind=scope==='projects'?'project':'all';modelSet='all';$('sort').value=scope==='projects'?'recent':'relevance';$('search').value='';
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
  const script=document.createElement('script');script.src='gallery.js?v=scene27';
  const fallback=()=>{$('sceneLens').hidden=true;failed=true;$('island').classList.remove('rendered');$('island').tabIndex=-1;$('animateScene').hidden=true;$('welcome').classList.add('still')};
  script.onerror=fallback;
  script.onload=()=>{try{scene=new OrbizStage($('island'));scene.select(current,paused);setLens(magnification)}catch{fallback()}};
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
    b.title=projects.find(p=>p.id==='example-'+key).title;b.setAttribute('aria-label',b.title);
    const miniature=new Image();miniature.src='island-'+key+'.webp';miniature.alt='';
    miniature.draggable=false;b.append(miniature);return b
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
   setLens(1);
   if(!paused&&!motion.matches&&heading.animate){
    [heading,$('heroSummary'),$('heroActions')].forEach((el,i)=>el.animate([{opacity:.2,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:390,delay:i*55,fill:'backwards',easing:'cubic-bezier(.16,.82,.3,1)'}))
   }
  }
  if(!scene&&!paused)requestAnimationFrame(loadStage)
 }
 function layout(mode){
  $('cards').dataset.layout=mode;
  for(const el of document.querySelectorAll('[data-layout]:is(button)'))el.setAttribute('aria-pressed',String(el.dataset.layout===mode))
 }
 // Magnification changes the showcase camera, never the game's saved viewpoint.
 let magnification=1;
 function setLens(value,center=false){
  magnification=Math.min(1.7,Math.max(.7,Math.round(value*100)/100));
  $('sceneReset').textContent=Math.round(magnification*100)+'%';
  $('sceneCloser').disabled=magnification>=1.7;
  $('sceneFarther').disabled=magnification<=.7;
  if(!scene||failed)return;
  if(center)scene.theta=scene.elevation=0;
  scene.camera.zoom=magnification;
  scene.paint(true)
 }
 function addLens(){
  const controls=document.createElement('div');
  controls.id='sceneLens';controls.setAttribute('role','group');controls.setAttribute('aria-label','Масштаб обзора');
  for(const [id,title,glyph,step] of [
   ['sceneFarther','Отдалить','−',-.15],['sceneReset','Сбросить ракурс и масштаб','100%',0],
   ['sceneCloser','Приблизить','+',.15]
  ]){
   const b=button(glyph,()=>{loadStage();setLens(step?magnification+step:1,!step)},'lens-step');
   b.id=id;b.title=title;b.setAttribute('aria-label',title);controls.append(b)
  }
  $('animateScene').before(controls);
  $('island').addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey)return;
   if(e.key==='Home')setLens(1,true);
   if(['+','=','-','−'].includes(e.key)){e.preventDefault();loadStage();setLens(magnification+(['+','='].includes(e.key) ? .15 : -.15))}
  });
  $('island').addEventListener('dblclick',()=>setLens(1,true));
 }
 function filters(hasQuery,sort){
  const formats=$('formats');
  formats.hidden=kind!=='project'||managing;
  for(const b of formats.children)b.setAttribute('aria-pressed',String(b.dataset.format===api.format));
  $('resetCatalog').hidden=!hasQuery&&kind==='all'&&sort==='relevance'&&api.scope==='home';
  $('shareView').hidden=managing||api.scope==='saved'||$('resetCatalog').hidden;
 }
 async function shareView(){
  const url=new URL(location.pathname,location.origin);
  const page=new URLSearchParams(location.search);
  // Only public catalog fields can be shared, no profile, session or invite data.
  for(const key of ['view','q','type','collection','sort','format']){
   if(page.has(key)&&(key!=='view'||page.get(key)==='assets'))url.searchParams.set(key,page.get(key))
  }
  try{
   await navigator.clipboard.writeText(url.href);
   toast('Ссылка на подборку скопирована')
  }catch{
   const host=dialog('Ссылка на подборку'),field=document.createElement('input');
   field.value=url.href;field.readOnly=true;field.className='share-url';
   field.setAttribute('aria-label','Ссылка на подборку');host.append(field);field.focus();field.select()
  }
 }
 // Browse the visible shelf in place. Never include a moderation queue,
 // unpublished entries or a user's private profile in the sequence.
 const shelfItems=new WeakMap();
 function openCard(node,item){
  shelfItems.set(node,item);
  return ()=>{
   const shelf=node.closest('#cards,#games,#featured');
   if(!shelf||managing){detail(item);return}
   const source=shelf.id==='cards'
    ? filtered.filter(entry=>$('picks').hidden&&$('latest').hidden||entry.kind!=='project')
    : Array.from(shelf.querySelectorAll(':scope > .card'),c=>shelfItems.get(c));
   const group=source
     .filter(entry=>entry&&!entry.removed&&(!entry.state||entry.state==='published'));
   const start=group.indexOf(item);
   if(start<0||group.length<2){detail(item);return}
   const open=(index,focus)=>{
    const current=group[index];
    detail(current);
    const nav=document.createElement('nav');
    nav.id='itemBrowser';nav.setAttribute('aria-label','Просмотр подборки');
    const counter=document.createElement('span');
    counter.textContent=(index+1)+' / '+group.length;
    counter.setAttribute('role','status');
    const step=(delta)=>{
     if(!nav.isConnected||!$('dialog').open||managing)return;
     const next=(index+delta+group.length)%group.length;
     open(next,delta<0?'previousItem':'nextItem')
    };
    const arrow=(delta,label)=>{
     const action=button(label,()=>step(delta),'item-step');
     action.id=delta<0?'previousItem':'nextItem';
     action.title=label+' · '+(delta<0?'←':'→');
     action.setAttribute('aria-keyshortcuts',delta<0?'ArrowLeft':'ArrowRight');
     return action
    };
    nav.append(arrow(-1,'Назад'),counter,arrow(1,'Дальше'));
    $('dialogBody').prepend(nav);
    const preview=$('dialogBody').querySelector('.detail-preview');
    if(preview){
     let start;
     preview.addEventListener('touchstart',event=>{
      start=event.touches.length===1&&!event.target.closest('button,a,canvas,.model-viewport,video,audio')?event.touches[0]:null
     },{passive:true});
     preview.addEventListener('touchcancel',()=>{start=null},{passive:true});
     preview.addEventListener('touchend',event=>{
      if(!start||event.touches.length||!event.changedTouches.length)return;
      const end=event.changedTouches[0], dx=end.clientX-start.clientX, dy=end.clientY-start.clientY;
      start=null;
      if(Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.8)step(dx<0?1:-1)
     },{passive:true})
    }
    if(focus)$(focus).focus({preventScroll:true});
   };
   open(start)
  }
 }
 function init(){
  $('dialog').addEventListener('keydown',e=>{
   if(!$('itemBrowser')||e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.shiftKey||e.metaKey)return;
   if(e.target.closest('input,textarea,select,video,audio,canvas,[contenteditable=true],.model-viewport,[role=slider]'))return;
   if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();e.stopPropagation();
    if(!e.repeat)$(e.key==='ArrowRight'?'nextItem':'previousItem').click()
   }
  });

  addLens();
  for(const b of $('formats').children)b.onclick=()=>{
   api.format=b.dataset.format;catalogChanged();b.focus({preventScroll:true})
  };
  $('resetCatalog').onclick=()=>{
   resetCatalog();$('catalog').scrollIntoView({behavior:'instant'});$('catalog').focus({preventScroll:true})
  };
  $('shareView').onclick=shareView;
  $('search').addEventListener('keydown',e=>{
   if(e.isComposing||e.altKey||e.ctrlKey||e.metaKey||!['Enter','ArrowDown'].includes(e.key)||!e.target.value.trim())return;
   const first=$('cards').querySelector('.preview');
   if(!first)return;
   e.preventDefault();
   if(e.key==='Enter')first.click();else first.focus()
  });
  $('toTop').onclick=()=>{
   window.scrollTo({top:0,behavior:motion.matches?'instant':'smooth'});
   document.querySelector('.brand').focus({preventScroll:true})
  };
  const topButton=()=>{$('toTop').hidden=scrollY<Math.max(500,innerHeight*.8)};
  window.addEventListener('scroll',topButton,{passive:true});topButton();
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
  // The tour is opt-in. Keep the scene still for readers and while interacting.
  const tour=document.createElement('button');
  tour.id='sceneTour';tour.type='button';tour.title='Кинотур · смена сцены каждые 12 секунд';
  tour.setAttribute('aria-label','Кинотур');tour.setAttribute('aria-pressed','false');
  tour.innerHTML='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="5" width="20" height="14" rx="3"/><path d="M10 9v6l5-3z" fill="currentColor"/></svg>';
  $('animateScene').after(tour);
  let timer=0,deadline=0;
  function stopTour(){
   clearInterval(timer);timer=0;tour.setAttribute('aria-pressed','false');tour.style.background='';tour.title='Кинотур · смена сцены каждые 12 секунд'
  }
  tour.onclick=()=>{
   if(timer)return stopTour();
   if(paused)$('animateScene').click();
   deadline=performance.now()+12000;tour.setAttribute('aria-pressed','true');tour.title='Остановить кинотур';
   timer=setInterval(()=>{
    const now=performance.now();
    if(paused||failed)return stopTour();
    if(document.hidden||!scene?.seen||scene.input||$('dialog').open||$('heroActions').matches(':focus-within,:hover')||$('welcome').hidden){deadline=now+12000;return}
    if(now>=deadline){select(slides[(slides.indexOf(current)+1)%slides.length]);deadline=now+12000}
    const angle=360*(1-(deadline-now)/12000);
    tour.style.background='conic-gradient(#8570eb88 '+angle+'deg, #85859b26 0)'
   },150)
  };
  $('welcome').addEventListener('pointerdown',e=>{if(timer&&!tour.contains(e.target))stopTour()});
  motion.addEventListener('change',e=>{if(e.matches){stopTour();paused=true;motionButton();scene?.select(current,true)}});
  const reveal=new IntersectionObserver(entries=>{
   for(const entry of entries)if(entry.isIntersecting){
    const card=entry.target;reveal.unobserve(card);
    if(!motion.matches&&!paused&&card.animate)card.animate([{opacity:.2,translate:'0 12px'},{opacity:1,translate:'0 0'}],{duration:340,easing:'cubic-bezier(.2,.75,.3,1)'})
   }
  },{threshold:.05});
  for(const group of [$('featured'),$('games'),$('cards')]){
   const watch=el=>{if(el.matches?.('.card'))reveal.observe(el)};
   [...group.children].forEach(watch);
   new MutationObserver(rows=>rows.forEach(r=>{
    r.removedNodes.forEach(el=>{if(el.nodeType===1)reveal.unobserve(el)});r.addedNodes.forEach(watch)
   })).observe(group,{childList:true})
  }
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
    if(paused||!fine.matches||motion.matches||group.dataset.layout==='list')return;
    const card=e.target.closest('.card');
    if(card!==last)clear();if(!card)return;
    const r=card.getBoundingClientRect();last=card;
    card.style.setProperty('--tilt-x',((.5-(e.clientY-r.top)/r.height)*3).toFixed(1)+'deg');
    card.style.setProperty('--tilt-y',(((e.clientX-r.left)/r.width-.5)*4).toFixed(1)+'deg')
   },{passive:true});group.addEventListener('pointerleave',clear)
  }
 }
 const api={init,openCard,show,sync,userChanged,go,book,filters,format:'all',scope:'home',visible:i=>api.scope==='saved'?bookmarks.has(i.id):api.scope!=='assets'||i.kind!=='project'};
 return api
})();

