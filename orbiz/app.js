'use strict';
const $=id=>document.getElementById(id);
const glyphs={
 up:'<path d="M5 11l7-7 7 7M12 4v16"/>',
 link:'<path d="m9.5 14.5 5-5M7 10l-2.5 2.5a5 5 0 0 0 7 7L14 17M10 7l2.5-2.5a5 5 0 0 1 7 7L17 14"/>' ,
 gamepad:'<path d="M7.5 6h9c3 0 4 2.5 4.7 6.5l.65 4.25a2.7 2.7 0 0 1-4.45 2.35L14 16h-4l-3.4 3.1a2.7 2.7 0 0 1-4.45-2.35l.65-4.25C3.5 8.5 4.5 6 7.5 6Z"/><path d="M8 9v5m-2.5-2.5h5m5.1.9h.1m2.1-2.1h.1" stroke-width="2"/>',
 bookmark:'<path d="M6 4a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 18 4v17l-6-4-6 4z"/>',
 expand:'<path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/>',
 collapse:'<path d="M10 4v6H4m16 0h-6V4M4 14h6v6m4 0v-6h6"/>',
 pause:'<path d="M8 5v14m8-14v14" stroke-width="3"/>',
 orbit:'<path d="M5 8c0-3.5 14-3.5 14 0m3 5c0 3-4.5 5-10 5S2 16 2 13c0-1.25 1-2 2-2.6m16 0c1 .6 2 1.35 2 2.6M9 15l3 3-3 3"/>',
 sparkle:'<path d="M12 2c1.4 7 3 8.5 10 10-7 1.5-8.6 3-10 10-1.4-7-3-8.5-10-10 7-1.5 8.6-3 10-10Z" fill="currentColor" stroke="none"/>',
 rows:'<path d="M3 5h2v2H3zm0 6h2v2H3zm0 6h2v2H3zM9 6h12M9 12h12M9 18h12"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 play:'<path d="m8 4 12 8-12 8z"/>',
 logo:'<path d="m13 2 9 5-2 11-9 4-9-5L4 6zm-1 6-4 2-1 4 4 2 5-2 1-4z" fill="currentColor" fill-rule="evenodd" stroke="none"/><path d="m3 17 17-9" stroke="#7954de" stroke-width="1.8"/>',
 library:'<path d="M4 4h4v16H4zm6 0h4v16h-4zm6 1 4-1 3 15-4 1z"/>',
 code:'<path d="m8 6-6 6 6 6m8-12 6 6-6 6m-2-15-4 18"/>',
 chevron:'<path d="m9 6 6 6-6 6"/>', user:'<circle cx="12" cy="8" r="3.6"/><path d="M5 21v-2a7 7 0 0 1 14 0v2"/>',
 grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
 external:'<path d="M13 4h7v7m0-7-10 10m0-8H4v14h14v-6"/>',
 upload:'<path d="M12 16V4m-5 5 5-5 5 5M4 16v4h16v-4"/>',
 download:'<path d="M12 4v12m-5-5 5 5 5-5M4 17v4h16v-4"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/>',
 image:'<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="8" cy="9" r="1"/><path d="m4 18 5-5 4 3 3-5 4 5"/>',
 gem:'<path d="m12 2 8 7-8 13L4 9Zm-8 7h16M9 9l3 13 3-13"/>',
 model:'<path d="m12 2 9 5v10l-9 5-9-5V7zm-9 5 9 5 9-5m-9 5v10"/>',
 close:'<path d="m6 6 12 12M18 6 6 18"/>', shield:'<path d="m12 2 8 4v5c0 5-4 8-8 11-4-3-8-6-8-11V6zm-4 10 3 3 5-6"/>',
 settings:'<path d="M3 6h6m4 0h8M3 12h10m4 0h4M3 18h3m4 0h11M9 4v4m8 2v4m-7 2v4"/>',
 mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>', more:'<path d="M5 12h.01m7 0h.01m7 0h.01" stroke-width="3"/>',
 star:'<path d="m12 2.7 2.9 5.9 6.5 1-4.7 4.5 1.1 6.4-5.8-3.1-5.8 3.1 1.1-6.4L2.6 9.6l6.5-1z"/>'
};
function icon(name){return '<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+glyphs[name]+'</svg>'}
document.querySelectorAll('[data-icon]').forEach(node=>node.insertAdjacentHTML('afterbegin',icon(node.dataset.icon)));

const projectFiles=new Map(),modelThumbnails=new Map(),previewJobs=new WeakMap();
let previewQueue=Promise.resolve();
const previewObserver=new IntersectionObserver(entries=>{
 for(const {target,isIntersecting} of entries)if(isIntersecting){previewObserver.unobserve(target);const job=previewJobs.get(target);previewQueue=previewQueue.then(()=>target.isConnected&&job?.()).catch(()=>{})}
},{rootMargin:'160px'});
function queuePreview(node,run){previewJobs.set(node,run);previewObserver.observe(node)}
function fileFor(item){return item.download||''}
async function fetchFile(item,signal){
 const response=await fetch(fileFor(item),{signal});if(!response.ok)throw Error('Файл «'+item.title+'» недоступен');return response;
}
function projectFile(item){
 if(!projectFiles.has(item.id))projectFiles.set(item.id,fetchFile(item).then(response=>response.json()).then(data=>{if(data.version!==1||!Array.isArray(data.sprites))throw Error('Не удалось открыть проект');return data}).catch(error=>{projectFiles.delete(item.id);throw error}));
 return projectFiles.get(item.id);
}
function setProjectBadge(badge,item){
 if(item.mode==='2d'||item.mode==='3d'){badge.textContent=item.mode.toUpperCase();return}
 queuePreview(badge,async()=>{const project=await projectFile(item);badge.textContent=project.mode==='3d'?'3D':'2D'});
}
async function projectImage(ctx,asset,box){
 if(!asset||!/^data:image\/(png|webp|jpeg);base64,/.test(asset.src))return false;
 const image=new Image();image.src=asset.src;
 try{await image.decode();ctx.drawImage(image,...box(image));return true}catch{return false}
}
function projectPreview(host,item){
 function updatePoster(node){
  for(const old of [...host.children])if(!old.matches('.detail-movie,.reel'))old.remove();
  host.prepend(node)
 }
 const poster=({'example-biscuit':'biscuit.jpg?v=bake3','example-exile':'exile.svg','example-neon-run':'neon-run.jpg','example-sun-vault':'sun-vault.jpg','example-signal':'signal-cover.jpg','example-below':'Below.jpg?v=pump-2'})[item.id];
 if(poster){
  host.classList.add('preview','background','project-3d-cover');
  const cover=new Image();cover.alt='';cover.alt=item.title;cover.loading='lazy';cover.src='./engine/'+poster;host.replaceChildren(cover);return
 }
 host.classList.add('preview','background');host.innerHTML=icon('code');
 queuePreview(host,async()=>{
  const project=await projectFile(item),canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
  canvas.width=960;canvas.height=540;ctx.scale(2,2);canvas.setAttribute('aria-hidden','true');
  const get=id=>project.customAssets?.find(a=>a.id===id);
  if(project.cover&&/^data:image\/(jpeg|webp|png);base64,/.test(project.cover)){
   const image=new Image();image.alt='';image.src=project.cover;
   try{await image.decode();updatePoster(image);host.classList.add('project-3d-cover');return}catch{}
  }
  if(project.space&&project.mode==='3d'){
   const {renderProjectCover}=await import('./model-render.js'),src=await renderProjectCover(project);
   if(host.isConnected){const image=new Image();image.src=src;image.alt='';updatePoster(image);host.classList.add('project-3d-cover')}
   return;
  }else{
   const bg=project.background;ctx.fillStyle='#18212c';ctx.fillRect(0,0,480,270);
   if(bg!=='none'&&!(await projectImage(ctx,get(bg),()=>[0,0,480,270])))art.drawBackground(ctx,bg,480,270);
   for(const actor of project.sprites.filter(a=>a.visible!==false).slice(0,40)){
    const x=240+(Number(actor.x)||0),y=135-(Number(actor.y)||0),size=Math.min(190,76*(actor.size||100)/100);
    if(!(await projectImage(ctx,get(actor.asset),im=>{const width=size*im.naturalWidth/im.naturalHeight;return [x-width/2,y-size,width,size]})))art.drawSprite(ctx,actor.asset,x,y,size,actor.pose,0,1);
   }
  }
  if(host.isConnected)updatePoster(canvas);
 });
}
async function modelThumbnail(host,item){
 if(!modelThumbnails.has(item.id))modelThumbnails.set(item.id,(async()=>{
  const [module,file]=await Promise.all([import('./model-render.js'),fetchFile(item)]);return module.renderModel(await file.arrayBuffer(),{software:true});
 })().catch(error=>{modelThumbnails.delete(item.id);throw error}));
 const src=await modelThumbnails.get(item.id);if(!host.isConnected||host.querySelector('canvas'))return;
 const image=new Image();image.src=src;image.alt='';host.replaceChildren(image);
}
function addModelViewer(preview,item){
 const controls=actionRow(),start=button('Покрутить модель',async()=>{
  const controller=new AbortController();detailMedia=controller;start.disabled=true;
  const live=document.createElement('div');live.className='model-viewport';
  try{
   const [module,file]=await Promise.all([import('./model-render.js'),fetchFile(item,controller.signal)]);
   const view=await module.interactiveModel(await file.arrayBuffer(),live,controller.signal);
   if(!view||controller.signal.aborted)return;
   preview.after(live);preview.hidden=true;
   controls.replaceChildren(button('Приблизить',()=>view.zoom(1.25)),button('Отдалить',()=>view.zoom(.8)),button('Сбросить вид',view.reset));
  }catch{if(!controller.signal.aborted){live.remove();start.disabled=false;toast('Интерактивный просмотр недоступен. Можно скачать GLB.');}}
 },'button outline','model');
 controls.append(start);preview.after(controls);
}

const types={all:['Все','grid'],project:['Проекты','code'],sprite:['Спрайты','user'],background:['Фоны','image'],prop:['Предметы','gem'],model:['3D-модели','model']};
const names={sprite:'Спрайт',background:'Фон',prop:'Предмет',model:'GLB',project:'Проект'};
const stateLabel={pending:'На проверке',published:'Опубликован',rejected:'Отклонён',removed:'Удалён из каталога',restored:'Восстановлен'};
const swatches=['#e6dcfc','#dceee2','#f6e2d7','#dce8f8','#f3e0ee'];
const esc=value=>String(value??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const art=window.PixelArt;
const seed=[...art.characters.map((v,i)=>({...v,kind:'sprite',i})),
 ...art.backgrounds.map((v,i)=>({...v,kind:'background',i})),
 ...art.props.map((v,i)=>({...v,kind:'prop',i}))].map((v,i)=>({
 ...v,id:'orbiz-'+v.id,artId:v.id,title:v.name,author:'Orbiz',license:'Коллекция Orbiz',downloads:0,created:-i,
 description:v.kind==='background'?'Пиксельный фон для сцены Orbiz Engine.':v.kind==='sprite'?'Пиксельный персонаж. Файл содержит спрайт в позе ожидания.':'Пиксельный предмет для сцены Orbiz Engine.',
 mime:'image/png'
}));
const modelSets=['Космос','Природа','Предметы','Постройки','Персонажи'];
const modelTints=['#e0e8fb','#e0efe5','#f5e5d7','#eee4fa'];
for(const [i,model] of window.OrbizModels.entries()){
 seed.push({...model,kind:'model',author:'Orbiz',license:'Коллекция Orbiz',downloads:0,created:-30-i,
   download:'./models/'+model.id.slice(6)+'.glb?v=facet2',mime:'model/gltf-binary',description:'Низкополигональная модель из подборки «'+model.collection+'».'});
}
const gameNotes={
 'example-below':'Три смены на гидроузле. Переживи прорыв плотины, запусти восемь производств и вывези воду из разрушенного города. N — цеха и гараж, P — сохранения.',
 'example-exile':'Исследуй мир у старой цитадели, строй убежище и переживи ночь. F6 сохранит одиночный мир. Продолжить можно из списка миров.',
 'example-biscuit':'Собери пекарню, лови бонусы и выполняй заказы. Вкладка «Наука» открывает пять исследований. Прогресс сохраняется в браузере.',
 'example-district':'Пролети 14 колец над крышами квартала. В свободном полёте F6 сохраняет точку, F7 возвращает к ней.',
 'example-signal':'Верни связь горному городу после бури. F6 сохранит позицию и пройденные кольца, F7 вернёт к сохранению.'
};
for(const [i,entry] of window.OrbizExamples.entries()){
 seed.push({...entry,description:gameNotes[entry.id]||entry.description,license:'Пример Orbiz',downloads:0,stars:0,created:({'example-biscuit':1797852010,'example-exile':1797752010,'example-neon-run':1797552010,'example-sun-vault':1797552000,'example-below':1797177861,'example-hornli':1797155429,'example-matterhorn':1797087174,'example-park':1797069600,'example-signal':1797051372,'example-district':1797051371})[entry.id]??10-i});
}
seed.push(...window.OrbizPeople);
let managing=false;
let user=null,items=seed,kind='all',modelSet='all',shown=12,timer,nextAfterAuth=null,serverReady=true,catalogLoading=true,filtered=[];
const catalogSelection=new Set();
const pageSize=12;
const normalizeCatalog=text=>String(text??'').normalize('NFKC').toLocaleLowerCase('ru').replaceAll('ё','е').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
const searchIndex=new WeakMap();
function searchRank(item,words,phrase){
 if(!words.length)return 0;
 let parts=searchIndex.get(item);
 if(!parts){
  parts=[item.title,item.author,item.id==='example-biscuit'?'cookie clicker кликер печенье пекарня':item.id==='example-district'?'дрон квартира симулятор разрушения монеты':item.collection,item.kind==='model'?'3D GLB модель модели':names[item.kind],item.kind==='project'?'orbiz игра '+(item.mode||''):'',item.description||''].map(normalizeCatalog);
  searchIndex.set(item,parts);
 }
 const [title]=parts;
 let score=title===phrase?24:title.startsWith(phrase)?12:title.includes(phrase)?8:0;
 for(const word of words){
  const field=parts.findIndex(text=>text.startsWith(word)||text.includes(' '+word));
  if(field<0)return -1;
  score+=[6,4,3,2,1][field]||1;
 }
 return score;
}
function readCatalogLocation(){
 const params=new URLSearchParams(location.search);
 libraryUI.scope=['assets','saved'].includes(params.get('view'))&&!['#models','#projects'].includes(location.hash)?params.get('view'):'home';
 const hashType={'#models':'model','#projects':'project'}[location.hash];
 kind=hashType||(Object.hasOwn(types,params.get('type'))?params.get('type'):'all');
 libraryUI.format=kind==='project'&&['2d','3d'].includes(params.get('format'))?params.get('format'):'all';
 const set=params.get('collection');
 modelSet=kind==='model'&&[...modelSets,'community'].includes(set)?set:'all';
 $('search').value=(params.get('q')||'').slice(0,160);
 const sort=params.get('sort');
 $('sort').value=[...$('sort').options].some(o=>o.value===sort)?sort:'relevance';
 shown=pageSize;
}
function saveCatalogLocation(){
 const url=new URL(location.href);
 if(['#models','#projects'].includes(url.hash))url.hash='catalog';
 for(const [key,value] of [['format',kind==='project'&&libraryUI.format!=='all'?libraryUI.format:''],['view',libraryUI.scope==='home'?'':libraryUI.scope],['q',$('search').value.trim()],['type',kind==='all'?'':kind],['collection',modelSet==='all'?'':modelSet],['sort',$('sort').value==='relevance'?'':$('sort').value]]){
  if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);
 }
 history.replaceState(history.state,'',url);
}
function catalogChanged(){shown=pageSize;saveCatalogLocation();renderCatalog()}
function resetCatalog(){
 libraryUI.scope='home';libraryUI.format='all';
 kind=modelSet='all';$('search').value='';$('sort').value='relevance';catalogChanged();$('search').focus();
}
let starred=new Set(),cancelAuth=null,detailMedia=null,returnFromRules=null;
const plural=new Intl.PluralRules('ru');
function units(n){return n+' '+({one:'ассет',few:'ассета',many:'ассетов',other:'ассета'}[plural.select(n)])}
function button(label,fn,style='button outline',symbol){
 const el=document.createElement('button');el.type='button';el.className=style;el.textContent=label;
 if(symbol)el.insertAdjacentHTML('afterbegin',icon(symbol));el.onclick=fn;return el
}

// ── Supabase вместо Node-сервера ─────────────────────────────────────────────
// Адрес проекта и публичный anon-ключ задаются в config.js.
const orbizConfig=window.ORBIZ_CONFIG||{};
const supabaseUrl=String(orbizConfig.supabaseUrl||'').replace(/\/+$/,'');
const supabaseKey=String(orbizConfig.supabaseAnonKey||'');
const functionsUrl=String(orbizConfig.functionsUrl||(supabaseUrl?supabaseUrl+'/functions/v1/orbiz-library':''));
const storageBase=supabaseUrl+'/storage/v1/object/public/'+(orbizConfig.bucket||'orbiz-library')+'/';
const sessionKey='orbiz.session';
function sessionToken(){try{return localStorage.getItem(sessionKey)||''}catch{return ''}}
function saveToken(token){try{if(token)localStorage.setItem(sessionKey,token);else localStorage.removeItem(sessionKey)}catch{}}
const supabaseReady=()=>Boolean(supabaseUrl&&supabaseKey);
async function rpc(name,args={}){
 if(!supabaseReady())throw Error('Библиотека ещё не подключена к базе.');
 let res;
 try{res=await fetch(supabaseUrl+'/rest/v1/rpc/'+name,{method:'POST',headers:{apikey:supabaseKey,authorization:'Bearer '+supabaseKey,'content-type':'application/json'},body:JSON.stringify(args)})}
 catch{throw Error('Сервер пока недоступен.')}
 let data;try{data=await res.json()}catch{throw Error('Сервер пока недоступен.')}
 if(!res.ok&&data?.code==='PGRST202'&&name==='library_action')throw Error('Обновление library_action ещё не установлено. Нужен скрипт 002_catalog.sql в Supabase.');
 if(res.status===401&&data?.code==='PT401'&&args.p_token&&args.p_token===sessionToken()){
  saveToken('');user=null;renderAccount();$('dialog').close();toast('Сеанс завершён. Войдите снова.')
 }
 if(!res.ok)throw Error(data?.message||'Запрос не выполнен.');
 if(data&&typeof data==='object'&&data.error&&!data.token){if(data.status===401&&name!=='login')saveToken('');throw Error(data.error)}
 return data
}
async function edge(action,payload){
 if(!functionsUrl)throw Error('Библиотека ещё не подключена к базе.');
 let res;
 try{res=await fetch(functionsUrl,{method:'POST',headers:{apikey:supabaseKey,authorization:'Bearer '+supabaseKey,'content-type':'application/json'},body:JSON.stringify({action,token:sessionToken(),...payload})})}
 catch{throw Error('Сервер пока недоступен.')}
 let data;try{data=await res.json()}catch{throw Error('Сервер пока недоступен.')}
 if(!res.ok)throw Error(data?.error||'Запрос не выполнен.');
 return data
}
function uploadKind(ext){return ['glb','gltf'].includes(ext)?'model':ext==='orbiz'?'project':'sprite'}
function fromAsset(a){
 const ext=String(a.ext||'').toLowerCase();
 const info=/^\[(CC0|CC BY 4\.0|CC BY-SA 4\.0)(?: (background|prop))?\]\n/.exec(a.description||'');
 return {id:a.id,title:a.title,description:info?a.description.slice(info[0].length):a.description||'',kind:a.kind==='sprite'?(info?.[2]||'sprite'):uploadKind(ext),author:a.author||'',
  mime:a.mime||'application/octet-stream',size:a.size,uploaded:true,ext,license:info?.[1]||'Загружено пользователем',
  downloadOnly:ext==='gltf'||(ext!=='orbiz'&&a.size>15000000),download:storageBase+a.path,created:Math.floor(new Date(a.created_at||Date.now()).getTime()/1000),downloads:0,stars:0}
}
async function uploadedAssets(){
 if(!supabaseReady())return [];
 const out=[];
 for(let offset=0;offset<5000;offset+=500){const page=await rpc('list_assets',{p_offset:offset,p_limit:500});out.push(...(page.items||[]).map(fromAsset));if((page.items||[]).length<500)break}
 return out
}
const uploadMimes={png:'image/png',gif:'image/gif',webp:'image/webp',jpg:'image/jpeg',jpeg:'image/jpeg',glb:'model/gltf-binary',gltf:'model/gltf+json',orbiz:'application/json'};
async function uploadAsset(form){
 if(!user)throw Error('Войдите в аккаунт.');
 const file=form.get('file');
 if(!(file instanceof File)||!file.size)throw Error('Выберите файл.');
 const ext=(file.name.split('.').pop()||'').toLowerCase();
 if(uploadKind(ext)!==({prop:'sprite',background:'sprite'}[form.get('kind')]||form.get('kind')))throw Error('Тип файла не соответствует категории.');
 if(!Object.hasOwn(uploadMimes,ext))throw Error('Можно загружать PNG, GIF, WebP, JPEG, GLB, GLTF и ORBIZ.');
 if(file.size>52428800)throw Error('Файл должен быть не больше 50 МБ.');
 await checkUploadBudget(file);
 const prep=await edge('prepare',{title:String(form.get('title')||'').trim(),description:'['+form.get('license')+(['background','prop'].includes(form.get('kind'))?' '+form.get('kind'):'')+']\n'+String(form.get('description')||'').trim(),filename:file.name,mime:uploadMimes[ext],size:file.size});
 let put;
 try{put=await fetch(prep.upload_url,{method:'PUT',headers:{'content-type':uploadMimes[ext],'x-upsert':'false'},body:file})}
 catch{throw Error('Не удалось загрузить файл в хранилище.')}
 if(!put.ok)throw Error('Не удалось загрузить файл в хранилище.');
 await edge('finish',{id:prep.id});
 return prep
}
async function request(path,body) {
 const [route,query='']=path.split('?');
 const params=new URLSearchParams(query);
 const token=sessionToken();
 const act=(action,data={})=>rpc('library_action',{p_token:token,p_action:action,p_data:data});
 if(route==='catalog'){
  const [assets,meta]=await Promise.all([uploadedAssets(),act('catalog').catch(e=>{
    if(!e.message.includes('library_action'))throw e;
    return {legacy:true}
  })]);
  return {...meta,items:assets.map(a=>({...a,stars:meta.counts?.[a.id]||0}))}
 }
 if(route==='me'){if(!token)return {user:null};const res=await rpc('me',{p_token:token});if(!res.user)saveToken('');return res}
 if(route==='login'||route==='register'){
  const res=route==='login'?await rpc('login',{p_nick:body.nick,p_password:body.password}):await rpc('register_with_invite',{p_nick:body.nick,p_password:body.password,p_code:body.code?.trim()||''});
  if(res.token)saveToken(res.token);
  return res
 }
 if(route==='logout'){try{if(token)await rpc('logout',{p_token:token})}finally{saveToken('')}return {ok:true}}
 if(route==='invite')return rpc('admin_create_invite',{p_token:token,p_role:body?.role||'author'});
 if(route==='admin-members')return rpc('admin_list_users',{p_token:token,p_q:params.get('q')||'',p_role:params.get('role')||'',p_offset:Number(params.get('offset'))||0});

 if(route==='mine'){
  const [res,queue]=await Promise.all([rpc('my_assets',{p_token:token}),rpc('orbiz_review',{p_token:token,p_action:'mine'}).catch(()=>[])]);
  return {items:(res.items||[]).map(a=>({...fromAsset(a),author:user?.nick||'',removed:!!a.removed&&!queue.includes(a.id),state:!queue.includes(a.id)&&a.status==='ready'?'published':'pending'}))}
 }
 if(route==='admin-assets'){
  if(legacyCatalog)return {items:await uploadedAssets(),removed:[],more:false};
  const [live,trash,queue]=await Promise.all([uploadedAssets(),act('trash'),rpc('orbiz_review',{p_token:token,p_action:'list'}).catch(()=>[])]);
  return {items:[...live,...trash.items.filter(a=>!queue.some(q=>q.id===a.id)).map(a=>({...fromAsset(a),removed:true}))],removed:trash.removed,more:false}
 }
 if(['summary','messages','history','reports'].includes(route))return act(route);
 if(route==='assets'&&body instanceof FormData)return uploadAsset(body);
 const [group,id,verb]=route.split('/');
 if(route==='messages/read')return act('read');
 if(route==='history/clear')return act('clear',body);
 if(group==='messages'&&verb==='dismiss')return act('dismiss',{id});
 if(group==='reports'&&verb==='resolve')return act('resolve',{id});
 if(group==='report')return act('report',{...body,id});
 if(group==='projects'&&verb==='star')return act('star',{...body,id});
 if(route==='moderation/remove-many'||group==='review'){
  if(user?.role!=='admin')throw Error('Только для администраторов.');
  const entries=[...new Set(body.ids||[id])].map(key=>({id:key,title:items.find(a=>a.id===key)?.title||seed.find(a=>a.id===key)?.title||body.title||key}));
  return act(verb||'removed',{entries,reason:body.reason.trim()})
 }
 throw Error('Это действие пока недоступно в этой версии библиотеки.')
}
function toast(text){$('toast').textContent=text;$('toast').hidden=false;clearTimeout(timer);timer=setTimeout(()=>$('toast').hidden=true,3200)}
function dialog(title){
 detailMedia?.abort();detailMedia=null;
 document.querySelector('.moderation-menu')?.remove();
 const modal=$('dialog'),body=$('dialogBody');
 $('dialogTitle').textContent=title;body.replaceChildren();body.classList.remove('account-unified');
 if(!modal.open)modal.showModal();
 modal.scrollTop=0;
 return body;
}
function paragraph(text,className='form-help'){const p=document.createElement('p');p.className=className;p.textContent=text;return p}
function actionRow(...children){const el=document.createElement('div');el.className='dialog-actions';el.append(...children);return el}
function codeCard(code,note){
 const card=document.createElement('div');card.className='code-card';
 const line=paragraph(code,'invite-code');
 const copy=button('Скопировать',async()=>{
  let ok=false;
  try{await navigator.clipboard.writeText(code);ok=true}
  catch{
   const area=document.createElement('textarea');area.value=code;area.readOnly=true;area.style.position='fixed';area.style.left='-9999px';
   document.body.append(area);area.select();
   try{ok=document.execCommand('copy')}catch{ok=false}
   area.remove();
  }
  if(!ok){const range=document.createRange();range.selectNodeContents(line);const sel=getSelection();sel.removeAllRanges();sel.addRange(range)}
  copy.textContent=ok?'Скопировано':'Выделите код';
  setTimeout(()=>{copy.textContent='Скопировать'},1600);
 },'button');
 card.append(paragraph(note),line,copy);return card
}
const engineBase=new URL('./engine/',location.href);
const isEngineUrl=u=>new URL(u,location.href).href.startsWith(engineBase.href);
function anchor(label,href,symbol,style='button outline'){const el=document.createElement('a');el.className=style;el.href=href;
 const target=new URL(el.href);
 if(isEngineUrl(target.href)&&target.searchParams.get('library')==='example-biscuit'){
  target.searchParams.set('v','bake3');el.href=target.href;
 }
 if(isEngineUrl(target.href)&&['example-hornli','example-matterhorn'].includes(target.searchParams.get('library'))){
  el.href=engineBase.href+(target.searchParams.get('play')==='1'?'alpine/':'?example=matterhorn');
  el.target='_blank';el.rel='noopener';
 }
 if(new URL(el.href).searchParams.get('play')==='1'){
  const syncTheme=()=>{const u=new URL(el.href);u.searchParams.set('theme',document.documentElement.dataset.theme==='dark'?'dark':'light');el.href=u.href};
  syncTheme();el.onpointerdown=syncTheme;el.onfocus=syncTheme;el.onclick=syncTheme;
 }
 if(isEngineUrl(el.href)){el.target='_blank';el.rel='noopener'}
 el.textContent=label;if(symbol)el.insertAdjacentHTML('afterbegin',icon(symbol));return el}
function profileLink(nick,label,style){
 const link=anchor(label,'./?'+new URLSearchParams({profile:nick}),undefined,style);
 link.onclick=e=>{
  if(!link.hasAttribute('href')||e.ctrlKey||e.metaKey||e.shiftKey)return;
  e.preventDefault();e.stopPropagation();openProfile(nick)
 };
 return link;
}
function openAppearance(){
 const body=dialog('Настройки оформления');
 const controls=document.createElement('div');controls.className='form appearance-controls';
 const selects={};
 for(const [key,title] of [['theme','Тема'],['accent','Цвет акцента'],['density','Карточки в каталоге']]){
  const label=document.createElement('label'),select=document.createElement('select');
  label.textContent=title;
  for(const [value,name] of appearance.options[key])select.add(new Option(name,value));
  select.onchange=()=>appearance.update({[key]:select.value});
  selects[key]=select;label.append(select);controls.append(label);
 }
 function sync(){for(const [key,value] of Object.entries(appearance.values()))selects[key].value=value}
 sync();
 body.append(controls,reelPreference(),paragraph('Оформление сохраняется в этом браузере.'),actionRow(
  button('Готово',()=>$('dialog').close(),'button primary'),button('Сбросить',()=>{appearance.reset();sync()})
 ));
}
function renderAccount(){
 libraryUI.userChanged();
 window.orbizNowPlaying?.('');
 $('account').title=user?user.nick:'Войти';
 $('account').innerHTML=icon('user')+(user?esc(user.nick):'Войти');
 $('moderate').hidden=user?.role!=='admin';
 $('register').hidden=!!user;
 $('messageButton').hidden=!user;
 if(user?.role!=='admin'){managing=false;catalogSelection.clear()}
 document.body.classList.toggle('is-admin',user?.role==='admin');
 if(!user)starred.clear();
 renderCatalog();
 refreshSummary();
}
function badge(id,count,label,target){
 const tag=$(id);tag.textContent=count>99?'99+':count;tag.hidden=!count;
 $(target).setAttribute('aria-label',label+(count?' · '+count:''));
 $(target).classList.toggle('has-alert',!!count);
}
async function refreshSummary(){
 if(!user){badge('pendingBadge',0,'Админка','moderate');badge('messageBadge',0,'Сообщения','messageButton');return}
 const nick=user.nick;
 try{if(legacyCatalog){const res=await request('me');if(!res.user&&user?.nick===nick){user=null;renderAccount();$('dialog').close()}return}const counts=await request('summary');if(user?.nick!==nick)return;
  if(user.role==='admin'){
   const review=await rpc('orbiz_review',{p_token:sessionToken(),p_action:'list'}).catch(()=>null)
   if(user?.nick!==nick)return
   const pending=(review?.length??Number(counts.pending||0))+Number(counts.reports||0)
   const key='orbiz:review-count:'+nick,prior=Number(sessionStorage.getItem(key)||0)
   if(pending>prior){
    window.orbizAlert?.('review:'+nick+':'+pending+':'+Math.floor(Date.now()/30000),'Модерация','Заявок и жалоб на проверке · '+pending)
    const note=button('Модерация · на проверке '+pending,()=>{note.remove();openQueue()},'button primary')
    note.style.cssText='position:fixed;right:18px;bottom:22px;z-index:500';document.body.append(note);setTimeout(()=>note.remove(),7000)
   }
   sessionStorage.setItem(key,pending);badge('pendingBadge',pending,'Админка','moderate')
  }const mail=await socialCall('inbox').catch(()=>null);
  if(user?.nick!==nick)return;
  if(mail)orbizInbox(nick,Number(counts.messages||0),mail);
  if(mail&&$('dialog').open&&$('mailRows'))renderInbox($('mailRows'),mail);
  badge('messageBadge',Number(counts.messages||0)+(mail?mail.invites.length+mail.requests.length:0),'Сообщения','messageButton');
 }catch{}
}
window.addEventListener('focus',refreshSummary);
let checkingMail=false;
setInterval(async()=>{
 if(!user||checkingMail)return;
 checkingMail=true;
 try{await refreshSummary()}finally{checkingMail=false}
},8000);
function raster(item,x,y){
 const c=document.createElement('canvas');c.width=x;c.height=y;
 const ctx=c.getContext('2d');ctx.imageSmoothingEnabled=false;
 if(item.kind==='background'||item.kind==='project')art.drawBackground(ctx,item.artId,x,y);
 else art.drawSprite(ctx,item.artId,x/2,y/2+180,360,'idle',0,1);
 return c
}
function artView(container,item){
 if(item.kind==='project'){projectPreview(container,item);return}
 container.classList.add('preview',item.kind==='background'||item.example?'background':item.kind==='sprite'?'sprites':item.kind==='prop'?'props':'model');
 container.style.setProperty('--swatch',swatches[(item.i??0)%swatches.length]);
 if(item.portrait){
  const image=new Image();image.src=item.portrait;image.alt='';container.classList.add('portrait');container.append(image);return
 }
 if(item.artId){const landscape=item.kind==='background'||item.kind==='project';container.classList.add('pixel-art');container.append(raster(item,landscape?960:672,landscape?540:432));return}
 if(item.geometry){container.classList.add('studio-thumb');container.style.setProperty('--sample',modelTints[modelSets.indexOf(item.collection)]);container.style.setProperty('--swatch',modelTints[modelSets.indexOf(item.collection)]);container.append(modelPreview(item));return}
 if(item.mime.startsWith('image/')){const im=new Image();im.alt='';im.loading='lazy';im.src=item.download;container.append(im)}
 else{container.innerHTML=icon('model');if(item.kind==='model')queuePreview(container,()=>modelThumbnail(container,item))}
}
// Rasterize the same facets used by the GLB export, with per-pixel depth.
const studioThumbs=new Map();
function modelPreview(item){
 const canvas=document.createElement('canvas'),size=512;
 canvas.width=canvas.height=size;canvas.setAttribute('aria-hidden','true');
 const ctx=canvas.getContext('2d');
 if(studioThumbs.has(item.id)){ctx.drawImage(studioThumbs.get(item.id),0,0);return canvas}
 const yaw=item.id==='model-bridge'?.91:.55,pitch=item.id==='model-drone'?.56:.34;
 const c=Math.cos(yaw),s=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const project=([x,y,z])=>[x*c-z*s,(x*s+z*c)*sp-y*cp,(x*s+z*c)*cp+y*sp];
 let left=Infinity,right=-Infinity,top=Infinity,bottom=-Infinity;
 const facets=[];
 for(const piece of item.geometry){
  const tint=piece.c.slice(1).match(/../g).map(t=>parseInt(t,16));
  for(const polygon of piece.faces){
   const points=polygon.map(project);
   for(const [x,y] of points){left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)}
   facets.push({points,tint})
  }
 }
 const scale=Math.min(398/(right-left),379/(bottom-top)),sx=256-(left+right)*scale/2,sy=249-(top+bottom)*scale/2;
 const image=ctx.createImageData(size,size),depth=new Float32Array(size*size).fill(-Infinity);
 for(const {points,tint} of facets){
  const [a,b,d]=points,u=b.map((v,i)=>v-a[i]),v=d.map((t,i)=>t-a[i]);
  const nx=u[2]*v[1]-u[1]*v[2],ny=u[0]*v[2]-u[2]*v[0],nz=u[1]*v[0]-u[0]*v[1];
  if(nz<1e-10)continue;
  const len=Math.hypot(nx,ny,nz),diff=Math.max(0,(-.48*nx-.72*ny+.49*nz)/len),rim=Math.max(0,(.9*nx-.36*ny-.17*nz)/len);
  const rgb=tint.map((ch,j)=>ch*(.61+.56*diff+.12*rim)+rim*[10,21,35][j]+diff**8*11);
  const screen=points.map(([x,y,z])=>[sx+x*scale,sy+y*scale,z]);
  for(let k=2;k<screen.length;k++){
   const [[x,y,z],[bx,by,bz],[cx,cy,cz]]=[screen[0],screen[k-1],screen[k]];
   const dx=bx-x,dy=by-y,ex=cx-x,ey=cy-y,det=dx*ey-dy*ex;if(Math.abs(det)<.001)continue;
   const x0=Math.floor(Math.min(x,bx,cx)),x1=Math.ceil(Math.max(x,bx,cx)),y0=Math.floor(Math.min(y,by,cy)),y1=Math.ceil(Math.max(y,by,cy));
   for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){
    const l=((i-x)*ey-(j-y)*ex)/det,r=((j-y)*dx-(i-x)*dy)/det;
    if(l<-.00001||r<-.00001||l+r>1.00001)continue;
    const idx=j*size+i,h=z+(bz-z)*l+(cz-z)*r;
    if(h<=depth[idx])continue;
    depth[idx]=h;const px=4*idx;image.data[px]=rgb[0];image.data[px+1]=rgb[1];image.data[px+2]=rgb[2];image.data[px+3]=255
   }
  }
 }
 ctx.putImageData(image,0,0);ctx.globalCompositeOperation='destination-over';
 ctx.translate(256,sy+bottom*scale-5);ctx.scale(Math.max(67,(right-left)*scale*.52),24);
 const shadow=ctx.createRadialGradient(0,0,0,0,0,1);shadow.addColorStop(0,'#29274461');shadow.addColorStop(1,'#29274400');ctx.fillStyle=shadow;ctx.fillRect(-1,-1,2,2);
 studioThumbs.set(item.id,canvas);return canvas
}
function downloadLink(item,label,style){
 const route=item.download||'';
 const link=anchor(label,route,'download',style);
 link.download='';
 if(!route&&item.artId){
  link.download=item.title+'.png';
  link.onclick=()=>{link.href=(item.kind==='background'?raster(item,960,540):raster(item,672,432)).toDataURL('image/png')};
 }else if(item.uploaded){
  link.onclick=async event=>{
   event.preventDefault();
   if(link.dataset.busy)return;
   link.dataset.busy='1';
   try{
    const blob=await (await fetchFile(item)).blob(),url=URL.createObjectURL(blob);
    const save=document.createElement('a');save.href=url;save.download=item.title+'.'+item.ext;
    save.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
   }catch(error){toast(error.message)}finally{delete link.dataset.busy}
  }
 }
 if(!label)link.setAttribute('aria-label','Скачать файл · '+item.title);
 link.title='Скачать только «'+item.title+'»';
 return link;
}
function flightAction(item,label,href,symbol,style='button outline'){
 const link=projectLink(item,label,href,symbol,style);
 if(symbol==='play'){
  const remember=()=>{try{localStorage.setItem('orbiz-last-play',item.id)}catch{}};
  link.addEventListener('click',e=>{
   remember();
   if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return;
   const game={'example-below':'below','example-exile':'exile'}[item.id];
   if(game){e.preventDefault();e.stopPropagation();partyMenu(game);return}
   if(isEngineUrl(link.href)){
    e.preventDefault();e.stopPropagation();const u=new URL(link.href);
    if(u.searchParams.has('play'))u.searchParams.set('launch','solo');
    openStage(u,item.title)
   }
  });
  link.addEventListener('auxclick',e=>{if(e.button===1)remember()})
 }
 return link
}
function projectLink(item,label,href,symbol,style){
 if(symbol!=='play'&&item.kind==='project'){
  const example=({'example-district':'district','example-hornli':'matterhorn','example-matterhorn':'matterhorn','example-below':'below'})[item.id]
  if(example){const u=new URL($('engineLink').href);u.searchParams.set('example',example);href=u.href}
  return anchor(label,href,symbol,style)
 }
 if(item.id==='example-below'){
  const url=new URL(engineBase.href+'?example=below');
  if(symbol==='play')url.searchParams.set('play','1');
  const link=anchor(label,url.href,symbol,style);link.target='_blank';link.rel='noopener';return link
 }
 if(item.id!=='example-district')return anchor(label,href,symbol,style);
 const link=anchor(label,engineBase.href+'fpv/',symbol,style);
 link.target='_blank';link.rel='noopener';return link
}
function detail(item,mode='catalog',back){
 const body=dialog(item.title),preview=document.createElement('div');preview.className='detail-preview';
 preview.dataset.kind=item.kind;artView(preview,item);window.detailMovie?.(preview,item.id);if(item.kind==='model'){preview.draggable=true;preview.ondragstart=e=>{const url=new URL($('engineLink').href);url.searchParams.set('library',item.id);e.dataTransfer.setData('text/uri-list',url.href)}}body.append(preview,paragraph(item.description,'description'));
 if(back)body.prepend(actionRow(button('К профилю',back)));
 const meta=paragraph([names[item.kind],item.collection,item.license].filter(Boolean).join(' · '));if(item.author&&item.author!=='Orbiz')meta.prepend(profileLink(item.author,item.author,'catalog-author'),' · ');if(item.kind==='project'){const badge=document.createElement('b');badge.className='tag';setProjectBadge(badge,item);meta.append(' ',badge)}body.append(meta);
 if(item.kind==='model'&&(!item.state||item.state==='published')&&!item.removed)addModelViewer(preview,item);
 if(mode==='queue'||mode==='admin'){
  body.append(actionRow(...moderationButtons(item,mode),downloadLink(item,'Скачать файл')));
  return;
 }
 const actions=actionRow(downloadLink(item,'Скачать'),libraryUI.book(item));
 if(item.portrait)actions.append(anchor('Руки .glb',item.hands,'download'),anchor('Сцена .orbiz',item.demo,'download'));
 if(!item.removed&&(!item.state||item.state==='published')){
  const url=new URL($('engineLink').href);
  url.searchParams.set('library',item.id);

  if(!item.downloadOnly)actions.prepend(flightAction(item,item.kind==='project'?'Открыть в Engine':'Добавить в движок',url.href,'external',item.kind==='project'?'button outline':'button primary'));
  if(item.kind==='project'){url.searchParams.set('play','1');actions.prepend(flightAction(item,'Играть',url.href,'play','button primary'))}
  if(item.kind!=='project'&&!item.downloadOnly)actions.append(packToggle(item));
  if(item.uploaded)actions.append(button('Пожаловаться',()=>reportForm(item),'text-link'));
  if(item.kind==='project'&&item.uploaded)actions.append(starControl(item,()=>detail(item,mode,back)));
 }
 body.append(actions);
 if(item.downloadOnly)body.append(paragraph('Доступно для скачивания. Для импорта нужен GLB или изображение до 15 МБ.'));
 else if(item.kind==='model')body.append(paragraph('Перетащите модель в открытую 3D-сцену или нажмите «Добавить в движок».'));
 if(item.kind==='project'&&(!item.state||item.state==='published')&&!item.removed)body.append(paragraph('«Играть» открывает игру без редактора. «Открыть в Engine» создаёт отдельную копию для редактирования.'));
}
function starControl(item,rerender){
 const own=user?.nick===item.author;
 const count=item.stars||0,enabled=starred.has(item.id);
 const control=button(String(count),async e=>{
  if(!user){cancelAuth=nextAfterAuth=rerender||(()=>detail(item));signForm();return}
  const trigger=e.currentTarget;trigger.disabled=true;
  try{
   const result=await request('projects/'+item.id+'/star',{enabled:!starred.has(item.id)});
   if(result.enabled)starred.add(item.id);else starred.delete(item.id);
   item.stars=result.stars;
   const catalogItem=items.find(entry=>entry.id===item.id);
   if(catalogItem)catalogItem.stars=result.stars;
   renderCatalog();rerender?.();
  }catch(error){toast(error.message);trigger.disabled=false}
 },'star-control','star');
 control.setAttribute('aria-pressed',String(enabled));control.disabled=own;
 control.title=own?'Другие пользователи могут поставить звезду':enabled?'Убрать звезду':'Поставить звезду';
 control.setAttribute('aria-label',control.title+' · '+count);
 return control;
}
function card(item){
 const el=document.createElement('article');el.className='card';el.dataset.assetId=item.id;
 const browse=libraryUI.openCard(el,item);
 const preview=button('',browse,'preview');preview.setAttribute('aria-label','Просмотр · '+item.title);artView(preview,item);
 if(item.kind==='model'){preview.draggable=true;preview.ondragstart=e=>{const url=new URL($('engineLink').href);url.searchParams.set('library',item.id);e.dataTransfer.setData('text/uri-list',url.href)}}
 const main=document.createElement('div');main.className='card-main';
 const title=button(item.title,browse,'card-name');const meta=document.createElement('div');meta.className='card-meta';
 const author=item.author==='Orbiz'?paragraph('Orbiz','catalog-author'):profileLink(item.author,item.author,'catalog-author');
 const tag=document.createElement('span');tag.className='tag';tag.textContent=names[item.kind];if(item.kind==='project'){tag.classList.add('project-kind');setProjectBadge(tag,item)}
 const dl=downloadLink(item,'','mini');
 meta.append(author);
 if(item.kind!=='project')meta.append(tag);
 if(['example-exile','example-below'].includes(item.id)){
  const badge=document.createElement('span');badge.className='party-label'
  badge.textContent='Кооператив';badge.title='Для игры по сети войди в аккаунт Orbiz'
  el.append(badge)
 }
 const dimension=document.createElement('span');dimension.className='dimension';
 if(item.kind==='project'){tag.className='dimension';el.append(tag)}
 else{dimension.textContent=item.kind==='model'?'3D':'2D';el.append(dimension)}
 el.dataset.kind=item.kind;
 if(item.kind==='project'&&item.uploaded)meta.append(starControl(item));
 dl.title='Скачать · '+item.title;dl.setAttribute('aria-label',dl.title);meta.append(libraryUI.book(item),dl);main.append(title);if(item.kind==='project'&&item.description)main.append(paragraph(item.description,'catalog-summary'));main.append(meta);el.append(preview,main);
 if(item.kind==='project'){
  const url=new URL($('engineLink').href);url.searchParams.set('library',item.id);
  const edit=flightAction(item,'Открыть в Engine',url.href,'external');
  url.searchParams.set('play','1');
  const links=document.createElement('div');links.className='game-actions';
  links.append(flightAction(item,'Играть',url.href,'play','button primary'),edit);main.append(links)
 }
 if(item.kind!=='project'&&!item.downloadOnly){
  const url=new URL($('engineLink').href);url.searchParams.set('library',item.id);
  const quick=anchor('В Engine',url.href,'external','quick-engine');quick.title='Добавить в Engine · '+item.title;quick.setAttribute('aria-label',quick.title);
  meta.insertBefore(quick,dl);if(typeof packToggle==='function')meta.insertBefore(packToggle(item),dl);
 }
 if(user?.role==='admin'){
  const controls=document.createElement('div');controls.className='catalog-card-controls';
  const label=document.createElement('label');label.className='catalog-check';
  const check=document.createElement('input');check.type='checkbox';check.checked=catalogSelection.has(item.id);
  check.setAttribute('aria-label','Выбрать · '+item.title);
  check.onchange=()=>{
   if(check.checked)catalogSelection.add(item.id);else catalogSelection.delete(item.id);
   el.classList.toggle('admin-selected',check.checked);renderCatalogModeration();
  };
  el.classList.toggle('admin-selected',check.checked);
  const actions=button('',e=>showModerationMenu(e,item,'catalog'),'icon-button row-actions','more');
  actions.setAttribute('aria-label','Действия · '+item.title);
  actions.title='Действия';
  label.append(check);controls.append(label,actions);el.append(controls);
  el.oncontextmenu=e=>{e.preventDefault();showModerationMenu(e,item,'catalog',actions)};
 }
 return el
}
const archivedExamples=new Set(['example-park']);
function showcase(projects){libraryUI.show(projects)}
function shelfStamp(list){
 return list.map(item=>[item.id,item.stars||0,item.downloads||0,item.title||'',item.state||'',item.removed?1:0].join(':')).join('|')+'|'+(managing?1:0)+'|'+(user?.role||'')+'|'+(user?.nick||'')
}
function fillShelf(host,list,allowAppend=false){
 if(!host)return;
 const stamp=shelfStamp(list);
 if(host.dataset.shelf===stamp)return;
 const next=list.map(item=>item.id);
 const prev=[...host.querySelectorAll(':scope > .card')].map(node=>node.dataset.assetId);
 if(allowAppend&&prev.length&&next.length>prev.length&&prev.every((id,i)=>id===next[i])&&host.dataset.shelfBase===shelfStamp(list.slice(0,prev.length))){
  host.append(...list.slice(prev.length).map(card));
  host.dataset.shelf=stamp;host.dataset.shelfBase=stamp;return
 }
 host.replaceChildren(...list.map(card));
 host.dataset.shelf=stamp;host.dataset.shelfBase=stamp
}
function renderCatalog(){
 const phrase=normalizeCatalog($('search').value),words=[...new Set(phrase.split(' ').filter(Boolean))];
 const ranked=items.filter(item=>managing||!archivedExamples.has(item.id)&&libraryUI.visible(item)).map(item=>({item,rank:searchRank(item,words,phrase)})).filter(row=>row.rank>=0);
 const counts={all:ranked.length};
 for(const {item} of ranked)counts[item.kind]=(counts[item.kind]||0)+1;
 const filter=$('filters');
 const filterKeys=Object.entries(types).filter(([key])=>!(libraryUI.scope==='assets'&&key==='project'&&!managing));
 const filterSig=filterKeys.map(([key])=>key+':'+(counts[key]||0)+':'+(kind===key?1:0)).join('|')+'|'+libraryUI.scope+'|'+(managing?1:0);
 if(filter.dataset.sig!==filterSig){
  filter.dataset.sig=filterSig;
  filter.replaceChildren();
  for(const [key,[label,symbol]] of filterKeys){
   const b=button(label,()=>{kind=key;modelSet='all';libraryUI.format='all';catalogChanged();filter.querySelector('[aria-pressed=true]')?.focus()},'filter',symbol);
   const number=document.createElement('span');number.className='count';number.textContent=counts[key]||0;
   b.setAttribute('aria-pressed',String(kind===key));b.dataset.kind=key;b.append(number);filter.append(b);
  }
 }
 const collections=$('modelCollections');collections.hidden=kind!=='model';collections.replaceChildren();
 if(kind==='model')for(const [key,label] of [['all','Все подборки'],...modelSets.map(s=>[s,s]),['community','От авторов']]){
  const choice=button(label,()=>{modelSet=key;catalogChanged();collections.querySelector('[aria-pressed=true]')?.focus()});
  choice.dataset.set=key;choice.setAttribute('aria-pressed',String(modelSet===key));collections.append(choice);
 }
 const recent=(a,b)=>(b.created||0)-(a.created||0)||a.title.localeCompare(b.title,'ru');
 const sort=$('sort').value;
 const compare={name:(a,b)=>a.title.localeCompare(b.title,'ru'),downloads:(a,b)=>(b.downloads||0)-(a.downloads||0),stars:(a,b)=>(b.stars||0)-(a.stars||0)};
 const list=ranked.filter(({item:i})=>(kind==='all'||i.kind===kind)&&(kind!=='project'||libraryUI.format==='all'||i.mode===libraryUI.format)&&(kind!=='model'||modelSet==='all'||modelSet===(i.collection||'community')))
  .sort((a,b)=>(compare[sort]?.(a.item,b.item)||(sort==='relevance'?b.rank-a.rank:0)||recent(a.item,b.item))).map(row=>row.item);
 $('clearSearch').hidden=!$('search').value;
 $('resultsCount').textContent=String(list.length);
 $('catalogTitle').textContent=kind==='all'?'Каталог':types[kind][0];
 $('uploadProject').hidden=kind!=='project';
 $('modelGuide').hidden=kind!=='model';
 $('catalogNotice').hidden=serverReady;
 $('catalogNotice').textContent='Серверный каталог временно недоступен. Показана коллекция Orbiz.';
 libraryUI.filters(!!phrase,sort);
 const home=kind==='all'&&!$('search').value.trim()&&!managing&&sort==='relevance'&&libraryUI.scope==='home';
 const projects=home?list.filter(i=>i.kind==='project').sort(recent):[];
 const picks=['example-hornli','example-district','example-below'].map(id=>projects.find(p=>p.id===id)).filter(Boolean);
 if(home)showcase(projects,list.length);
 const selectedIds=new Set(picks.map(item=>item.id));
 const games=projects.filter(item=>!selectedIds.has(item.id));
 $('picks').hidden=!picks.length;
 const summaries={'example-hornli':'Выбирай зацепы на отвесных скалах и сверяй маршрут с часами экспедиции.','example-district':'Лети над крышами, пройди 14 колец и обгони свой лучший заезд.','example-below':'Строй насосные станции и управляй целым заводом из диспетчерской.'};
 fillShelf($('featured'),picks.map(p=>({...p,description:summaries[p.id]})));
 $('welcome').hidden=!home||!picks.length;
 $('latest').hidden=!games.length;
 fillShelf($('games'),games);
 requestAnimationFrame(syncReel);
 const promoted=new Set([...games,...picks]);
 const rest=list.filter(item=>!promoted.has(item));
 if(home)$('resultsCount').textContent=String(rest.length);
 fillShelf($('cards'),rest.slice(0,shown),true);
 $('cards').querySelectorAll(':scope > .catalog-empty').forEach(node=>node.remove());
 if(!list.length&&catalogLoading){
  $('resultsCount').textContent='Поиск…';
  $('cards').append(paragraph('Загружаем каталог…','catalog-empty'));
 }else if(!list.length){
  const empty=document.createElement('div');empty.className='empty catalog-empty';
  empty.append(paragraph(words.length?'Совпадений нет':libraryUI.scope==='saved'?'Добавляй игры и ассеты в закладки с помощью значка на карточке.':'В этой подборке пока нет работ'));
  if(words.length&&kind!=='all')empty.append(button('Искать во всех категориях',()=>{libraryUI.scope='home';kind=modelSet='all';catalogChanged();$('search').focus()}));
  if(words.length||kind!=='all'||libraryUI.scope!=='home')empty.append(button('Сбросить фильтры',resetCatalog));
  $('cards').append(empty);
 }
 const hasMore=shown<rest.length;
 $('more').hidden=!hasMore;
 $('catalogPageCount').hidden=!hasMore;
 $('catalogPageCount').textContent='Показано '+shown+' из '+rest.length;
 filtered=list;renderCatalogModeration();libraryUI.sync();
}
function renderCatalogModeration(){
 const host=$('catalogModeration');host.hidden=user?.role!=='admin'||(!managing&&!catalogSelection.size);host.replaceChildren();
 if(host.hidden)return;
 const count=catalogSelection.size;
 host.append(paragraph('Выбрано: '+count),button('Выбрать все результаты',()=>{
  filtered.forEach(item=>catalogSelection.add(item.id));renderCatalog();
 },'button outline'),button('Снять из каталога',()=>bulkDialog([...catalogSelection]),'button danger'),button('Сбросить',()=>{catalogSelection.clear();renderCatalog()},'button outline'));
 host.append(button('Панель администратора',openQueue,'button primary'),button('Закрыть выбор',()=>{managing=false;catalogSelection.clear();renderCatalog()}));
 host.children[2].disabled=!count;host.children[3].disabled=!count;host.children[1].disabled=!filtered.length;
}
function bulkDialog(ids){
 if(!ids.length)return;
 const body=dialog('Снять с публикации · '+ids.length);
 body.append(paragraph('Работы исчезнут из каталога. Загружавшие их авторы получат объяснение. Восстановление доступно в админке.'));
 const form=document.createElement('form');form.className='form';
 body.append(paragraph(ids.slice(0,6).map(id=>items.find(a=>a.id===id)?.title||id).join(' · ')+(ids.length>6?' …':'')));
 form.innerHTML='<label>Общая причина<textarea name="reason" required maxlength="500" rows="3"></textarea></label>';
 submitForm(form,async data=>{
  const result=await request('moderation/remove-many',{ids,reason:data.get('reason')});
  ids.forEach(id=>catalogSelection.delete(id));$('dialog').close();
  await Promise.all([refreshCatalog(),refreshSummary()]);toast('Снято с публикации: '+result.removed);
 },'Подтвердить снятие');
 body.append(form)
}
let refreshId=0,legacyCatalog=false;
let currentCatalog;
function refreshCatalog(){return currentCatalog=loadCatalog()}
async function loadCatalog(){
 const seq=++refreshId;
 catalogLoading=true;
 try{const result=await request('catalog');if(seq!==refreshId)return;legacyCatalog=!!result.legacy;const hidden=new Set(result.hidden||[]);starred=new Set(result.starred||[]);items=[...result.items,...seed.filter(item=>!hidden.has(item.id))];serverReady=true}
 catch{if(seq!==refreshId)return;serverReady=false}
 catalogLoading=false;renderCatalog()
}
function submitForm(form,action,label){
 const submit=button(label,null,'button primary');submit.type='submit';const error=paragraph('','form-error');error.setAttribute('role','alert');form.append(error,submit);
 form.onsubmit=async e=>{e.preventDefault();error.textContent='';submit.disabled=true;
  try{await action(new FormData(form))}
  catch(err){error.textContent=err.message;submit.disabled=false}
 };
}
function signForm(register=false){
 const body=dialog(register?'Создать аккаунт':'Войти в Orbiz Library');
 const form=document.createElement('form');form.className='form';
 form.innerHTML='<label>Ник<input name="nick" autocomplete="username" minlength="3" maxlength="24" required></label><label>Пароль<input name="password" type="password" autocomplete="'+(register?'new-password':'current-password')+'" minlength="10" maxlength="120" required></label>'+
 (register?'<details><summary>Есть код регистрации?</summary><label>Одноразовый код<input name="code" autocomplete="off"></label></details>':'');
 if(register&&legacyCatalog){form.querySelector('summary').textContent='Код приглашения';form.querySelector('details').open=true;form.elements.code.required=true;body.append(paragraph('На сервере пока действуют приглашения.'))}
 else if(register){
  const note=paragraph('Для публикации нужен только ник и пароль от 10 символов. Если места закончились, понадобится код.');body.append(note);
  rpc('registration_status').then(({slots})=>{
   if(!form.isConnected||!Number.isFinite(slots))return;
   const details=form.querySelector('details');
   if(slots>0){note.textContent='Свободных мест без приглашения: '+slots+'. Нужен только ник и пароль от 10 символов.';return}
   note.textContent='Свободные места закончились. Регистрация открыта по коду приглашения от администратора.';
   details.querySelector('summary').textContent='Код приглашения';details.open=true;form.elements.code.required=true;
  }).catch(()=>{});
 }
 submitForm(form,async data=>{
  const result=await request(register?'register':'login',Object.fromEntries(data));
  user=result.user;renderAccount();await refreshCatalog();cancelAuth=null;$('dialog').close();toast('Вы вошли как '+user.nick);
  if(location.hash==='#register')history.replaceState(null,'',location.pathname+location.search);
  const continuation=nextAfterAuth;nextAfterAuth=null;
  if(continuation)continuation();
  else if(register&&user.role==='admin')openQueue();
 },register?'Создать аккаунт':'Войти');
 body.append(form,button(register?'У меня уже есть аккаунт':'Создать аккаунт',()=>signForm(!register),'text-link'))
}
function uploadForm(category){
 if(!user){nextAfterAuth=()=>uploadForm(category);signForm();return}
 const body=dialog('Загрузить ассет');
 const usage=paragraph('Проверка квоты…');body.append(usage);uploadBudget().then(d=>usage.textContent='Занято '+megabytes(d.used)+' из '+megabytes(d.quota)+(Number.isFinite(d.max_files)?' · файлов '+d.count+' из '+d.max_files:''),()=>usage.textContent='Квоту проверим перед загрузкой.');
 body.append(paragraph('Работа появится в каталоге после проверки.'));
 const form=document.createElement('form');form.className='form';
 form.innerHTML='<label>Название<input name="title" maxlength="64" required></label><label>Описание<textarea name="description" rows="4" maxlength="480" placeholder="Что это за работа и как её использовать"></textarea></label><label>Категория<select name="kind">'+Object.entries(names).map(([v,n])=>'<option value="'+v+'">'+(v==='model'?'3D-модель':n)+'</option>').join('')+'</select></label>'+
 '<label>Лицензия<select name="license"><option>CC0</option><option>CC BY 4.0</option><option>CC BY-SA 4.0</option></select></label><label><span class="file-label">Файл</span><input name="file" type="file" required></label><label class="check"><input type="checkbox" name="rights" value="yes" required> У меня есть право публиковать этот файл с выбранной лицензией.</label>';
 if(Object.hasOwn(names,category))form.elements.kind.value=category;
 const cover=document.createElement('label');
 cover.innerHTML='Обложка проекта · необязательно, до 500 КБ<input type="file" accept="image/jpeg,image/png,image/webp">';
 form.elements.file.parentElement.after(cover);
 const updateFile=()=>{
  const value=form.elements.kind.value;
  cover.hidden=value!=='project';
  if(cover.hidden)cover.firstElementChild.value='';
  const file=form.elements.file;
  file.accept=value==='project'?'.orbiz':value==='model'?'.glb,.gltf':'.png,.gif,.webp,.jpg,.jpeg';
  form.querySelector('.file-label').textContent=value==='project'?'Проект .orbiz до 50 МБ · Engine → Файл → Скачать проект':value==='model'?'GLB или GLTF до 50 МБ · для Engine нужен GLB до 15 МБ':'PNG, GIF, WebP или JPEG до 50 МБ · для Engine до 15 МБ';
 };
 form.elements.kind.onchange=()=>{form.elements.file.value='';updateFile()};
 updateFile();
 submitForm(form,async data=>{
  const image=cover.firstElementChild.files[0];
  if(data.get('kind')==='project'){
   const f=data.get('file');let project;try{project=JSON.parse(await f.text())}catch{}
   if(project?.version!==1||!Array.isArray(project.sprites))throw Error('Выберите проект Orbiz версии 1.');
  }
  if(image&&data.get('kind')==='project'){
   if(image.size>500000||!['image/jpeg','image/webp','image/png'].includes(image.type))throw Error('Нужна обложка JPEG, PNG или WebP до 500 КБ.');
   const file=data.get('file');
   if(file.size>52428800)throw Error('Слишком большой проект');
   const project=JSON.parse(await file.text());
   project.cover=await new Promise((resolve,reject)=>{const reader=new FileReader();reader.onerror=()=>reject(Error('Не удалось открыть обложку'));reader.onload=()=>resolve(reader.result);reader.readAsDataURL(image)});
   const packed=new File([JSON.stringify(project)],file.name,{type:'application/json'});
   if(packed.size>52428800)throw Error('Проект вместе с обложкой должен быть до 50 МБ.');
   data.set('file',packed);
  }
  await request('assets',data);await refreshCatalog();refreshSummary();toast('Отправлено на проверку');await openMine()},'Опубликовать');
 const rulesButton=button('Правила публикации',()=>{const draft=[...body.childNodes];const restore=()=>{returnFromRules=null;dialog('Загрузить ассет').append(...draft);rulesButton.focus()};returnFromRules=restore;rules(restore);},'text-link');
 body.append(form,rulesButton);
}
function itemRows(body,list,mode){
 if(!list.length){body.append(paragraph(mode==='queue'?'Все работы проверены.':mode==='admin'?'Работы не найдены.':'У вас пока нет публикаций.'));return}
 for(const item of list){
  const row=document.createElement('div');row.className='row';
  const label=document.createElement('div');label.className='row-label';
  label.append(button(item.title,()=>detail(item,mode),'text-link'));
  if(mode==='queue'||mode==='admin')label.append(paragraph(item.author,'row-author'));
  const status=document.createElement('span');status.className='tag';status.textContent=item.removed?stateLabel.removed:stateLabel[item.state||'published'];
  row.append(label,status);
  if(mode==='queue'||mode==='admin'){
   const more=button('Действия',e=>showModerationMenu(e,item,mode),'icon-button row-actions','more');
   more.setAttribute('aria-label','Действия · '+item.title);
   row.append(...moderationButtons(item,mode),more);
   row.oncontextmenu=e=>{e.preventDefault();showModerationMenu(e,item,mode,more)};
  }
  body.append(row);
 }
}
function showModerationMenu(event,item,mode,buttonAnchor=event.currentTarget){
 document.querySelector('.moderation-menu')?.remove();
 const menu=document.createElement('div');menu.className='moderation-menu';
 menu.append(button('Полное описание',()=>detail(item,mode),'button outline'),...moderationButtons(item,mode));
 if(mode==='catalog'){
  menu.append(button('Выбрать эту работу',()=>{catalogSelection.add(item.id);menu.remove();renderCatalog()}));
  if(catalogSelection.size)menu.append(button('Снять выбранные ('+catalogSelection.size+')',()=>bulkDialog([...catalogSelection]),'button danger'));
  if(filtered.length>1)menu.append(button('Снять все найденные ('+filtered.length+')',()=>bulkDialog(filtered.map(entry=>entry.id)),'button danger'));
 }
 ($('dialog').open?$('dialog'):document.body).append(menu);
 const rect=buttonAnchor.getBoundingClientRect(), pointer=event.type==='contextmenu';
 const x=pointer?event.clientX:rect.right-menu.offsetWidth;
 const y=pointer?event.clientY:rect.bottom+3;
 menu.style.setProperty('--menu-left',Math.max(6,Math.min(x,innerWidth-menu.offsetWidth-6))+'px');
 menu.style.setProperty('--menu-top',Math.max(6,Math.min(y,innerHeight-menu.offsetHeight-6))+'px');
 menu.querySelector('button').focus();
 document.addEventListener('pointerdown',function outside(e){
  if(!menu.isConnected||!menu.contains(e.target)){menu.remove();document.removeEventListener('pointerdown',outside)}
 });
 menu.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();menu.remove();buttonAnchor.focus()}};
}
function moderationButtons(item,mode){
 const result=[];
 if(!item.removed&&item.state==='pending')result.push(button('Опубликовать',()=>moderate(item,'published',mode),'button primary'),button('Отклонить',()=>moderate(item,'rejected',mode)));
 if(item.removed)result.push(button('Восстановить',()=>moderate(item,'restored',mode)));
 else result.push(button('Удалить из каталога',()=>moderate(item,'removed',mode),'button danger'));
 return result;
}
function moderate(item,action,mode){
 const labels={published:'Опубликовать',rejected:'Отклонить',removed:'Удалить из каталога',restored:'Восстановить'};
 const needsReason=action==='rejected'||action==='removed';
 const body=dialog(labels[action]+' · '+item.title);
 const form=document.createElement('form');form.className='form';
 if(needsReason){
  const label=document.createElement('label');label.textContent='Причина';const area=document.createElement('textarea');
  area.name='reason';area.rows=4;area.maxLength=500;area.required=true;label.append(area);form.append(label);
  body.append(paragraph(!item.uploaded?'Причина сохранится в истории админки.':'Автор увидит причину в «Сообщениях».'));
 }
 if(action==='removed')body.append(paragraph('Работа исчезнет из каталога. Её можно восстановить через раздел «Все работы».'));
 submitForm(form,async data=>{
  await request('review/'+item.id+'/'+action,{reason:data.get('reason')||'',title:item.title});
  await Promise.all([refreshCatalog(),refreshSummary()]);
  toast(stateLabel[action]);
  if(mode==='catalog'){$('dialog').close();catalogSelection.delete(item.id);renderCatalog()}
  else if(mode==='admin')await openAdminAssets();
  else if(mode==='reports')await openReports();
  else await openQueue();
 },labels[action]);
 body.append(form,button('Отмена',()=>detail(item,mode),'text-link'))
}
async function openMine(){
 const body=dialog('Мои публикации');body.append(paragraph('Загрузка…'));
 try{const result=await request('mine');if($('dialogTitle').textContent!=='Мои публикации')return;body.replaceChildren(actionRow(button('Загрузить ассет',uploadForm,'button primary','upload'),button('Сообщения',openMessages,'button outline','mail')));itemRows(body,result.items,'mine')}
 catch(error){if($('dialogTitle').textContent==='Мои публикации')body.replaceChildren(paragraph(error.message,'form-error'))}
}
async function openQueue(){
 if(user?.role!=='admin')return;
 const body=dialog('Панель администратора');body.append(paragraph('Загрузка…'));
 try{
  if($('dialogTitle').textContent!=='Панель администратора')return;
  const codes=document.createElement('div');codes.className='admin-codes';
  function mint(role,label){
   return button(label,async e=>{
    const trigger=e.currentTarget;trigger.disabled=true;
    try{
     const {code}=await request('invite',{role});
     codes.append(codeCard(code,role==='admin'?'Код администратора. Открывает админку и срабатывает один раз.':'Код автора. Открывает загрузку работ и срабатывает один раз.'));
    }catch(error){codes.append(paragraph(error.message,'form-error'))}
    trigger.disabled=false;
   },'button outline',role==='admin'?'shield':'user');
  }

  const inviteAdmin=mint('admin','Создать код администратора');
  body.replaceChildren(actionRow(button('Все работы',openAdminAssets,'button outline','library'),button('Жалобы',openReports,'button outline'),button('История',openHistory,'button outline'),button('Аккаунты',openAdminMembers,'button outline','user')),actionRow(button('Снятые',()=>openAdminAssets(true)),button('Выбрать в каталоге',()=>{$('dialog').close();managing=true;renderCatalog();$('catalogModeration').scrollIntoView({block:'center'})},'button primary'),mint('author','Создать код регистрации'),inviteAdmin),codes);
  body.firstElementChild.prepend(button('На проверке',reviewQueue,'button primary'));body.firstElementChild.classList.add('admin-links');body.children[1].classList.add('admin-links');
  body.append(adminRegistration(),quotaDefaults());
  if(legacyCatalog)body.append(paragraph('Для открытой регистрации и снятия публикаций нужен 002_catalog.sql в Supabase.'));
  else body.append(paragraph('Новые работы видны в каталоге после проверки.'));
 }catch(error){if($('dialogTitle').textContent==='Панель администратора')body.replaceChildren(paragraph(error.message,'form-error'))}
}
async function openAdminAssets(removedOnly=false){
 removedOnly=removedOnly===true;
 const body=dialog('Все работы');
 const controls=actionRow(button('Админка',openQueue),button('История',openHistory));
 const filter=document.createElement('input');filter.type='search';filter.placeholder='Найти по названию или автору';filter.setAttribute('aria-label','Поиск по работам');
 const list=document.createElement('div');
 const status=paragraph('');
 const more=button('Загрузить ещё работы',loadPage);
 const entries=[];let offset=0;
 const tab=button('',()=>{removedOnly=!removedOnly;render()});controls.append(tab);body.append(controls,filter,list,status,more);
 filter.oninput=render;
 function render(){
  const query=filter.value.trim().toLocaleLowerCase('ru');
  tab.textContent=removedOnly?'Показать все':'Снятые ('+entries.filter(v=>v.removed).length+')';
  list.replaceChildren();itemRows(list,entries.filter(item=>(!removedOnly||item.removed)&&[item.title,item.author].some(v=>String(v||'').toLocaleLowerCase('ru').includes(query))),'admin');
 }
 async function loadPage(){
  more.disabled=true;status.textContent='Загрузка…';
  try{
   const data=await request('admin-assets?offset='+offset);
   if(!offset){const removed=new Set(data.removed);entries.push(...seed.map(v=>({...v,removed:removed.has(v.id)})))}
   entries.splice(offset,0,...data.items);offset+=data.items.length;
   more.hidden=!data.more;status.textContent='';render();
  }catch(error){status.textContent=error.message}
  finally{more.disabled=false}
 }
 await loadPage();
}
function openAdminMembers(queryNick=''){
 const body=dialog('Аккаунты Orbiz');
 const summary=document.createElement('div');summary.className='member-summary';
 const controls=document.createElement('div');controls.className='member-controls';
 const search=document.createElement('input');search.type='search';search.maxLength=24;search.placeholder='Поиск по нику';search.value=typeof queryNick==='string'?queryNick:'';search.setAttribute('aria-label','Поиск по нику');
 const role=document.createElement('select');role.setAttribute('aria-label','Роль аккаунта');
 for(const [id,title] of [['','Все роли'],['author','Авторы'],['admin','Администраторы']])role.add(new Option(title,id));
 const list=document.createElement('div');list.className='member-list';
 const status=paragraph('');status.setAttribute('role','status');
 const more=button('Показать ещё',()=>load(false));more.hidden=true;
 controls.append(search,role);
 body.append(actionRow(button('К админке',openQueue)),summary,controls,list,status,more);
 let offset=0,requestId=0,timer;
 function updateSummary(data){
  summary.replaceChildren();
  for(const [name,count] of [['Всего аккаунтов',data.total],['Авторы',data.total-data.admins],['Администраторы',data.admins]]){
   const card=document.createElement('div'), label=document.createElement('span'), number=document.createElement('strong');
   label.textContent=name;number.textContent=count;card.append(label,number);summary.append(card);
  }
 }
 async function load(reset){
  const id=++requestId;
  if(reset){offset=0;list.replaceChildren();more.hidden=true}
  more.disabled=true;status.textContent='Загрузка…';
  try{
   const query=new URLSearchParams({q:search.value,role:role.value,offset:String(offset)});
   const data=await request('admin-members?'+query);
   if(id!==requestId||!list.isConnected)return;
   updateSummary(data);offset+=data.items.length;
   for(const entry of data.items){
    const row=document.createElement('div');row.className='row';
    const account=profileLink(entry.nick,entry.nick+(entry.nick===user?.nick?' · вы':''),'text-link member-link');
    
    account.setAttribute('aria-label','Открыть профиль '+entry.nick);
    const badge=document.createElement('span');badge.className='tag';badge.textContent=entry.role==='admin'?'Администратор':'Автор';
    if(entry.blocked){badge.textContent='Заблокирован';badge.classList.add('blocked-status');account.removeAttribute('href');account.removeAttribute('aria-label')}
    row.append(account,badge);
    if(Number.isFinite(entry.used)){const used=document.createElement('span');used.className='tag';used.textContent=megabytes(entry.used)+' / '+megabytes(entry.quota);row.append(used)}
    const back=()=>openAdminMembers(search.value);
    if(Number.isFinite(entry.quota))row.append(quotaControl(entry,back));
    if(entry.role==='author')row.append(blockControl(entry,back));
    if(entry.role==='author'&&Number.isFinite(entry.used))row.append(deleteMemberControl(entry,back));

    list.append(row);
   }
   status.textContent=offset?'Показано: '+offset:'Подходящих аккаунтов нет.';
   more.hidden=!data.more;
  }catch(error){if(id===requestId)status.textContent=error.message}
  finally{if(id===requestId)more.disabled=false}
 }
 search.oninput=()=>{clearTimeout(timer);requestId++;more.disabled=true;timer=setTimeout(()=>{if(list.isConnected)load(true)},200)};
 role.onchange=()=>{clearTimeout(timer);load(true)};
 load(true);
}
const banners={orbit:'Золото',lagoon:'Синий',dusk:'Бордовый',glacier:'Белый',alpine:'Маттерхорн',neon:'Неон',ocean:'Океан',aurora:'Аврора',forest:'Лес',ember:'Уголь',nebula:'Туманность'};
const bannerInk={orbit:'#805425',dusk:'#8b213d',lagoon:'#2759a7',glacier:'#8c99ac',alpine:'#3a4d78',neon:'#1a6d78',ocean:'#0d4a62',aurora:'#3d6b4a',forest:'#1e4a32',ember:'#8a3a1c',nebula:'#4a2d78'};
const avatarTones=[['none','Исходный'],['grayscale(1) contrast(1.12)','Монохром'],['sepia(.44) saturate(1.3)','Янтарь'],['saturate(.6) contrast(1.2)','Графит'],['sepia(.22) saturate(1.4) hue-rotate(-10deg)','Закат'],['saturate(1.38) contrast(1.08)','Сочный'],['grayscale(.4) contrast(1.16) brightness(1.05)','Иней'],['sepia(.72) saturate(.82)','Сепия'],['hue-rotate(168deg) saturate(.88)','Ночь'],['contrast(1.34) saturate(.86)','Контраст']];
const avatarFrames=[['','Без рамки','#8b93a3',''],['gold','Золото','#f6ca7c',''],['platinum','Платина','#e7edff',''],['ruby','Рубин','#9d273f',''],['sapphire','Сапфир','#25569e',''],['emerald','Изумруд','#1f8a5b',''],['copper','Медь','#c46a32',''],['obsidian','Обсидиан','#2c3038',''],['ice','Лёд','#9ad8ff',''],['rose','Роза','#e38aa8',''],['amber','Янтарь','#e0a13a',''],['neon','Неон','#3dffe0','glow'],['orbit','Орбита','#d4b06a','double']];
const framePaint={gold:'#f6ca7c',platinum:'#e7edff',ruby:'#9d273f',sapphire:'#25569e',emerald:'#1f8a5b',copper:'#c46a32',obsidian:'#2c3038',ice:'#9ad8ff',rose:'#e38aa8',amber:'#e0a13a',neon:'#3dffe0',orbit:'#d4b06a','#f6ca7c':'#f6ca7c','#e7edff':'#e7edff','#9d273f':'#9d273f','#25569e':'#25569e'};
function knownBanner(value){return Object.hasOwn(banners,value)?value:'orbit'}
function paintAvatarRim(ctx,rim){
 const color=framePaint[rim];if(!color)return;
 const metal=ctx.createLinearGradient(36,8,189,207);
 [color,'#fff',color,'#111728',color].forEach((col,i)=>metal.addColorStop(i/4,col));
 ctx.save();
 if(rim==='neon'){ctx.shadowColor=color;ctx.shadowBlur=10}
 ctx.strokeStyle=metal;
 const rings=rim==='orbit'||rim==='neon'?[[108,3],[100,7],[93,2]]:[[106,8],[98,2]];
 for(const [r,w] of rings){ctx.lineWidth=w;ctx.beginPath();ctx.arc(112,112,r,0,Math.PI*2);ctx.stroke()}
 ctx.restore()
}
function choiceSync(group,value){for(const node of group.querySelectorAll('[data-value]'))node.setAttribute('aria-pressed',String(node.dataset.value===value))}
function profileHero(profile){
 const hero=document.createElement('section');
 hero.className='identity';
 hero.dataset.banner=knownBanner(profile.banner);
 const cover=document.createElement('div');cover.className='identity-cover';
 const avatar=document.createElement('div');avatar.className='identity-avatar';
 avatar.textContent=profile.nick.slice(0,2).toUpperCase();
 if(profile.avatar?.startsWith('data:image/jpeg;base64,')){
  const image=new Image();image.alt='Аватар '+profile.nick;image.src=profile.avatar;
  image.onerror=()=>image.remove();avatar.append(image);
 }
 const role=paragraph(profile.role==='admin'?'Администратор':'Автор','identity-role');
 const name=document.createElement('h3');name.textContent='@'+profile.nick;
 hero.append(cover,avatar,name);
 if(profile.display_name&&profile.display_name!==profile.nick)hero.append(paragraph(profile.display_name,'identity-handle'));
 hero.append(role);
 if(profile.bio)hero.append(paragraph(profile.bio,'identity-bio'));
 return hero
}
function editProfile(profile){
 const body=dialog('Настроить профиль'),draft={...profile,banner:knownBanner(profile.banner)};
 const preview=document.createElement('div'),form=document.createElement('form');preview.className='profile-preview';form.className='form profile-form';
 const redraw=()=>preview.replaceChildren(profileHero(draft));
 form.innerHTML='<label>Имя в профиле<input name="display" maxlength="32" placeholder="Как тебя называть?"></label><label>О себе<textarea name="bio" rows="3" maxlength="190" placeholder="В какие игры играешь? Что создаёшь?"></textarea></label><label>Аватар<input type="file" name="photo" accept="image/png,image/jpeg,image/webp"></label>';
 const {display,bio,photo}=form.elements;
 display.value=draft.display_name;bio.value=draft.bio;
 display.oninput=()=>{draft.display_name=display.value;redraw()};
 bio.oninput=()=>{draft.bio=bio.value;redraw()};
 const crop=document.createElement('fieldset');
 crop.className='avatar-crop';crop.hidden=true;
 crop.innerHTML='<legend>Кадрирование фото</legend><canvas class="crop-preview" width="112" height="112" aria-label="Предпросмотр аватара"></canvas><label>Масштаб<input name="zoom" type="range" min="100" max="300" value="100"></label><label>По горизонтали<input name="panX" type="range" min="0" max="100" value="50"></label><label>По вертикали<input name="panY" type="range" min="0" max="100" value="50"></label><input type="hidden" name="tone" value="none"><input type="hidden" name="rim" value=""><label>Поворот<input name="spin" type="range" min="-35" max="35" value="0"></label><label>Яркость<input name="light" type="range" min="60" max="150" value="100"></label>';
 const toneGroup=document.createElement('div');toneGroup.className='choice-block';
 toneGroup.append(Object.assign(document.createElement('span'),{textContent:'Тон'}));
 const tones=document.createElement('div');tones.className='choice-pills';tones.setAttribute('role','radiogroup');tones.setAttribute('aria-label','Тон');
 for(const [value,label] of avatarTones){
  const pill=button(label,()=>{form.elements.tone.value=value;choiceSync(tones,value);crop.oninput?.()},'tone-pill');
  pill.dataset.value=value;pill.setAttribute('aria-pressed',String(value==='none'));tones.append(pill)
 }
 toneGroup.append(tones);
 const frameGroup=document.createElement('div');frameGroup.className='choice-block';
 frameGroup.append(Object.assign(document.createElement('span'),{textContent:'Рамка'}));
 const frames=document.createElement('div');frames.className='frame-swatches';frames.setAttribute('role','radiogroup');frames.setAttribute('aria-label','Рамка');
 for(const [value,label,color,style] of avatarFrames){
  const swatch=button('',()=>{form.elements.rim.value=value;choiceSync(frames,value);crop.oninput?.()},'frame-swatch');
  swatch.dataset.value=value;swatch.dataset.rim=value;if(style)swatch.dataset.style=style;
  swatch.title=label;swatch.setAttribute('aria-label',label);swatch.setAttribute('aria-pressed',String(value===''));
  swatch.style.setProperty('--rim-color',color);swatch.append(document.createElement('i'));frames.append(swatch)
 }
 frameGroup.append(frames);
 crop.insertBefore(toneGroup,crop.querySelector('[name=spin]').closest('label'));
 crop.insertBefore(frameGroup,crop.querySelector('[name=spin]').closest('label'));
 const remove=button('Убрать фото',()=>{crop.hidden=true;crop.oninput=null;photo.value='';draft.avatar='';redraw();remove.hidden=true},'text-link');
 remove.hidden=!draft.avatar;
 const warning=paragraph('','form-error');
 photo.onchange=async()=>{
  const file=photo.files[0];if(!file)return;
  warning.textContent='';
  const submit=form.querySelector('[type=submit]');submit.disabled=true;
  photo.disabled=true;remove.disabled=true;
  try{
   if(file.size>8*1024*1024||!['image/png','image/jpeg','image/webp'].includes(file.type))throw Error();
   const bitmap=await createImageBitmap(file);
   const source=document.createElement('canvas'),scale=Math.min(1,1536/Math.max(bitmap.width,bitmap.height));
   source.width=Math.max(1,Math.round(bitmap.width*scale));source.height=Math.max(1,Math.round(bitmap.height*scale));
   source.getContext('2d').drawImage(bitmap,0,0,source.width,source.height);bitmap.close();
   const canvas=document.createElement('canvas');canvas.width=canvas.height=224;
   const ctx=canvas.getContext('2d'),previewCtx=crop.querySelector('.crop-preview').getContext('2d'),{zoom,panX,panY,tone,rim,spin,light}=form.elements;
   zoom.value=100;panX.value=panY.value=50;tone.value='none';rim.value='';spin.value=0;light.value=100;
   choiceSync(tones,'none');choiceSync(frames,'');
   crop.oninput=()=>{
    const size=Math.min(source.width,source.height)*100/zoom.value;
    ctx.fillStyle='#26253b';ctx.fillRect(0,0,224,224);
    ctx.save();ctx.filter=(tone.value==='none'?'':tone.value+' ')+'brightness('+light.value+'%)';
    ctx.translate(112,112);ctx.rotate(spin.value*Math.PI/180);ctx.translate(-112,-112);
    ctx.drawImage(source,(source.width-size)*panX.value/100,(source.height-size)*panY.value/100,size,size,0,0,224,224);
    ctx.restore();
    paintAvatarRim(ctx,rim.value);
    previewCtx.clearRect(0,0,112,112);previewCtx.drawImage(canvas,0,0,112,112);
    draft.avatar=canvas.toDataURL('image/jpeg',.84);redraw()
   };
   crop.hidden=false;crop.oninput();remove.hidden=false
  }catch{warning.textContent='Выбери PNG, JPEG или WebP до 8 МБ.'}
  finally{submit.disabled=false;photo.disabled=false;remove.disabled=false;photo.value=''}
 };
 const colors=document.createElement('div');colors.className='profile-colors';colors.setAttribute('role','radiogroup');colors.setAttribute('aria-label','Баннер профиля');
 for(const [key,label] of Object.entries(banners)){
  const option=button('',()=>{
   draft.banner=key;
   for(const node of colors.children)node.setAttribute('aria-pressed',String(node===option));
   redraw()
  },'banner-option');
  const caption=document.createElement('span');caption.textContent=label;option.append(caption);
  option.dataset.banner=key;option.setAttribute('aria-label',label);option.setAttribute('aria-pressed',String(key===draft.banner));colors.append(option)
 }
 form.prepend(paragraph('Баннер профиля'),colors);
 const initials=button('Создать аватар с инициалами',()=>{
   const field=document.createElement('canvas');field.width=field.height=320;const ctx=field.getContext('2d');
   const bg=ctx.createLinearGradient(20,0,240,290);
   bg.addColorStop(0,bannerInk[draft.banner]||'#72543c');bg.addColorStop(1,'#080c19');
   ctx.fillStyle=bg;ctx.fillRect(0,0,320,320);ctx.fillStyle='#fffcf4';ctx.font='bold 112px Segoe UI';ctx.textAlign='center';ctx.textBaseline='middle';
   ctx.fillText(Array.from(draft.display_name.trim()||draft.nick).slice(0,2).join('').toUpperCase(),160,155,220);
   field.toBlob(blob=>{if(blob&&form.isConnected){const files=new DataTransfer();files.items.add(new File([blob],'avatar.png',{type:'image/png'}));photo.files=files.files;photo.onchange()}});
 },'button outline');
 form.append(initials,crop,remove,warning,paragraph('Профиль виден всем. Не указывай телефон, адрес или другие личные данные.'));
 submitForm(form,async()=>{
  await rpc('save_orbiz_profile',{p_token:sessionToken(),p_display_name:draft.display_name.trim(),p_bio:draft.bio.trim(),p_banner:knownBanner(draft.banner),p_avatar:draft.avatar});
  if(form.isConnected){toast('Профиль обновлён');openProfile(profile.nick)}
 },'Сохранить профиль');
 form.append(button('Отмена',()=>openProfile(profile.nick),'text-link'));
 body.append(preview,form);redraw()
}
function blockControl(entry,back){
 const block=!entry.blocked;
 return button(block?'Заблокировать':'Разблокировать',()=>{
  const body=dialog((block?'Заблокировать':'Разблокировать')+' @'+entry.nick+'?');
  const form=document.createElement('form');form.className='form';
  form.append(paragraph(block?'Все сеансы завершатся. Автор не сможет войти и публиковать. Уже опубликованные работы останутся в каталоге.':'Автор снова сможет войти с прежним паролем. Потребуется новый вход.'));
  submitForm(form,async()=>{
   await rpc('admin_set_blocked',{p_token:sessionToken(),p_nick:entry.nick,p_blocked:block});
   toast(block?'Аккаунт заблокирован':'Блокировка снята');
   if(form.isConnected)openAdminMembers(entry.nick)
  },block?'Подтвердить блокировку':'Снять блокировку');
  form.append(button('Отмена',back,'button outline'));body.append(form)
 },block?'button danger':'button outline')
}
function findProfile(){
 const body=dialog('Найти профиль'),form=document.createElement('form');form.className='form';
 form.innerHTML='<label>Ник Orbiz<input name="nick" placeholder="@ник" maxlength="25" required></label>';
 submitForm(form,data=>openProfile(data.get('nick').trim().replace(/^@/,'')),'Открыть профиль');
 body.append(form)
}
async function openProfile(nick){
 const body=dialog('Профиль Orbiz'),loading=paragraph('Загрузка профиля…');
 body.append(loading);
 try{
  const {profile}=await rpc('profile',{p_nick:nick});
  if(!loading.isConnected)return;
  const url=new URL('./',location.href);url.searchParams.set('profile',profile.nick);
  const copy=button('Скопировать ссылку',async()=>{
   try{await navigator.clipboard.writeText(url.href);toast('Ссылка скопирована')}
   catch{const input=document.createElement('input');input.value=url.href;input.readOnly=true;copy.after(input);input.select()}
  });
  const actions=actionRow(copy);
  if(user?.nick===profile.nick&&Object.hasOwn(profile,'banner'))actions.prepend(button('Изменить профиль',()=>editProfile(profile),'button primary'));
  if(user?.role==='admin'&&profile.role==='author')actions.append(blockControl(profile,()=>openProfile(profile.nick)));
  const list=document.createElement('div');list.className='profile-list';
  if(user?.nick===profile.nick&&user.role!=='admin')actions.append(button('Удалить аккаунт',deleteAccountForm,'button danger'));
  body.replaceChildren(profileHero(profile),actions,list);
  if(user?.nick===profile.nick&&!Object.hasOwn(profile,'banner'))actions.after(paragraph('Настройка аватара и описания откроется после обновления базы Orbiz.'));
  while(catalogLoading)await currentCatalog;
  if(!list.isConnected)return;
  const works=items.filter(i=>i.uploaded&&i.author===profile.nick);
  const stats=document.createElement('div');stats.className='identity-stats';
  stats.append(paragraph('Работы · '+works.length),paragraph('Оценки · '+works.reduce((sum,w)=>sum+(w.stars||0),0)));
  if(profile.joined)stats.append(paragraph('В Orbiz с '+profile.joined.split('-').reverse().join('.')));
  list.append(stats);
  if(!works.length)list.append(paragraph(serverReady?'Публикаций пока нет.':'Не удалось загрузить публикации.'));
  for(const item of works){
   const row=button('',()=>detail(item,'catalog',()=>openProfile(nick)),'identity-work');
   const thumb=document.createElement('div');artView(thumb,item);
   row.append(thumb,paragraph(item.title,'work-title'),paragraph(names[item.kind],'tag'));list.append(row)
  }
 }catch(error){if(loading.isConnected)loading.textContent=error.message}
}
const dateTime=new Intl.DateTimeFormat('ru',{dateStyle:'medium',timeStyle:'short'});
function eventRows(body,events,staff){
 if(!events.length){body.append(paragraph(staff?'В истории пока нет действий.':'Сообщений пока нет.'));return}
 for(const event of events){
  const row=document.createElement('article');row.className='event-row';
  const header=document.createElement('h3');header.textContent=event.title+' · '+stateLabel[event.action];
  if(!staff&&!event.read_at)row.classList.add('unread');
  row.append(header,paragraph((staff?event.moderator+' · ':'')+dateTime.format(event.created*1000)));
  if(event.reason)row.append(paragraph(event.reason,'description'));
  if(!staff)row.append(button('Убрать из сообщений',async e=>{
   const trigger=e.currentTarget;trigger.disabled=true;
   try{await request('messages/'+event.id+'/dismiss',{});refreshSummary();if(row.isConnected)openMessages()}
   catch(error){row.append(paragraph(error.message,'form-error'));trigger.disabled=false}
  }));
  body.append(row);
 }
}
async function openMessages(){
 const body=dialog('Сообщения');body.append(paragraph('Загрузка…'));
 try{
  const [{items},mail]=await Promise.all([request('messages'),socialCall('inbox')]);
  if($('dialogTitle').textContent!=='Сообщения')return;
  const section=document.createElement('div');section.id='mailRows';
  body.replaceChildren(actionRow(button('Обновить',openMessages)),alertControls(),section);renderInbox(section,mail);
  if(items.length)eventRows(body,items,false);
  else{const empty=paragraph('Сообщений пока нет.');empty.id='mailEmpty';empty.hidden=!!section.children.length;body.append(empty)}
  if(items.some(event=>!event.read_at))body.prepend(button('Отметить прочитанными',async e=>{
   const trigger=e.currentTarget;trigger.disabled=true;
   try{await request('messages/read',{});refreshSummary();openMessages()}
   catch(error){body.append(paragraph(error.message,'form-error'));trigger.disabled=false}
  }));
 }catch(error){if($('dialogTitle').textContent==='Сообщения')body.replaceChildren(paragraph(error.message,'form-error'))}
}
async function openHistory(){
 const body=dialog('История модерации');body.append(paragraph('Загрузка…'));
 try{const {items}=await request('history');if($('dialogTitle').textContent!=='История модерации')return;body.replaceChildren(actionRow(button('Админка',openQueue),button('Все работы',openAdminAssets)));eventRows(body,items,true);if(items.length)body.append(button('Очистить историю навсегда',clearHistory,'button danger'))}
 catch(error){if($('dialogTitle').textContent==='История модерации')body.replaceChildren(paragraph(error.message,'form-error'))}
}
function clearHistory(){
 const body=dialog('Очистить историю навсегда?');
 body.append(paragraph('Все записи о действиях администраторов будут удалены без возможности восстановления. Статусы работ и сообщения авторов сохранятся.'));
 const form=document.createElement('form');form.className='form';
 form.innerHTML='<label>Введите ОЧИСТИТЬ<input name="confirm" required autocomplete="off"></label>';
 submitForm(form,async data=>{
  const result=await request('history/clear',{confirm:data.get('confirm')});
  await openHistory();toast('Удалено записей: '+result.deleted);
 },'Удалить историю');
 body.append(form,button('Отмена',openHistory,'text-link'));
}
const reportKinds={copyright:'Авторские права',privacy:'Чужие данные или изображение',school:'Неподходящий контент',other:'Другое'};
function reportForm(item){
 if(!user){nextAfterAuth=()=>reportForm(item);signForm();return}
 const body=dialog('Жалоба · '+item.title);
 body.append(paragraph('Опишите, что именно нарушает правила. Если речь о чужой работе, укажите ссылку на оригинал. Не добавляйте паспортные данные, телефоны или пароли.'));
 const form=document.createElement('form');form.className='form';
 form.innerHTML='<label>Категория<select name="category">'+Object.entries(reportKinds).map(([v,n])=>'<option value="'+v+'">'+n+'</option>').join('')+'</select></label><label>Описание<textarea name="details" minlength="8" maxlength="1000" rows="4" required></textarea></label>';
 submitForm(form,async data=>{
  await request('report/'+item.id,Object.fromEntries(data));
  $('dialog').close();toast('Жалоба отправлена на проверку');
 },'Отправить жалобу');
 body.append(form)
}
async function openReports(){
 const body=dialog('Жалобы на каталог');body.append(paragraph('Загрузка…'));
 try{
  const {items:reports}=await request('reports');
  if($('dialogTitle').textContent!=='Жалобы на каталог')return;
  body.replaceChildren(actionRow(button('Админка',openQueue),button('Все работы',openAdminAssets)));
  if(!reports.length)body.append(paragraph('Жалоб пока нет.'));
  for(const entry of reports){
   const row=document.createElement('article');row.className='event-row';
   const title=document.createElement('h3');title.textContent=entry.title+' · '+reportKinds[entry.category];
   row.append(title,paragraph(entry.details,'description'),paragraph(entry.resolved_at?'Рассмотрел: '+entry.moderator:dateTime.format(entry.created*1000)));
   if(!entry.resolved_at){
    const item=items.find(a=>a.id===entry.asset_id);
    const actions=actionRow(button('Отметить рассмотренной',async e=>{
     const trigger=e.currentTarget;trigger.disabled=true;
     try{await request('reports/'+entry.id+'/resolve',{});refreshSummary();openReports()}
     catch(error){row.append(paragraph(error.message,'form-error'));trigger.disabled=false}
    }));
    if(item)actions.prepend(button('Открыть работу',()=>detail(item,'admin')),button('Снять по жалобе',()=>moderate(item,'removed','reports'),'button danger'));
    row.append(actions);
   }
   body.append(row);
  }
 }catch(error){if($('dialogTitle').textContent==='Жалобы на каталог')body.replaceChildren(paragraph(error.message,'form-error'))}
}
function account(){
 if(!user){nextAfterAuth=null;signForm();return}
 const body=dialog(user.nick);
 body.classList.add('account-unified');body.append(button('Друзья',openFriends,'button outline','user'),button('Мой профиль',()=>openProfile(user.nick),'button outline','user'),button('Мои публикации',openMine,'button outline','library'),button('Сообщения',openMessages,'button outline','mail'),button('Загрузить ассет',uploadForm,'button primary','upload'));
  if(user.role==='admin'){
   const made=document.createElement('div');
   body.append(button('Панель администратора',openQueue,'button outline','shield'),button('Создать код администратора',async e=>{
    const trigger=e.currentTarget;trigger.disabled=true;
    try{const {code}=await request('invite',{role:'admin'});made.append(codeCard(code,'Код администратора. Срабатывает один раз.'))}
    catch(error){made.append(paragraph(error.message,'form-error'))}
    trigger.disabled=false;
   },'button outline','shield'),made);
  }
 body.append(button('Выйти',async()=>{try{await request('logout',{});user=null;renderAccount();refreshCatalog();$('dialog').close()}catch(error){body.append(paragraph(error.message,'form-error'))}}))
 if(user.role!=='admin')body.append(button('Удалить аккаунт',deleteAccountForm,'button danger'))
}
function signedOut(message){saveToken('');user=null;renderAccount();refreshCatalog();$('dialog').close();toast(message)}
function deleteAccountForm(){
 const body=dialog('Удалить аккаунт @'+user.nick+'?'),form=document.createElement('form');form.className='form';
 form.append(paragraph('Аккаунт, профиль, публикации, загруженные файлы, закладки, друзья и сообщения будут удалены без возможности восстановления.'));
 form.insertAdjacentHTML('beforeend','<label>Ваш ник для подтверждения<input name="confirm" autocomplete="off" maxlength="24" required></label><label>Пароль<input name="password" type="password" autocomplete="current-password" maxlength="120" required></label>');
 submitForm(form,async data=>{
  if(String(data.get('confirm')).trim().toLowerCase()!==user.nick.toLowerCase())throw Error('Ник не совпадает.');
  await edge('delete_account',{password:data.get('password'),confirm:data.get('confirm')});
  signedOut('Аккаунт удалён');
 },'Удалить навсегда');
 form.querySelector('button[type=submit]').className='button danger';
 form.append(button('Отмена',account,'button outline'));body.append(form);form.elements.confirm.focus()
}
function adminRegistration(){
 const box=document.createElement('form');box.className='form admin-registration';
 box.innerHTML='<label>Свободные места без приглашения<input name="slots" type="number" min="0" max="10000" step="1" required></label>';
 const status=paragraph('Загрузка…');status.setAttribute('role','status');box.prepend(status);
 const apply=({slots})=>{box.elements.slots.value=slots;status.textContent=slots>0?'Открыта регистрация без кода, осталось мест: '+slots+'.':'Регистрация только по коду приглашения.'};
 rpc('admin_registration',{p_token:sessionToken()}).then(apply,error=>{status.textContent=error.message});
 submitForm(box,async data=>{
  apply(await rpc('admin_registration',{p_token:sessionToken(),p_slots:Number(data.get('slots'))}));
  box.querySelector('button[type=submit]').disabled=false;toast('Сохранено')
 },'Сохранить места');
 return box
}
const megabytes=n=>(n/1048576).toFixed(n<10485760?1:0)+' МБ';
function quotaControl(entry,back){
 return button('Квота',()=>{
  const body=dialog('Квота @'+entry.nick),form=document.createElement('form');form.className='form';
  form.append(paragraph('Занято '+megabytes(entry.used)+' из '+megabytes(entry.quota)+'. Пустое поле вернёт квоту по умолчанию.'));
  form.insertAdjacentHTML('beforeend','<label>Квота, МБ<input name="mb" type="number" min="0" max="10240" step="1"></label>');
  if(entry.custom_quota)form.elements.mb.value=Math.round(entry.quota/1048576);
  submitForm(form,async data=>{
   const mb=String(data.get('mb')).trim();
   await rpc('admin_set_quota',{p_token:sessionToken(),p_nick:entry.nick,p_mb:mb===''?null:Number(mb)});
   toast('Квота сохранена');back()
  },'Сохранить');
  form.append(button('Отмена',back,'button outline'));body.append(form)
 })
}
function deleteMemberControl(entry,back){
 return button('Удалить',()=>{
  const body=dialog('Удалить @'+entry.nick+'?'),form=document.createElement('form');form.className='form';
  form.append(paragraph('Аккаунт, публикации, файлы, закладки и связи будут удалены без возможности восстановления. Если нужно только закрыть доступ, используйте блокировку.'));
  form.insertAdjacentHTML('beforeend','<label>Ник для подтверждения<input name="confirm" autocomplete="off" maxlength="24" required></label>');
  submitForm(form,async data=>{
   if(String(data.get('confirm')).trim().toLowerCase()!==entry.nick.toLowerCase())throw Error('Ник не совпадает.');
   await edge('admin_delete_user',{nick:entry.nick});
   toast('Аккаунт удалён');back()
  },'Удалить навсегда');
  form.querySelector('button[type=submit]').className='button danger';
  form.append(button('Отмена',back,'button outline'));body.append(form);form.elements.confirm.focus()
 },'button danger')
}
async function uploadBudget(){
 const params={p_token:sessionToken()};

 const added=await rpc('orbiz_file_limits',params).catch(()=>null);
 return added||rpc('my_assets',params)
}
async function checkUploadBudget(file){
 const {quota,used,count,max_files}=await uploadBudget();
 if(Number.isFinite(quota)&&used+file.size>quota)throw Error('Недостаточно места. Доступно '+megabytes(Math.max(0,quota-used))+'.');
 if(Number.isFinite(max_files)&&count>=max_files)throw Error('Достигнут лимит файлов — '+max_files+'.')
}
function quotaDefaults(){
 const box=document.createElement('details');box.className='admin-registration';
 const title=document.createElement('summary');title.textContent='Общие квоты';box.append(title);
 const form=document.createElement('form');form.className='form';
 const state=paragraph('');form.append(state);box.append(form);
 box.ontoggle=async()=>{
  if(!box.open||form.elements.mb)return;
  state.textContent='Загрузка…';
  try{
   const info=await rpc('orbiz_file_limits',{p_token:sessionToken()});
   if(!box.open||form.elements.mb)return;
   state.textContent='Количество файлов действует для всех, объём — для авторов. Персональная квота в МБ имеет приоритет. Пустое число файлов снимает ограничение.';
   form.insertAdjacentHTML('beforeend','<label>МБ на автора<input name="mb" type="number" min="0" max="10240" required></label><label>Файлов на пользователя<input name="filesLimit" type="number" min="0" max="100000"></label>');
   form.elements.mb.value=info.default_mb;form.elements.filesLimit.value=info.max_files??'';
   submitForm(form,async data=>{
    await rpc('orbiz_set_limits',{p_token:sessionToken(),p_mb:Number(data.get('mb')),p_files:data.get('filesLimit')===''?null:Number(data.get('filesLimit'))});
    toast('Общие квоты сохранены');openQueue()
   },'Сохранить квоты')
  }catch(e){state.textContent='Общие квоты недоступны. Проверьте подключение и обновление базы. Индивидуальные квоты доступны в разделе «Аккаунты».'}
 };
 return box
}
$('account').onclick=account;$('uploadHero').onclick=uploadForm;$('moderate').onclick=openQueue;
$('appearanceButton').onclick=openAppearance;$('appearanceFooter').onclick=openAppearance;
$('uploadProject').onclick=()=>uploadForm('project');
$('messageButton').onclick=openMessages;
$('register').onclick=()=>signForm(true);
$('navCatalog').onclick=()=>libraryUI.go('home');
function syncReel(){
 const rail=$('games');
 if(!rail.clientWidth)return;
 const max=rail.scrollWidth-rail.clientWidth;
 $('prevGame').hidden=$('nextGame').hidden=max<2;
 $('prevGame').disabled=rail.scrollLeft<2;
 $('nextGame').disabled=rail.scrollLeft>=max-2;
}
function slideGames(direction){
 const rail=$('games'),first=rail.children[0],second=rail.children[1];
 if(second)rail.scrollBy({left:direction*(second.offsetLeft-first.offsetLeft),behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
}
$('prevGame').onclick=()=>slideGames(-1);
$('nextGame').onclick=()=>slideGames(1);
$('games').addEventListener('scroll',syncReel,{passive:true});
window.addEventListener('resize',syncReel);
$('pickAll').onclick=$('allGames').onclick=()=>libraryUI.go('projects');
$('close').onclick=()=>$('dialog').close();
$('dialog').addEventListener('close',()=>{
 if($('dialog').open)return;
 detailMedia?.abort();detailMedia=null;
 if(returnFromRules){returnFromRules();return}
 if(cancelAuth){const restore=cancelAuth;cancelAuth=nextAfterAuth=null;restore();return}
 nextAfterAuth=null;
 const url=new URL(location.href);
 if(url.searchParams.has('profile')){url.searchParams.delete('profile');history.replaceState(null,'',url)}
});
$('search').setAttribute('aria-keyshortcuts','/')
document.addEventListener('keydown',e=>{
 if(e.ctrlKey||e.altKey||e.metaKey||e.repeat||document.querySelector('dialog[open]'))return
 if(e.key==='Escape'&&e.target===$('search')){e.preventDefault();$('clearSearch').click();return}
 if(e.code!=='Slash'||e.target.closest?.('input,textarea,select,[contenteditable=true]'))return
 e.preventDefault();$('search').focus();$('search').select()
})
$('search').oninput=()=>{catalogChanged();window.scrollTo({top:0,behavior:'instant'})};$('sort').onchange=catalogChanged;
$('clearSearch').onclick=()=>{$('search').value='';catalogChanged();$('search').focus()};
$('more').onclick=()=>{const previous=shown;shown+=pageSize;renderCatalog();$('cards').children[previous]?.querySelector('.preview')?.focus()};
window.addEventListener('popstate',()=>{readCatalogLocation();renderCatalog()});
$('privacy').onclick=()=>{const body=dialog('Конфиденциальность');
 body.append(paragraph('Для аккаунта библиотека хранит ник, защищённый хеш пароля и роль. Ключ входа хранится в браузере до выхода или истечения сессии. Сервер ограничивает число неудачных попыток входа.'),paragraph('Ник, имя, аватар, описание профиля и публикации видны всем. При снятии работы с публикации автор увидит причину в сообщениях.'),paragraph('Настройки оформления сохраняются в браузере.'),paragraph('Для удаления тестового аккаунта или работы обратитесь к администратору.'))};
function rules(back){
 const body=dialog('Правила публикации'),list=document.createElement('ol');list.className='rules-list';
 for(const [text,links] of [
  ['Загружайте свои спрайты и другие ассеты, материалы из общественного достояния или работы, для распространения которых у вас есть разрешение. Это относится и к перерисовкам игровых персонажей, чужим текстурам и логотипам.',[['ГК РФ, ст. 1229','https://www.consultant.ru/document/cons_doc_LAW_64629/98ad2641f95945c4b7956150260564c8b44028d9/'],['ст. 1259','https://www.consultant.ru/document/Cons_doc_LAW_64629/be05678dc42ddc67aae5be9ba9beebd367fb9a3f/']]],
  ['Выбирайте только ту лицензию, которую вправе предоставить. Для чужих материалов указывайте автора, ссылку на источник, исходную лицензию и изменения, если этого требуют её условия. При загрузке вы разрешаете Orbiz хранить файл, показывать превью и выдавать файл для скачивания при публикации.',[['ГК РФ, ст. 1286.1','https://www.consultant.ru/document/Cons_doc_LAW_64629/e0c0d28fc67b7998751c3a7f98f6be9dfb789911/']]],
  ['Школьный каталог принимает вымышленных персонажей. Не выкладывайте фото, портреты узнаваемых людей и чужие личные данные в файлах, названиях и описаниях.',[['ГК РФ, ст. 152.1','https://www.consultant.ru/document/cons_doc_LAW_5142/14c6c3902cffa17ab26d330b2fd4fae28e5cd059/'],['152-ФЗ','https://mintrud.gov.ru/docs/laws/130']]],
  ['Публикуйте работы, подходящие школьной аудитории. Каталог отклоняет, в частности, порнографию, натуралистичное насилие, нецензурную брань, пропаганду наркотиков и призывы к опасным действиям.',[['436-ФЗ, ст. 5','https://www.consultant.ru/document/cons_doc_LAW_108808/9083b03e61777d3fe172fb3ef707a10e10688262/']]],
  ['Укажите название, категорию и описание работы. Для спрайтов и фонов подходят PNG, WebP и JPEG, для 3D-моделей — GLB. Максимальный размер файла — 8 МБ.',[]],
  ['Запрещено публиковать копии с читами, обходом правил или нечестным преимуществом, в том числе через блоки. Авторское продолжение с собственными уровнями и механиками разрешено при соблюдении лицензии оригинала.'],
  ['Если нашли нарушение, откройте карточку и нажмите «Пожаловаться». Укажите, что именно нарушено, и по возможности добавьте ссылку на оригинал. Модератор может снять работу с публикации. Причина отклонения или снятия появится у автора в «Сообщениях».',[]]
 ]){const li=document.createElement('li');li.textContent=text;if(links.length){
  const refs=document.createElement('div');refs.className='rule-links';
  for(const [name,url] of links){const link=anchor(name,url,undefined,'text-link');refs.append(link)}
  li.append(refs);
 }list.append(li)}
 body.append(list);if(back)body.append(button('Вернуться к загрузке',back));
}
$('rules').onclick=()=>{location.hash='rules';rules()};
$('modelGuide').onclick=()=>{
 const body=dialog('Как сделать 3D-модель'),guide=document.createElement('div');guide.className='model-guide';
 guide.innerHTML='<ol><li><strong>Соберите форму в Blender.</strong> Для первого ассета попробуйте ящик, фонарь или дерево из нескольких кубов и цилиндров. Добавьте цвета во вкладке материалов.</li><li><strong>Экспортируйте GLB.</strong> Выделите объекты модели, откройте File → Export → glTF 2.0, выберите glTF Binary (.glb) и отметьте Selected Objects. Файл для Library должен быть до 8 МБ.</li><li><strong>Отправьте работу в Library.</strong> Войдите по нику и паролю, нажмите «Загрузить ассет», выберите «3D-модель» и лицензию. Работа появится в каталоге после проверки.</li></ol>';
 const docs=anchor('Руководство Blender','https://docs.blender.org/manual/en/latest/addons/scene_gltf2.html','external');
 body.append(guide,paragraph('В карточке опубликованной модели нажмите «Добавить в Engine», чтобы импортировать GLB на сцену.'),actionRow(docs,button('Загрузить модель',()=>uploadForm('model'),'button primary','upload')));
};



$('findProfile').onclick=findProfile;
libraryUI.init();readCatalogLocation();renderCatalog();refreshCatalog();
window.addEventListener('pageshow',e=>{if(e.persisted&&!$('welcome').hidden)renderCatalog()});
document.addEventListener('visibilitychange',()=>{
 if(!document.hidden&&!$('welcome').hidden){
  const shown=items.filter(i=>!archivedExamples.has(i.id));
  showcase(shown.filter(i=>i.kind==='project'),shown.length);
 }
});
function openEntryLink(){
 if(location.hash==='#biscuit'){const game=items.find(a=>a.id==='example-biscuit');if(game)detail(game);return}
 if(location.hash==='#crew'){history.replaceState(null,'',location.pathname+location.search);return}
 if(location.hash==='#fpv'){const game=items.find(a=>a.id==='example-district');if(game)detail(game);return}
 if(location.hash==='#below'){const game=items.find(a=>a.id==='example-below');if(game)detail(game);return}
 if(location.hash==='#hornli'){const game=items.find(a=>a.id==='example-hornli');if(game)detail(game);return}
 if(location.hash==='#matterhorn'){const game=items.find(a=>a.id==='example-hornli');if(game)detail(game);return}
 const profile=new URLSearchParams(location.search).get('profile');
 if(profile!==null){openProfile(profile);return}
 if(['#models','#projects'].includes(location.hash)){readCatalogLocation();renderCatalog();$('catalog').scrollIntoView();return}
 if(location.hash==='#rules'){rules();return}
 if(location.hash==='#login'){if(user)account();else signForm();return}
 if(location.hash!=='#register')return;
 if(user?.role==='admin')openQueue();
 else if(user)toast('Выйдите из текущего аккаунта, чтобы использовать новый код.');
 else signForm(true);
}
window.addEventListener('hashchange',openEntryLink);
request('me').then(res=>{user=res.user;renderAccount()}).catch(()=>{}).finally(openEntryLink);

async function reviewQueue(){
 const body=dialog('На проверке'),list=document.createElement('div')
 body.append(button('К админке',openQueue),list)
 const call=(action,data={})=>rpc('orbiz_review',{p_token:sessionToken(),p_action:action,p_data:data})
 try{
  const items=await call('list')
  if(!items.length)list.append(paragraph('Нет новых работ'))
  for(const a of items){
   const item=fromAsset(a),card=document.createElement('article')
   card.append(paragraph(item.title+' · '+a.author+' · '+item.ext),paragraph(item.description))
   const act=async action=>{
    const reason=action==='reject'?prompt('Причина отклонения'):''
    if(action==='reject'&&!reason?.trim())return
    try{await call(action,{id:a.id,reason});card.remove();refreshCatalog();refreshSummary()}catch(err){toast(err.message)}
   }
   const preview=button(item.kind==='project'?'Играть в окне':'Просмотреть',()=>{
    if(item.kind==='project'){
     const url=new URL(engineBase);url.search=new URLSearchParams({play:1,launch:'review',review:item.download})
     openStage(url,item.title)
    }else{const view=dialog(item.title),host=document.createElement('div');host.className='detail-preview';view.append(host,button('К проверке',reviewQueue));artView(host,item);if(item.kind==='model'&&!item.downloadOnly)addModelViewer(host,item)}
   })
   card.append(actionRow(preview,button('Одобрить',()=>act('approve'),'button primary'),button('Отклонить',()=>act('reject'))))
   list.append(card)
  }
 }catch(e){list.textContent=e.message}
}
