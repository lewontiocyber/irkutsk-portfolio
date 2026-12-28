'use strict';
(function(){
 if(typeof playingFile!=='undefined'&&playingFile)return;
 const thumbs=new Map(),states=new Map(),queue=[];
 let pumping=false,community=[],communityTried=false,mounted=false;
 let query='',category='Все',selectedId='',previewState=null,previewYaw=28,previewPitch=-10;
 let dragOrbit=null,spin=0,spinFrame=0,observer=null;
 const reduceMotion=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 const root=()=>document.getElementById('modelBrowser');
 const catalog=()=>{
  const local=window.OrbizModelCatalog?.local?.()||[];
  const known=new Set([...local,...community].flatMap(e=>[e.id,e.libraryId].filter(Boolean)));
  const project=(p?.customAssets||[]).filter(a=>a.glb&&!known.has(a.libraryId)).map(a=>({
   id:'project-'+a.id,assetId:a.id,title:a.name,category:'Проект',kind:'project',source:'Этот проект',glb:a.glb,src:a.src
  }));
  return [...local,...project,...community];
 };
 function matches(entry){
  if(category!=='Все'&&entry.category!==category)return false;
  const words=query.trim().toLocaleLowerCase('ru').replaceAll('ё','е').split(/\s+/).filter(Boolean);
  if(!words.length)return true;
  const hay=(entry.title+' '+entry.category+' '+entry.source+' '+entry.id+' '+(entry.tags||'')+' '+(entry.kit||'')).toLocaleLowerCase('ru').replaceAll('ё','е');
  return words.every(w=>hay.includes(w));
 }
 function visible(){return catalog().filter(matches)}
 function find(id){return catalog().find(e=>e.id===id)}
 async function bytesFor(entry){
  if(entry.kind==='project'){
   const raw=Uint8Array.from(atob(entry.glb),c=>c.charCodeAt(0));
   return raw.buffer;
  }
  const res=await fetch(typeof entry.url==='function'?entry.url():entry.url,{credentials:'omit'});
  if(!res.ok)throw Error('Модель недоступна');
  return res.arrayBuffer();
 }
 async function stateFor(entry){
  if(states.has(entry.id))return states.get(entry.id);
  const state=await OrbizModelStage.load(await bytesFor(entry));
  states.set(entry.id,state);
  return state;
 }
 function meshInfo(state){
  let meshes=0,verts=0;
  const min=[Infinity,Infinity,Infinity],max=[-Infinity,-Infinity,-Infinity];
  state.pivot.traverse(obj=>{
   const pos=obj.geometry?.attributes?.position;
   if(!obj.isMesh||!pos)return;
   meshes++;verts+=pos.count;
   obj.geometry.computeBoundingBox?.();
   const box=obj.geometry.boundingBox;if(!box)return;
   min[0]=Math.min(min[0],box.min.x);min[1]=Math.min(min[1],box.min.y);min[2]=Math.min(min[2],box.min.z);
   max[0]=Math.max(max[0],box.max.x);max[1]=Math.max(max[1],box.max.y);max[2]=Math.max(max[2],box.max.z);
  });
  const size=min[0]===Infinity?[0,0,0]:[max[0]-min[0],max[1]-min[1],max[2]-min[2]];
  return {meshes,verts,size};
 }
 function paintShape(entry,canvas){
  const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
  g.clearRect(0,0,w,h);
  g.fillStyle=getComputedStyle(document.documentElement).getPropertyValue('--thumb').trim()||'#18262c';
  g.fillRect(0,0,w,h);
  g.save();g.translate(w/2,h/2+6);
  const ink=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim()||'#86e7cf';
  g.fillStyle=ink;g.strokeStyle=ink;g.lineWidth=2;
  if(entry.kind==='pilot'){
   g.beginPath();g.ellipse(0,-16,10,10,0,0,Math.PI*2);g.fill();
   g.fillRect(-9,-6,18,28);g.fillRect(-16,0,7,20);g.fillRect(9,0,7,20);
  }else if(entry.shape==='sphere'){g.beginPath();g.arc(0,0,26,0,Math.PI*2);g.fill()}
  else if(entry.shape==='cylinder'||entry.shape==='capsule'){g.beginPath();g.roundRect(-16,-28,32,56,entry.shape==='capsule'?16:4);g.fill()}
  else if(entry.shape==='plane'||entry.shape==='terrain'){g.beginPath();g.moveTo(-34,10);g.lineTo(0,-8);g.lineTo(34,10);g.lineTo(0,28);g.closePath();g.fill()}
  else{g.fillRect(-22,-22,44,44)}
  g.restore();
  return canvas;
 }
 function kitThumb(entry){
  if(typeof kitPreview==='function'&&sceneKits?.[entry.kit])return kitPreview(sceneKits[entry.kit]);
  const c=document.createElement('canvas');c.width=160;c.height=96;return paintShape({kind:'shape',shape:'box'},c);
 }
 async function renderThumb(entry){
  if(thumbs.has(entry.id))return thumbs.get(entry.id);
  let url='';
  if(entry.kind==='kit')url=kitThumb(entry).toDataURL('image/webp',.86);
  else if(entry.kind==='shape'||entry.kind==='pilot'){
   const c=document.createElement('canvas');c.width=160;c.height=96;url=paintShape(entry,c).toDataURL('image/webp',.86);
  }else if(entry.src&&entry.kind==='project')url=entry.src;
  else{
   const state=await stateFor(entry);
   url=OrbizModelStage.view(state).toDataURL('image/webp',.84);
  }
  thumbs.set(entry.id,url);
  return url;
 }
 function enqueue(entry,img){
  if(thumbs.has(entry.id)){
   img.src=thumbs.get(entry.id);img.hidden=false;img.previousElementSibling?.remove();return
  }
  queue.push({entry,img});
  pump();
 }
 async function pump(){
  if(pumping)return;pumping=true;
  while(queue.length){
   const job=queue.shift();
   try{
    const url=await renderThumb(job.entry);
    if(job.img.isConnected){job.img.src=url;job.img.hidden=false;job.img.previousElementSibling?.remove()}
   }catch{
    if(job.img.isConnected){job.img.previousElementSibling?.remove();job.img.replaceWith(document.createTextNode('Нет превью'))}
   }
  }
  pumping=false;
 }
 function stopSpin(){if(spinFrame)cancelAnimationFrame(spinFrame);spinFrame=0}
 function drawPreview(){
  const canvas=root()?.querySelector('.mb-preview canvas');
  if(!canvas||!previewState)return;
  const src=OrbizModelStage.view(previewState,previewYaw,previewPitch,0);
  const ctx=canvas.getContext('2d');
  canvas.width=canvas.clientWidth*Math.min(devicePixelRatio||1,2);
  canvas.height=canvas.clientHeight*Math.min(devicePixelRatio||1,2);
  ctx.clearRect(0,0,canvas.width,canvas.height);
  ctx.drawImage(src,0,0,canvas.width,canvas.height);
 }
 function startSpin(){
  stopSpin();
  if(reduceMotion()||!previewState)return;
  const tick=()=>{
   if(!root()||dragOrbit){spinFrame=requestAnimationFrame(tick);return}
   previewYaw=(previewYaw+.35)%360;drawPreview();spinFrame=requestAnimationFrame(tick);
  };
  spinFrame=requestAnimationFrame(tick);
 }
 async function showInspect(entry){
  selectedId=entry?.id||'';
  const box=root();if(!box)return;
  for(const card of box.querySelectorAll('.mb-card'))card.setAttribute('aria-pressed',String(card.dataset.id===selectedId));
  const title=box.querySelector('.mb-inspect h3');
  const tags=box.querySelector('.mb-tags');
  const meta=box.querySelector('.mb-meta');
  const add=box.querySelector('.mb-add');
  const hint=box.querySelector('.mb-hint');
  const swap=box.querySelector('.mb-swap');
  swap.hidden=!entry||['pilot','kit'].includes(entry.kind);
  previewState=null;stopSpin();
  if(!entry){
   title.textContent='Выберите модель';
   tags.replaceChildren();meta.replaceChildren();
   add.disabled=true;hint.textContent='Карточка слева открывает превью. Перетащите модель на сцену или нажмите «Добавить на сцену».';
   const canvas=box.querySelector('.mb-preview canvas');canvas.getContext('2d').clearRect(0,0,canvas.width,canvas.height);
   return;
  }
  title.textContent=entry.title;
  tags.replaceChildren();
  for(const text of [entry.category,entry.source]){const t=document.createElement('span');t.className='mb-tag';t.textContent=text;tags.append(t)}
  meta.replaceChildren();
  add.disabled=false;
  hint.textContent='Потяните превью, чтобы повернуть модель.';
  const row=(k,v)=>{const d=document.createElement('div'),dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dd.textContent=v;d.append(dt,dd);meta.append(d)};
  row('Тип',entry.kind==='glb'||entry.kind==='library'||entry.kind==='project'?'GLB':entry.kind==='kit'?'Конструкция':entry.kind==='pilot'?'Пилот':'Форма');
  if(entry.kind==='kit'){
   const preview=box.querySelector('.mb-preview');
   preview.querySelector('canvas').hidden=true;
   preview.querySelector('.mb-kit')?.remove();
   const kit=kitThumb(entry);kit.className='mb-kit';preview.append(kit);
   row('Детали',String(sceneKits[entry.kit].length));
   return;
  }
  box.querySelector('.mb-preview canvas').hidden=false;
  box.querySelector('.mb-kit')?.remove();
  if(entry.kind==='shape'||entry.kind==='pilot'){
   const canvas=box.querySelector('.mb-preview canvas');
   const tmp=document.createElement('canvas');tmp.width=256;tmp.height=256;paintShape(entry,tmp);
   canvas.width=256;canvas.height=256;canvas.getContext('2d').drawImage(tmp,0,0);
   row('Источник',entry.source);
   return;
  }
  hint.textContent='Загружаю превью…';
  try{
   previewState=await stateFor(entry);
   if(selectedId!==entry.id)return;
   const info=meshInfo(previewState);
   row('Сетки',String(info.meshes));
   row('Вершины',info.verts.toLocaleString('ru'));
   row('Размер',info.size.map(n=>n.toFixed(2)).join(' × ')+' м');
   previewYaw=28;previewPitch=-10;drawPreview();startSpin();
   hint.textContent='Потяните превью, чтобы повернуть модель.';
  }catch(err){
   hint.textContent=err.message||'Не удалось открыть модель';
  }
 }
 function card(entry){
  const btn=document.createElement('button');
  btn.type='button';btn.className='mb-card';btn.dataset.id=entry.id;btn.dataset.category=entry.category;
  btn.setAttribute('aria-pressed',String(entry.id===selectedId));
  btn.title=entry.title+' · '+entry.category;
  btn.draggable=true;
  const thumb=document.createElement('div');thumb.className='mb-thumb';
  const wait=document.createElement('span');wait.className='mb-wait';wait.setAttribute('aria-hidden','true');
  const img=document.createElement('img');img.alt='';img.hidden=true;
  thumb.append(wait,img);
  const name=document.createElement('span');name.className='mb-name';name.textContent=entry.title;
  btn.append(thumb,name);
  btn.onclick=()=>showInspect(entry);
  btn.ondblclick=()=>place(entry.id);
  btn.ondragstart=e=>{
   e.dataTransfer.setData('application/x-orbiz-catalog',entry.id);
   e.dataTransfer.setData('text/plain',entry.title);
   e.dataTransfer.effectAllowed='copy';
  };
  if(thumbs.has(entry.id)||!['glb','library','project'].includes(entry.kind))enqueue(entry,img);
  else if(observer)observer.observe(btn);
  else enqueue(entry,img);
  btn._thumb=img;btn._entry=entry;
  return btn;
 }
 function paintGrid(){
  const box=root();if(!box)return;
  const grid=box.querySelector('.mb-grid');
  const items=visible();
  box.querySelector('.mb-count').textContent=String(items.length);
  box.querySelector('.mb-count').title='Показано '+items.length+' из '+catalog().length;
  grid.replaceChildren();
  if(!items.length){
   grid.append(emptyState());
   return;
  }
  for(const entry of items)grid.append(card(entry));
  if(selectedId&&items.some(e=>e.id===selectedId))showInspect(find(selectedId));
 }
 function emptyState(){
  const wrap=document.createElement('div');
  wrap.className='mb-empty';
  const title=document.createElement('strong');
  const text=document.createElement('p');
  const action=document.createElement('button');
  action.type='button';
  action.className='mb-empty-action';
  if(query.trim()){
   title.textContent='Ничего не найдено';
   text.textContent='Нет моделей по запросу «'+query.trim()+'». Очистите поиск или выберите другую категорию.';
   action.textContent='Очистить поиск';
   action.onclick=()=>{query='';const input=root()?.querySelector('#modelBrowserSearch');if(input)input.value='';paintGrid()};
  }else if(category==='Проект'){
   title.textContent='В проекте пока нет своих моделей';
   text.textContent='Импортируйте файл .glb в проект — он появится в этой вкладке, и его можно будет ставить на сцену.';
   action.textContent='Импортировать GLB';
   action.onclick=()=>$('modelFiles')?.click()||$('importModel')?.click();
  }else if(category==='Библиотека'){
   title.textContent='В библиотеке пока нет моделей сообщества';
   text.textContent='Откройте каталог Orbiz, чтобы выбрать готовую модель, или загрузите свой GLB в библиотеку ассетов.';
   action.textContent='Открыть каталог';
   action.onclick=()=>window.open(new URL('../',location.href).href,'_blank','noopener');
  }else{
   title.textContent=catalog().length?'В этой категории пусто':'Каталог моделей пока пуст';
   text.textContent=catalog().length?'Смените категорию или очистите поиск.':'Проверьте подключение и обновите страницу.';
   action.textContent='Показать все модели';
   action.onclick=()=>{category='Все';query='';const input=root()?.querySelector('#modelBrowserSearch');if(input)input.value='';paintPills();paintGrid()};
  }
  wrap.append(title,text,action);
  return wrap;
 }
 function paintPills(){
  const bar=root()?.querySelector('.mb-pills');if(!bar)return;
  bar.replaceChildren();
  for(const name of OrbizModelCatalog.categories){
   const b=document.createElement('button');
   b.type='button';b.className='mb-pill';b.textContent=name;
   b.setAttribute('aria-pressed',String(category===name));
   b.onclick=()=>{category=name;paintPills();paintGrid();if(name==='Библиотека')ensureCommunity()};
   bar.append(b);
  }
 }
 async function ensureCommunity(){
  if(communityTried)return;communityTried=true;
  community=await OrbizModelCatalog.community();
  if(root()){paintGrid();renderTransform(actor())}
 }
 function build(){
  const wrap=document.createElement('div');
  wrap.id='modelBrowser';
  wrap.innerHTML='<div class="mb-main"><div class="mb-toolbar"><label class="mb-search"><input id="modelBrowserSearch" type="search" placeholder="Найти модель…" aria-label="Найти модель"></label><span class="mb-count" id="modelBrowserCount">0</span></div><div class="mb-pills" role="toolbar" aria-label="Категории моделей"></div><div class="mb-grid" id="modelBrowserGrid"></div></div><aside class="mb-inspect" aria-label="Просмотр модели"><h3>Выберите модель</h3><div class="mb-tags"></div><div class="mb-preview"><canvas width="256" height="256"></canvas></div><dl class="mb-meta"></dl><button type="button" class="mb-add" disabled>Добавить на сцену</button><button type="button" class="outline mb-swap" hidden>Заменить у выбранного объекта</button><p class="mb-hint">Карточка слева открывает превью. Перетащите модель на сцену или нажмите «Добавить на сцену».</p></aside>';
  const search=wrap.querySelector('#modelBrowserSearch');
  search.value=query;
  search.oninput=()=>{query=search.value;paintGrid()};
  wrap.querySelector('.mb-swap').onclick=()=>{
   const a=actor();
   if(!a?.world||a.world.locked||a.world.shape==='group'||runtime.active)return toast('Выберите доступный объект сцены');
   replace(selectedId,a);
  };
  wrap.querySelector('.mb-add').onclick=()=>{if(selectedId)place(selectedId)};
  const preview=wrap.querySelector('.mb-preview');
  preview.addEventListener('pointerdown',e=>{
   if(!previewState)return;
   dragOrbit={x:e.clientX,y:e.clientY,yaw:previewYaw,pitch:previewPitch};
   preview.setPointerCapture(e.pointerId);
  });
  preview.addEventListener('pointermove',e=>{
   if(!dragOrbit)return;
   previewYaw=dragOrbit.yaw+(e.clientX-dragOrbit.x)*.6;
   previewPitch=Math.max(-80,Math.min(80,dragOrbit.pitch+(e.clientY-dragOrbit.y)*.4));
   drawPreview();
  });
  const end=()=>{dragOrbit=null};
  preview.addEventListener('pointerup',end);preview.addEventListener('pointercancel',end);
  return wrap;
 }
 function observe(){
  observer?.disconnect();
  observer=new IntersectionObserver(entries=>{
   for(const item of entries){
    if(!item.isIntersecting)continue;
    const btn=item.target;observer.unobserve(btn);
    if(btn._entry&&btn._thumb)enqueue(btn._entry,btn._thumb);
   }
  },{root:root()?.querySelector('.mb-grid'),rootMargin:'80px'});
 }
 function mount(){
  const panel=$('library'),cards=$('libraryCards');
  if(!panel||!cards||!nativeWorld()||libraryTab!=='characters'){unmount();return}
  panel.classList.add('model-browser-open');
  const heading=panel.querySelector('.library-head h2');
  if(heading)heading.textContent='Модели';
  if(!root()){
   cards.replaceChildren(build());
   mounted=true;
  }
  observe();paintPills();paintGrid();
  if(!selectedId)showInspect(null);
 }
 function unmount(){
  stopSpin();observer?.disconnect();
  const panel=$('library');
  panel?.classList.remove('model-browser-open');
  const heading=panel?.querySelector('.library-head h2');
  if(heading&&heading.textContent==='Модели')heading.textContent='Библиотека';
  if(root())root().remove();
  mounted=false;
 }
 async function ensureAsset(entry,check=()=>true){
  if(entry.kind==='project')return p.customAssets.find(a=>a.id===entry.assetId);
  const key=entry.libraryId||entry.id;
  const local=p.customAssets.find(a=>a.glb&&(a.libraryId===key||a.libraryId===entry.id));
  if(local)return local;
  const buf=await bytesFor(entry);
  const blob=new Blob([buf],{type:'model/gltf-binary'});
  const asset=await readModel(blob,entry.title.slice(0,60));
  if(/^[a-z0-9-]{1,60}$/.test(key))asset.libraryId=key;
  if(!check())throw Error('Выбор объекта изменился');
  if(p.customAssets.length>=100)throw Error('В проекте больше нет места для моделей');
  const used=[...p.customAssets,...p.sounds].reduce((sum,item)=>sum+mediaBytes(item),0);
  if(used+mediaBytes(asset)>MAX_MEDIA_BYTES)throw Error('В проекте недостаточно места для этой модели');
  p.customAssets=[...p.customAssets,asset];
  p.assetScope='project';
  return asset;
 }
 function placeSprite(asset,point){
  if(runtime.active)throw Error('Сначала остановите игру');
  if(p.sprites.length>=300)throw Error('На сцене уже 300 объектов');
  const slot=p.sprites.length;
  const s=sprite(asset.id,point?point.x*12:(slot%5-2)*18,6,p.customAssets);
  s.modelDepth=point?point.z*12:Math.floor(slot/5)*18;
  s.world=worldObject({shape:'model'});
  let n=1;const base=asset.name;s.name=base.slice(0,30);
  while(p.sprites.some(o=>o.name===s.name))s.name=(base+' '+(++n)).slice(0,30);
  p.sprites.push(s);selected=s.id;activeStack=null;pickedWorld.clear();pickedWorld.add(s.id);
  return s;
 }
 async function place(id,point){
  const entry=find(id);if(!entry)return false;
  try{
   if(!nativeWorld())throw Error('Откройте 3D-проект, чтобы поставить модель на сцену');
   if(entry.kind==='kit'){placeKit(entry.kit);return true}
   if(entry.kind==='shape'){
    if(p.sprites.length>=300)throw Error('На сцене уже 300 объектов');
    before();
    const obj=primitive(entry.shape,entry.title,point?.x||0,entry.shape==='plane'?0:.5,point?.z||0,entry.shape==='terrain'?[14,2,14]:entry.shape==='plane'?[12,1,12]:[1,1,1],'#729eae');
    p.sprites.push(obj);selected=obj.id;changed();
    toast(entry.title+' на сцене');
    return true;
   }
   if(entry.kind==='pilot'){
    if(runtime.active||p.sprites.length>98)throw Error('Остановите игру и освободите два места');
    before();
    const hero=walkingPilot(entry.mode);hero.modelDepth=point?point.z*12:0;if(point){hero.x=point.x*12}
    if(!p.sprites.some(o=>o.world?.body==='fixed'))p.sprites.push(primitive('box','Пол',0,-.25,0,[30,.5,30],'#587480'));
    p.sprites.push(hero);selected=hero.id;pickedWorld.clear();activeStack=null;changed();
    toast(hero.name+' на сцене');
    return true;
   }
   const asset=await ensureAsset(entry);
   if(!asset)throw Error('Не удалось подготовить модель');
   before();
   const placed=placeSprite(asset,point);
   changed();
   if(typeof worldSelect==='function')worldSelect(placed.id,false);
   toast(placed.name+' на сцене');
   return true;
  }catch(err){toast(err.message||'Не удалось добавить модель',4500);return false}
 }
 async function replace(id,obj){
  const entry=find(id),project=p;
  const valid=()=>p===project&&actor()===obj&&!runtime.active&&!obj.world?.locked;
  if(!entry||!valid())return;
  try{
   const asset=entry.kind==='shape'?null:await ensureAsset(entry,valid);
   if(!valid())return;
   before();
   obj.asset=asset?.id||'mira';
   obj.wardrobe=[obj.asset];
   obj.world=worldObject({...obj.world,shape:asset?'model':entry.shape,replaced:true});
   changed();
  }catch(err){toast(err.message,4500)}
 }
 window.OrbizModelBrowser={replace,mount,unmount,place,catalog,visible,thumbs};
})();
