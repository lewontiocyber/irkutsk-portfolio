'use strict';

let projectDB;
const imageCache=new Map();
function openProjectDB(){
  return new Promise((resolve,reject)=>{
    const request=indexedDB.open('orbiz-studio',1);
    request.onupgradeneeded=()=>request.result.createObjectStore('studio');
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
    request.onblocked=()=>reject(Error('Хранилище занято'));
  });
}
function readProjects(){
  return new Promise((resolve,reject)=>{
    const request=projectDB.transaction('studio').objectStore('studio').get('projects');
    request.onsuccess=()=>resolve(request.result);
    request.onerror=()=>reject(request.error);
  });
}
let lastWrite=0;
const removedProjects=new Set();
function mergeSavedProjects(stored,current,project,deleted){
 const projects={...(stored?.projects||{})};
 for(const id of deleted)delete projects[id];
 projects[current]=project;
 return {current,projects};
}
function storeProjects(state){
  const write=++lastWrite;
  const {current}=state,project=state.projects[current],deleted=[...removedProjects];
  const finish=ok=>{
    if(ok)for(const id of deleted)removedProjects.delete(id);
    if(write!==lastWrite)return;
    $('saveState').textContent=ok?'Сохранено':'В памяти вкладки';
    $('saveState').title=ok?'Проект сохранён в этом браузере':'Скачайте проект через меню «Файл»';
  };
  if(projectDB){
    try{
      const tx=projectDB.transaction('studio','readwrite');
      const store=tx.objectStore('studio'),read=store.get('projects');
      read.onsuccess=()=>store.put(mergeSavedProjects(read.result||state,current,project,deleted),'projects');
      tx.oncomplete=()=>finish(true);
      tx.onabort=()=>finish(false);
    }catch{finish(false)}
    return;
  }
  try{const latest=JSON.parse(localStorage.getItem(saveKey)||'null');
    localStorage.setItem(saveKey,JSON.stringify(mergeSavedProjects(latest||state,current,project,deleted)));finish(true)}catch{finish(false)}
}
async function bootStudio(){
  const tide=new URLSearchParams(location.search).get('example')==='below';
  if(remotePlayer&&!tide){
    const id=new URLSearchParams(location.search).get('library');
    try{
     const preview=new URLSearchParams(location.search).get('review')
     if(preview){
      const config=await orbizLoadConfig(),target=new URL(preview)
      if(target.origin!==new URL(config.supabaseUrl).origin||!target.pathname.startsWith('/storage/v1/object/public/'))throw Error('Неизвестный адрес проекта')
      const response=await fetch(target);if(!response.ok)throw Error('Не удалось загрузить проект')
      p=validated(await response.json())
     }else p=trimProjectMedia(await fetchLibraryProject(await libraryEndpoint(id)));selected=p.sprites[0]?.id;}catch(error){$('playerError').textContent=error.message;$('playerError').hidden=false;$('run').disabled=true;}
  }
  try{
    if(!playingFile)projectDB=await openProjectDB();
    const stored=projectDB?await readProjects():undefined;
    const opening=new URLSearchParams(location.search);
    const freshExample=opening.has('example')||/^example-/.test(opening.get('library')||'');
    if(!freshExample&&stored?.projects?.[stored.current]){
      const next=validated(stored.projects[stored.current]);
      saved=stored.projects;
      p=next;p.id=stored.current;selected=p.sprites[0]?.id;
    }
  }catch{projectDB?.close();projectDB=undefined}
  const url=new URL(location.href)
  if(!playingFile&&url.searchParams.get('example')==='district'&&!url.searchParams.has('library')){
    // Library opens a fresh copy. Existing edits remain in My Projects.
    p=validated(orbizVehicleExample);p.id=uid();selected=p.sprites[0]?.id
    url.searchParams.delete('example')
    window.history.replaceState(null,'',url)
  }
  if(!playingFile&&url.searchParams.get('example')==='matterhorn'){
   p=validated(alpineExample);p.id=uid();selected=p.sprites[0]?.id
   url.searchParams.delete('example');window.history.replaceState(null,'',url)
  }
  if(tide){
    const res=await fetch('Below.orbiz');
    p=validated(await res.json());if(!playingFile)p.id=uid();selected=p.sprites[0].id;
    if(!playingFile){url.searchParams.delete('example');window.history.replaceState(null,'',url)}
  }
  if(remotePlayer&&tide&&url.searchParams.get('launch')==='join'&&!location.hash){
    try{
     const {supabaseUrl,supabaseAnonKey:key}=await orbizLoadConfig();
     const res=await fetch(supabaseUrl+'/rest/v1/rpc/orbiz_social',{method:'POST',headers:{apikey:key,authorization:'Bearer '+key,'content-type':'application/json'},body:JSON.stringify({p_token:localStorage.getItem('orbiz.session'),p_action:'resolve',p_data:{code:url.searchParams.get('code')}})});
     const result=await res.json();if(!res.ok||!result.room)throw Error(result.message||'Нет комнаты');
     window.history.replaceState(null,'','#pit-'+result.room)
    }catch(e){$('playerError').textContent=e.message;$('playerError').hidden=false;$('run').disabled=true}
  }
  selectAlpineScripts()
  selectVehicleScripts()
  runtime.reset(p);
  render();
  persist();
  document.body.removeAttribute('inert');
  requestAnimationFrame(drawStage);
  if(!playingFile)importFromLibrary().then(importPack).catch(e=>toast(e.message));
  else if(remotePlayer&&url.searchParams.has('launch')&&!$('run').disabled)requestAnimationFrame(()=>{
    if(!exileOptions(p)&&!usesAlpine3(p)&&!usesVehicle3(p)){
     $('stageWrap').classList.add('large-window','clean-game');
     $('exitCleanPlay').textContent='В окне';
    }
    $('run').click();if(url.searchParams.get('launch')==='preview'){window.__orbizNotifyPreviewReady?.(url.searchParams.get('library')||url.searchParams.get('example')||'')}
  });
}

const orbizLibraryRoot=location.hostname==='orbiz.local'?new URL('https://lewontiocyber.github.io/irkutsk-portfolio/orbiz/'):new URL(location.pathname.slice(0,location.pathname.lastIndexOf('/engine/')+1),location.href);
function orbizLoadConfig(){
 if(window.ORBIZ_CONFIG)return Promise.resolve(window.ORBIZ_CONFIG);
 return new Promise((resolve,reject)=>{const s=document.createElement('script');s.src=new URL('config.js',orbizLibraryRoot).href;s.onload=()=>resolve(window.ORBIZ_CONFIG||{});s.onerror=()=>reject(Error('Не удалось загрузить настройки библиотеки.'));document.head.append(s)});
}
async function libraryInfo(id){
 if(!id||!/^[-a-z0-9]{1,60}$/.test(id))throw Error('Некорректная ссылка на проект.');
 if(id.startsWith('example-')){
  if(id==='example-crew')throw Error('Эта игра больше недоступна.');
  if(location.hostname==='orbiz.local')return {item:{kind:'project',title:id,id},file:new URL('examples/'+id.slice(8)+'.orbiz',location.href)};
  const name=id.replace(/^example-/,'');
  return {item:{kind:'project',title:name,id},file:new URL('examples/'+name+'.orbiz'+(name==='biscuit'?'?v=bake3':''),orbizLibraryRoot)};
 }
 if(id.startsWith('model-'))return {item:{kind:'model',title:id.slice(6),id},file:new URL('models/'+id.slice(6)+'.glb',orbizLibraryRoot)};
 if(id.startsWith('orbiz-')){
  const art=id.slice(6),pa=window.PixelArt||{};
  const found=['backgrounds','props','characters'].map(k=>[k,(pa[k]||[]).find(v=>v.id===art)]).find(x=>x[1]);
  if(!found)throw Error('Ассет недоступен');
  return {item:{kind:found[0]==='backgrounds'?'background':found[0]==='props'?'prop':'sprite',title:found[1].name||art,artId:art,id},file:new URL('examples/'+id+'.orbiz',orbizLibraryRoot)};
 }
 const cfg=await orbizLoadConfig(),base=String(cfg.supabaseUrl||'').replace(/\/+$/,'');
 if(!base)throw Error('Библиотека ещё не подключена к базе.');
 for(let offset=0;offset<5000;offset+=500){
  const res=await fetch(base+'/rest/v1/rpc/list_assets',{method:'POST',headers:{apikey:cfg.supabaseAnonKey,authorization:'Bearer '+cfg.supabaseAnonKey,'content-type':'application/json'},body:JSON.stringify({p_offset:offset,p_limit:500}),credentials:'omit'});
  if(!res.ok)throw Error('Сервер пока недоступен.');
  const page=(await res.json()).items||[];
  const a=page.find(x=>x.id===id);
  if(a){
   const ext=String(a.ext||'').toLowerCase();
   const category=/^\[(?:CC0|CC BY 4\.0|CC BY-SA 4\.0) (background|prop)\]\n/.exec(a.description||'')?.[1];
   const kind=a.kind==='sprite'?(category||'sprite'):['glb','gltf'].includes(ext)?'model':ext==='orbiz'?'project':'sprite';
   return {item:{kind,title:a.title,id},file:new URL(base+'/storage/v1/object/public/'+(cfg.bucket||'orbiz-library')+'/'+a.path)};
  }
  if(page.length<500)break;
 }
 throw Error('Ассет недоступен');
}
async function libraryEndpoint(id){return (await libraryInfo(id)).file}

async function fetchLibraryProject(endpoint,title='Проект'){
 endpoint.searchParams.set('file','1');
 const response=await fetch(endpoint,{credentials:'omit'});
 if(!response.ok)throw Error(title+' · Не удалось скачать файл .orbiz');
 try{return validated(await response.json())}catch(error){throw Error(title+' · '+error.message)}
}
async function importFromLibrary(dropId,point,inPack){
  const url=new URL(location.href),id=dropId||url.searchParams.get('library');
  if(!id||!/^https?:$/.test(url.protocol))return;
  const target=p,scene=p.sceneKey;
  const removeImportParameter=()=>{
    if(dropId)return;url.searchParams.delete('library');
    window.history.replaceState(null,'',url);
  };
  if(!/^[a-z0-9-]{1,60}$/.test(id)){removeImportParameter();toast('Неверная ссылка на ассет');return}
  let endpoint,item;
  try{
    ({item,file:endpoint}=await libraryInfo(id));
    if(item.kind==='project'){
      if(inPack)throw Error('Проекты не входят в наборы');
      const next=await fetchLibraryProject(endpoint,item.title);
      if(p!==target||p.sceneKey!==scene)throw Error('Активная сцена изменилась. Откройте ссылку ещё раз');
      openProject(trimProjectMedia(next));
      removeImportParameter();
      toast('Проект открыт отдельной копией');
      return;
    }
    const kind={sprite:'characters',background:'backgrounds',prop:'props',model:'characters'}[item.kind];
    if(!kind)throw Error('Этот формат нельзя добавить в редактор');
    if(nativeWorld()&&item.kind!=='model')throw Error('«'+item.title+'» — 2D-ассет. Откройте 2D-проект, чтобы его добавить.');
    const builtin=assets(kind).find(asset=>asset.id===item.artId);
    const local=target.customAssets.find(asset=>asset.libraryId===id&&asset.kind===kind);
    let imported;
    if(!builtin&&!local){
      endpoint.searchParams.set('file','1');
      const fileResponse=await fetch(endpoint,{credentials:'omit'});
      if(!fileResponse.ok)throw Error('Изображение недоступно');
      const blob=await fileResponse.blob();
      const title=String(item.title||'Изображение').slice(0,60);
      if(item.kind==='model'){
        imported=await readModel(blob,title);
      }else{
        if(!['image/png','image/jpeg','image/webp','image/gif'].includes(blob.type))throw Error('Неподдерживаемый тип изображения');
        imported=await readAsset(new File([blob],'asset.png',{type:blob.type}),kind);
        imported.name=title;
      }
      imported.libraryId=id;
    }
    if(p!==target||p.sceneKey!==scene)throw Error('Сцена изменилась во время загрузки. Откройте ссылку ещё раз');
    if(kind!=='backgrounds'&&p.sprites.length>=(nativeWorld()?300:100))throw Error(nativeWorld()?'На сцене уже 300 объектов':'На сцене уже 100 спрайтов');
    if(imported){
      if(!installImages([imported],kind))throw Error('В проекте больше нет места для изображений');
    }else{
      before();
      const assetId=(builtin||local).id;
      p.removedAssets=p.removedAssets.filter(hidden=>hidden!==assetId);
      if(kind==='backgrounds')p.background=assetId;
      else {
        const actor=sprite(assetId,-35,-65,p.customAssets);
        p.sprites.push(actor);selected=actor.id;activeStack=null;
      }
      libraryTab=kind;
      changed();
    }
    if(nativeWorld()&&kind!=='backgrounds'&&actor()){actor().x=(point?.x||0)*12;actor().y=6;actor().modelDepth=(point?.z||0)*12;changed()}
    p.assetScope='project';renderLibrary();persist();
    removeImportParameter();
    toast(item.kind==='model'?'3D-модель добавлена. Потяните её на сцене, чтобы повернуть.':(kind==='backgrounds'?'Выбран фон «':'Добавлен спрайт «')+item.title+'»',3000);
    return true;
  }catch(error){toast(error.message||'Не удалось импортировать. Обновите страницу для повтора');return false}
}
async function importPack(){
  const url=new URL(location.href),raw=url.searchParams.get('pack');
  if(raw===null||!/^https?:$/.test(url.protocol))return;
  const name=String(url.searchParams.get('packName')||'Набор').slice(0,40);
  url.searchParams.delete('pack');url.searchParams.delete('packName');window.history.replaceState(null,'',url);
  const ids=[...new Set(raw.split(',').filter(id=>/^[a-z0-9-]{1,60}$/.test(id)&&!id.startsWith('example-')))].slice(0,24);
  if(!ids.length)return toast('Набор пуст или ссылка повреждена');
  const targets={current:p};
  const picker=dialog('Добавить набор «'+name+'»');
  const label=document.createElement('p');label.textContent='Ассетов в наборе — '+ids.length+'. В 3D добавятся только модели. Выбери проект.';picker.append(label);
  const target=await new Promise(resolve=>{
    const modal=$('dialog');
    modal.addEventListener('close',()=>resolve(null),{once:true});
    function choice(title,key){
      picker.append(actionButton(title,()=>{resolve(key);modal.close()},'outline'))
    }
    choice('Текущий · '+p.title,'current');
    for(const mode of ['2d','3d']){
      const last=Object.values(saved).filter(s=>(s.mode||'2d')===mode).sort((a,b)=>(b.savedOn||0)-(a.savedOn||0))[0];
      if(last&&last.id!==p.id){targets[mode]=last;choice('Последний '+mode.toUpperCase()+' · '+last.title,mode)}
      choice('Новый проект '+mode.toUpperCase(),'new'+mode)
    }
  });
  if(!target)return;
  if(target.startsWith('new')){
    const next=project(false);next.mode=target.slice(3);next.title=name;
    if(next.mode==='3d'){next.background='none';next.sprites=[];next.space=worldSettings()}
    openProject(next)
  }else if(target!=='current')openProject(validated(structuredClone(targets[target])));
  const destination=p,sceneKey=p.sceneKey;
  let added=0,placed=0;const failed=[];
  for(const [i,id] of ids.entries()){
    if(p!==destination||p.sceneKey!==sceneKey)return toast("Смена сцены прервала импорт");
    toast('Набор «'+name+'» · '+(i+1)+' из '+ids.length,8000);
    const count=p.sprites.length,col=placed%6,row=Math.floor(placed/6);
    const ok=await importFromLibrary(id,{x:(col-2.5)*1.4,z:-row*1.6},true);
    if(!ok){failed.push(id);continue}
    added++;
    if(p.sprites.length>count&&!nativeWorld()){
      const actor=p.sprites[p.sprites.length-1];
      actor.x+=(col-2.5)*90;actor.y+=row*80-40;placed++;changed()
    }else if(nativeWorld())placed++;
  }
  persist();
  toast('Набор «'+name+'»: добавлено '+added+' из '+ids.length+(failed.length?' · не удалось: '+failed.length+' (2D-ассеты в 3D-мире пропускаются)':''),6000);
}

const modelViews=new WeakMap();
function modelAsset(id){return p.customAssets.find(asset=>asset.id===id&&asset.glb)}
function stageDepth(actor){return actor.modelDepth&&modelAsset(actor.asset)?actor.modelDepth:0}
function depthScale(actor){
  const distance=2*MODEL_DEPTH_LIMIT;
  return distance/(distance-stageDepth(actor));
}
function stageSize(actor){
  return actor.size*depthScale(actor);
}
function stagePoint(actor){
  const scale=p.mode==='3d'?depthScale(actor):1;
  return {x:actor.x*scale,y:actor.y*scale,scale};
}
function visibleStageActors(){
  const actors=runtime.actors.filter(actor=>actor.visible);
  return p.mode==='3d'?actors.sort((a,b)=>stageDepth(a)-stageDepth(b)):actors;
}
async function readModel(blob,name){
  if(blob.type!=='model/gltf-binary'||blob.size>MODEL_LIMIT)throw Error('Нужна модель GLB размером до 15 МБ');
  const bytes=await blob.arrayBuffer();
  if(bytes.byteLength<12||new DataView(bytes).getUint32(0,true)!==0x46546c67)throw Error('Неверный файл GLB');
  const state=await OrbizModelStage.load(bytes);
  const src=OrbizModelStage.view(state).toDataURL('image/webp',.86);
  const data=await new Promise((resolve,reject)=>{
    const reader=new FileReader();reader.onload=()=>resolve(reader.result);reader.onerror=()=>reject(reader.error);reader.readAsDataURL(blob);
  });
  const asset={id:'user-'+uid(),name,kind:'characters',src,glb:data.slice(data.indexOf(',')+1)};
  modelViews.set(asset,{state});
  return asset;
}
function modelFrame(id,yaw,pitch,roll){
  const asset=modelAsset(id);
  if(!asset)return null;
  let record=modelViews.get(asset);
  if(!record){
    record={};
    modelViews.set(asset,record);
    Promise.resolve().then(()=>OrbizModelStage.load(Uint8Array.from(atob(asset.glb),char=>char.charCodeAt(0)).buffer))
      .then(state=>{record.state=state})
      .catch(()=>{toast('Не удалось загрузить 3D-модель «'+asset.name+'»')});
  }
  return record.state?OrbizModelStage.view(record.state,yaw,pitch,roll):null;
}

function customImage(id,ready){
  const entry=p.customAssets?.find(a=>a.id===id);
  if(!entry)return null;
  let record=imageCache.get(id);
  if(record?.src!==entry.src){
    const image=new Image(),listeners=new Set();
    record={image,listeners,src:entry.src};
    image.onload=()=>{listeners.forEach(listener=>listener());listeners.clear()};
    image.onerror=()=>listeners.clear();
    image.src=entry.src;
    imageCache.set(id,record);
  }
  if(ready&&!record.image.complete)record.listeners.add(ready);
  return record.image;
}
function drawBackground(ctx,id,width,height,ready){
  const image=customImage(id,ready);
  if(!image){PixelArt.drawBackground(ctx,id,width,height);return}
  ctx.fillStyle='#192327';
  ctx.fillRect(0,0,width,height);
  if(!image.naturalWidth)return;
  const scale=Math.max(width/image.naturalWidth,height/image.naturalHeight);
  const w=image.naturalWidth*scale,h=image.naturalHeight*scale;
  ctx.save();ctx.imageSmoothingEnabled=ctx.orbizFilter!=='pixel';
  ctx.drawImage(image,(width-w)/2,(height-h)/2,w,h);
  ctx.restore();
}
function spriteDimensions(image,height){
  const ratio=image.naturalWidth/image.naturalHeight,w=Math.min(height*ratio,height*2);
  return {w,h:w/ratio};
}
function drawSprite(ctx,id,x,y,height,pose,frame,facing,ready){
  const image=customImage(id,ready);
  if(!image){PixelArt.drawSprite(ctx,id,x,y,height,pose,frame,facing);return}
  if(!image.naturalWidth)return;
  const {w,h}=spriteDimensions(image,height);
  ctx.save();ctx.translate(x,y);ctx.scale(facing||1,1);
  ctx.imageSmoothingEnabled=ctx.orbizFilter!=='pixel';ctx.drawImage(image,-w/2,-h,w,h);ctx.restore();
}
function repaintThumbnail(canvas,id,kind){
  if(!canvas.isConnected)return;
  const ctx=canvas.getContext('2d'),{width,height}=canvas;
  ctx.clearRect(0,0,width,height);
  if(kind==='backgrounds')drawBackground(ctx,id,width,height);
  else drawSprite(ctx,id,width/2,height-5,height-10,'idle',0,1);
}
function stageActor(pt){
  return visibleStageActors().reverse().find(a=>{
    const height=76*stageSize(a)/100,image=customImage(a.asset);
    const {w,h}=image?.naturalWidth?spriteDimensions(image,height):{w:height*.71,h:height};
    const projected=stagePoint(a);
    const x=pt.x-projected.x,y=projected.y+height/2-pt.y,r=-spriteRotation(a);
    const localX=x*Math.cos(r)-y*Math.sin(r),localY=x*Math.sin(r)+y*Math.cos(r);
    return Math.abs(localX)<=w/2&&localY<=height/2+3&&localY>=height/2-h;
  });
}

function removeSprite(s){
  before();p.sprites=p.sprites.filter(v=>v!==s);
  if(selected===s.id){selected=p.sprites[0]?.id;activeStack=null}
  changed();
}
function spriteContext(s,e,anchor){
  e.preventDefault();
  contextMenu(e,[
    ['sliders','Свойства',()=>{selected=s.id;activeStack=null;renderSprites();renderScripts();propertiesDialog()}],
    ['layers','Костюмы',()=>wardrobeDialog(s)],
    ['pencil','Нарисовать костюм',()=>paintAsset('characters',s)],
    ['layers','Дублировать спрайт',()=>{
      if(p.sprites.length>=(nativeWorld()?300:100)){toast(nativeWorld()?'На сцене уже 300 объектов':'На сцене уже 100 спрайтов');return}
      before();
      const next={...s,id:uid(),name:(s.name.slice(0,24)+' копия'),x:limit(s.x+20,-240,240),scripts:s.scripts.map(list=>list.map(cloneBlock)),positions:{}};
      next.variables=structuredClone(s.variables);
      next.wardrobe=[...s.wardrobe];
      uniqueCopiedProcedures(next.scripts);
      next.scripts.forEach((list,i)=>{const at=s.positions[s.scripts[i][0].id];if(at)next.positions[list[0].id]={...at}});
      p.sprites.push(next);selected=next.id;activeStack=null;changed();
    }],
    ['trash','Удалить спрайт',()=>removeSprite(s)]
  ],anchor);
}

async function readAsset(file,kind){
  if(file.size>15e6)throw Error('Размер файла превышает 15 МБ');
  const url=URL.createObjectURL(file), image=new Image();
  try{
    image.src=url;await image.decode();
    if(!image.naturalWidth||!image.naturalHeight)throw Error('Изображение не читается');
    const metadata={id:'user-'+uid(),name:file.name.replace(/\.[^.]+$/,'').slice(0,60)||'Изображение',kind};
    if(file.size<745000&&Math.max(image.naturalWidth,image.naturalHeight)<=4096&&['image/png','image/jpeg','image/webp'].includes(file.type)){
      const src=await new Promise((ok,fail)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=()=>fail(reader.error);reader.readAsDataURL(file)});
      return {...metadata,src};
    }
    const canvas=document.createElement('canvas'),max=kind==='backgrounds'?4096:2048;
    const scale=Math.min(1,max/Math.max(image.naturalWidth,image.naturalHeight));
    canvas.width=Math.max(1,Math.round(image.naturalWidth*scale));
    canvas.height=Math.max(1,Math.round(image.naturalHeight*scale));
    const ctx=canvas.getContext('2d');
    ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,canvas.width,canvas.height);
    let src=canvas.toDataURL('image/webp',.91);
    while(src.length>1e6&&Math.max(canvas.width,canvas.height)>480){
      canvas.width=Math.max(1,Math.floor(canvas.width*.8));canvas.height=Math.max(1,Math.floor(canvas.height*.8));ctx.imageSmoothingQuality='high';ctx.drawImage(image,0,0,canvas.width,canvas.height);src=canvas.toDataURL('image/webp',.89);
    }
    if(src.length>1e6)throw Error('Изображение слишком большое после обработки');
    return {...metadata,src};
  }finally{URL.revokeObjectURL(url)}
}
let uploadKind,uploading=false;
function importFor(kind){
  if(uploading)return;
  uploadKind=kind;$('assetInput').click();
}
function installImages(images,kind,costumeFor){
  const existing=p.customAssets;
  let total=[...existing,...p.sounds].reduce((sum,item)=>sum+mediaBytes(item),0);
  const added=images.filter(asset=>{
    const size=mediaBytes(asset);
    if(total+size>MAX_MEDIA_BYTES)return false;
    total+=size;return true;
  }).slice(0,100-existing.length);
  if(!added.length)return 0;
  before();p.customAssets=[...existing,...added];p.assetScope='project';libraryTab=kind;
  if(kind==='backgrounds')p.background=added[0].id;
  else if(costumeFor){
    costumeFor.asset=added[0].id;
    costumeFor.wardrobe=[...costumeFor.wardrobe,added[0].id];
  }else{
    for(const [index,asset] of added.slice(0,100-p.sprites.length).entries()){
      const s=sprite(asset.id,limit(index*45-45,-220,220),-60,p.customAssets);
      if(nativeWorld()){s.x=index*16;s.y=6;s.modelDepth=0} s.name=s.name.slice(0,30);p.sprites.push(s);selected=s.id;
    }
    activeStack=null;
  }
  changed();return added.length;
}
function openSpriteMenu(){menu('Добавить спрайт',[
 ['library','Выбрать в библиотеке',pickSprite],['upload','Загрузить с компьютера',()=>importFor('characters')],['pencil','Нарисовать спрайт',()=>paintAsset('characters')]
])}
function wireResources(){
  $('uploadAsset').onclick=()=>libraryTab==='sounds'?$('soundInput').click():importFor(libraryTab);
  $('drawAsset').onclick=()=>{if(libraryTab!=='sounds')paintAsset(libraryTab)};
  $('addSprite').onclick=openSpriteMenu;
  $('assetInput').onchange=async e=>{
    const files=[...e.target.files],kind=uploadKind,target=p.id,scene=p.sceneKey;
    e.target.value='';
    if(!files.length)return;
    if(nativeWorld()){toast('Это 2D-файлы. Для 3D-сцены используйте GLB / GLTF.');return}
    uploading=true;
    const imported=[];
    let rejected=0;
    try{
      for(const file of files.slice(0,30)){
        try{imported.push(await readAsset(file,kind))}catch{rejected++}
      }
      rejected+=Math.max(0,files.length-30);
      if(target!==p.id||scene!==p.sceneKey){toast('Сцена сменилась во время загрузки');return}
      const count=installImages(imported,kind);
      rejected+=imported.length-count;
      if(!count){toast('Не удалось загрузить изображения. Проверьте формат и размер.');return}
      toast('Загружено: '+count+(rejected?' · пропущено: '+rejected:''));
    }finally{uploading=false}
  };
  const stage=$('stage');
  stage.addEventListener('contextmenu',e=>{
    if(playingFile)return;
    e.preventDefault();
    const a=stageActor(coords(e)),s=p.sprites.find(v=>v.id===a?.id);
    if(s){spriteContext(s,e,stage);return}
    contextMenu(e,[
      ['upload','Загрузить фон',()=>importFor('backgrounds')],
      ['upload','Загрузить спрайт',()=>importFor('characters')],
      ['pencil','Нарисовать фон',()=>paintAsset('backgrounds')],
      ['trash','Убрать фон',()=>$('clearBg').click(),p.background==='none']
    ],stage);
  });
  document.addEventListener('pointerdown',e=>{if(!e.target.closest('#contextMenu'))closeContext()});
  window.addEventListener('resize',closeContext);
  $('contextMenu').addEventListener('keydown',e=>{
    if(!['ArrowDown','ArrowUp','Home','End'].includes(e.key))return;
    e.preventDefault();
    const buttons=[...$('contextMenu').querySelectorAll('button:not(:disabled)')];
    if(!buttons.length)return;
    let index=buttons.indexOf(document.activeElement);
    if(e.key==='Home')index=0;
    else if(e.key==='End')index=buttons.length-1;
    else index=(index+(e.key==='ArrowDown'?1:-1)+buttons.length)%buttons.length;
    buttons[index].focus();
  });
}

function revealBlock(id){
  const el=blockElement(id);
  if(!el)return;
  const workspace=$('workspace'),outer=workspace.getBoundingClientRect(),rect=el.getBoundingClientRect();
  workspace.scrollBy(rect.left<outer.left?rect.left-outer.left-22:rect.right>outer.right?rect.right-outer.right+22:0,
    rect.top<outer.top?rect.top-outer.top-22:rect.bottom>outer.bottom?rect.bottom-outer.bottom+22:0);
}
function wirePanels(){
  const labels={palette:'панели блоков',stage:'сцены',sprites:'спрайтов',library:'библиотеки'};
  for(const node of document.querySelectorAll('[data-scale]')){
    const key=node.dataset.scale;
    const select=selectField(Object.fromEntries([50,65,80,90,100,110,125,150,175,200].map(n=>[n,n+'%'])),pref(key+'-scale','100'));
    select.className='panel-scale';
    select.ariaLabel=select.title='Масштаб '+labels[key];
    const apply=()=>document.documentElement.style.setProperty('--'+key+'-scale',(+select.value||100)/100);
    select.onchange=()=>{apply();preference(key+'-scale',select.value)};
    apply();node.append(select);
  }
  const workarea=document.querySelector('.workarea');
  for(const [kind,side,min,max,start] of [['scene',-1,235,620,350],['palette',1,175,480,264]]){
    const separator=document.querySelector('.'+kind+'-divider');
    const panel=document.querySelector(kind==='scene'?'.scene-column':'.palette-panel');
    const constrain=n=>{
      const other=document.querySelector(kind==='scene'?'.palette-panel':'.scene-column').offsetWidth;
      return limit(Math.round(n),min,Math.max(min,Math.min(max,workarea.clientWidth-other-310)));
    };
    const apply=n=>{
      workarea.style.setProperty('--'+kind+'-width',n+'px');
      separator.setAttribute('aria-valuenow',n);
    };
    const savedWidth=Number(pref(kind+'-width','0'));
    if(savedWidth)apply(limit(savedWidth,min,max));
    separator.setAttribute('aria-valuemin',min);
    separator.setAttribute('aria-valuemax',max);
    if(!savedWidth)separator.setAttribute('aria-valuenow',panel.offsetWidth||start);
    let origin;
    separator.onpointerdown=e=>{
      if(e.button!==0)return;
      origin={x:e.clientX,width:panel.offsetWidth};separator.setPointerCapture(e.pointerId);
      separator.classList.add('resizing');e.preventDefault();
    };
    separator.onpointermove=e=>{if(origin)apply(constrain(origin.width+side*(e.clientX-origin.x)))};
    const finish=()=>{
      if(!origin)return;
      origin=null;separator.classList.remove('resizing');preference(kind+'-width',panel.offsetWidth);
    };
    separator.onpointerup=finish;separator.onlostpointercapture=finish;
    separator.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','Home'].includes(e.key))return;
      e.preventDefault();
      const next=constrain(e.key==='Home'?start:panel.offsetWidth+side*(e.key==='ArrowRight'?16:-16));
      apply(next);preference(kind+'-width',next);
    };
  }
}



