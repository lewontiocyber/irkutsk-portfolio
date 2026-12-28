'use strict';
let worldView,worldError=false,lastWorldProject='',lastWorldScene='',pendingTime=0,lastPaint=0,fpsTime=0,fpsFrames=0;
const pickedWorld=new Set();let pickedWorldScene;
const nativeWorld=()=>p.mode==='3d'&&!!p.space;
const displayOptions={quality:pref('graphics-quality','high'),filter:pref('graphics-filter','auto'),fps:Number(pref('graphics-fps','0')),effects:pref('graphics-effects','none')};
function displaySettings(){return {...displayOptions,ratio:Math.min(devicePixelRatio||1,({low:1,medium:1.5,high:2,ultra:4})[displayOptions.quality]||2)}}
function optionsRow(parent,label,options,value,apply){
 const row=document.createElement('label'),select=document.createElement('select');row.className='world-field';row.append(document.createTextNode(label),select);
 for(const [key,text] of Object.entries(options))select.add(new Option(text,key,false,key===String(value)));
 select.onchange=()=>apply(select.value);parent.append(row);return select;
}
function graphicsDialog(){
 const body=dialog('Графика и HUD');
 optionsRow(body,'Индикаторы проекта',{normal:'Обычные',large:'Крупные',off:'Скрыть'},p.hud||'normal',value=>{before();p.hud=value;persist()});
 const field=document.createElement('input');field.className='dialog-input';field.placeholder='Все переменные или имена через запятую';field.value=p.hudNames||'';
 field.onchange=()=>{before();p.hudNames=field.value.slice(0,512);persist()};body.append('Показывать из отслеживаемых',field);const settings=[
 ['quality','Разрешение и тени',{low:'Низкое',medium:'Среднее',high:'Высокое',ultra:'Ультра'}],
 ['filter','Фильтрация 2D',{auto:'Авто · сглаживание',pixel:'Пиксельная',smooth:'Плавная'}],
 ['fps','Ограничение FPS',{0:'Частота экрана',30:'30',60:'60',120:'120',144:'144',240:'240'}],
 ['effects','Постобработка 3D',{none:'Выключена',bloom:'Bloom',ssao:'SSAO'}]];
 for(const [key,label,options] of settings)optionsRow(body,label,options,displayOptions[key],value=>{displayOptions[key]=key==='fps'?Number(value):value;preference('graphics-'+key,value)});
}
function worldSelect(id,play,extend=false){if(play){runtime.trigger(id?'click':'stageClick',id);return}
 const focused=$('worldTree').contains(document.activeElement);if(!extend)pickedWorld.clear();if(id){if(extend&&pickedWorld.has(id))pickedWorld.delete(id);else pickedWorld.add(id)}selected=pickedWorld.has(id)?id:[...pickedWorld].at(-1);activeStack=null;renderSprites();renderScripts();worldView?.select(selected);renderWorldOutline();if(focused)$('worldTree').querySelector('[aria-current=true]')?.focus({preventScroll:true})}
function worldCommit(id,position,angles,scale){
 const obj=p.sprites.find(a=>a.id===id);if(!obj)return;[obj.x,obj.y,obj.modelDepth]=position.map(v=>v*12);
 [obj.modelPitch,obj.modelYaw,obj.modelRoll]=angles;obj.world??=worldObject({shape:modelAsset(obj.asset)?'model':'box'});
 obj.world.scale=scale.map(n=>limit(n*100/obj.size,.025,150));changed();
}
function ensureWorld(){
 if(!nativeWorld()||worldError)return null;
 try{if(!worldView)worldView=new OrbizWorld($('worldCanvas'),{before,flowKey:()=>p.sceneKey+(/^#pit-[a-f0-9-]{36}$/.test(location.hash)?location.hash:""),pauseFlow:v=>runtime.setPaused(v),paused:()=>runtime.paused,chime:(n,end)=>{
  const a=runtime.actors.find(a=>a.world?.role==='drone');
  if(a&&runtime.audio)runtime.tone(a,[392,494,587,784][n-1]||523,end ? .42 : .16,'sine',new AbortController().signal).catch(()=>{})
 },round:()=>runtime.variables?.get('Раунд'),clock:()=>runtime.timerSeconds(),savePose:(eye,look)=>{if(nativeWorld()&&!runtime.active){Object.assign(p.space,{eye,look});persist()}},commit:worldCommit,select:worldSelect,selectMany:ids=>{pickedWorld.clear();for(const id of ids.slice(1))pickedWorld.add(id);worldSelect(ids[0],false,true)},defaults:shape=>worldObject({shape}),error:msg=>toast(msg,4500)});
 if(worldView.kitReady!==true){kitSnap();worldView.gizmo.setMode($('worldGizmo').value);
 worldView.gizmo.setSize(matchMedia('(pointer:coarse)').matches?1.12:.9);
 worldView.kitReady=true}
 if(lastWorldProject!==p.id||lastWorldScene!==runtime.sceneKey||(!runtime.active&&worldView.playing)){
 worldView.reset(p.space);lastWorldProject=p.id;lastWorldScene=runtime.sceneKey}
 if(runtime.active&&!worldView.playing){worldView.sync(runtime.actors,p.customAssets);worldView.start()}return worldView;
 }catch(e){worldError=true;$('worldUnavailable').hidden=false;toast('Не удалось открыть 3D: '+e.message,6000);writeLog(e.message,'error');return null}
}
function selectWorldMode(mode){
 document.body.dataset.worldTab=mode;$('worldWide').hidden=mode!=='scene';
 for(const [id,value] of [['worldSceneTab','scene'],['worldBlocksTab','blocks']])$(id).setAttribute('aria-pressed',String(mode===value));
}
function shapeMenu(){
 const body=dialog('Добавить объект');for(const [shape,label] of Object.entries(worldShapes).filter(([k])=>!['model','group'].includes(k))){
 body.append(actionButton(label,()=>{if(p.sprites.length>=300){toast('На сцене уже 300 объектов');return}
 before();const obj=primitive(shape,label,0,shape==='plane'?0:.5,0,shape==='terrain'?[14,2,14]:shape==='plane'?[12,1,12]:[1,1,1],'#729eae');
 p.sprites.push(obj);selected=obj.id;$('dialog').close();changed()},'outline'))}}
function worldProperties(){
 const obj=actor();if(!obj)return;const body=dialog('Свойства · '+obj.name),cfg=worldObject(obj.world||{shape:modelAsset(obj.asset)?'model':'box'});
 const fields={};let section=body;function input(key,label,value,type='number'){
 const row=document.createElement('label'),el=document.createElement('input');row.className='world-field';el.type=type;if(type==='number')el.step='any';el.value=value;row.append(label,el);section.append(row);fields[key]=el}
 input('name','Название',obj.name,'text');input('color','Цвет материала',cfg.color,'color');
 const vis=document.createElement('label');vis.className='world-field';const visBox=document.createElement('input');visBox.type='checkbox';visBox.checked=obj.visible!==false;visBox.setAttribute('aria-label','Видимость');vis.append('Видимость',visBox);body.append(vis);
 const axes=['X','Y','Z'];
 for(const [prefix,label,values] of [
  ['p','Положение, м',[obj.x,obj.y,obj.modelDepth||0].map(n=>Number((n/12).toFixed(3)))],
  ['r','Поворот, °',[obj.modelPitch||0,obj.modelYaw||0,obj.modelRoll||0]],
  ['s','Стартовый масштаб',cfg.scale]
 ]){
  section=document.createElement('fieldset');section.className='transform-fields';const legend=document.createElement('legend');legend.textContent=label;section.append(legend);body.append(section);
  for(const [i,axis] of axes.entries())input(prefix+i,axis,values[i]);
 }
 section=body;
 if(worldView?.surfacePoint(obj.id)?.y>obj.y/12+.2){note(body,'Объект находится ниже поверхности.');body.append(actionButton('Поднять на поверхность',()=>{const v=worldView.surfacePoint(obj.id);if(v)fields.p1.value=v.y+(cfg.scale[1]*obj.size/200)+.05}))}
 optionsRow(body,'Поверхность',{auto:'Игровая модель',plain:'Без текстуры',water:'Вода',windows:'Фасад',brick:'Кирпич',metal:'Сталь',wood:'Дерево'},cfg.surface||'auto',v=>cfg.surface=v);
 optionsRow(body,'Тип тела',bodyTypes,cfg.body,v=>cfg.body=v);
 const descendants=new Set([obj.id]);for(let i=0;i<p.sprites.length;i++)for(const a of p.sprites)if(descendants.has(a.world?.parent))descendants.add(a.id);
 optionsRow(body,'Родитель',Object.fromEntries([['','Корень сцены'],...p.sprites.filter(a=>!descendants.has(a.id)).map(a=>[a.id,a.name])]),cfg.parent,v=>cfg.parent=v);
 body.append(actionButton('Применить',()=>{if(Object.values(fields).some(el=>el.type==='number'&&!Number.isFinite(el.valueAsNumber)))return;
 before();obj.name=fields.name.value.trim().slice(0,30)||obj.name;obj.visible=visBox.checked;cfg.color=fields.color.value;obj.world=cfg;
 worldCommit(obj.id,[0,1,2].map(i=>+fields['p'+i].value),[0,1,2].map(i=>+fields['r'+i].value),[0,1,2].map(i=>+fields['s'+i].value*obj.size/100));$('dialog').close()},'primary'));
}
function worldTools(){
 const enabled=nativeWorld();document.body.classList.toggle('world-mode',enabled);if(!enabled&&Object.hasOwn(worldCategories,category))category='motion';$('worldBar').hidden=!enabled;$('worldCanvas').hidden=!enabled;$('worldTargets').hidden=!enabled;$('worldUnavailable').hidden=!(enabled&&worldError);
 $('worldModes').hidden=$('worldOutline').hidden=!enabled;$('objectsLabel').textContent=enabled?'Объекты':'Спрайты';
 $('stage').hidden=enabled;if(!enabled){$('worldWide').hidden=true;$('addSprite').title='Добавить объект';$('addSprite').onclick=openSpriteMenu;if(worldView&&lastWorldProject){worldView.reset(worldSettings());lastWorldProject=''}return}
 if(!document.body.dataset.worldTab)selectWorldMode('scene');
 $('worldWide').hidden=document.body.dataset.worldTab!=='scene';
 $('worldProjection').value=p.space.projection;
 $('properties').onclick=worldProperties;
 $('addSprite').title='Добавить 3D-объект';$('addSprite').onclick=shapeMenu;
 if($('worldSearch').dataset.scene!==p.sceneKey){$('worldSearch').value='';$('worldSearch').dataset.scene=p.sceneKey}
 renderWorldOutline();
}
const foldedObjects=new Set();
function hierarchyRow(btn,a,children,query){
 if(a.visible===false)btn.style.opacity='.57';
 if(a.world?.locked)btn.title+=' · Манипулятор заблокирован';
 if(!query&&children.has(a.id)){
  const fold=document.createElement('b');
  fold.textContent=foldedObjects.has(a.id)?'▸':'▾';
  fold.style.cssText='padding:4px;cursor:pointer';fold.title='Свернуть / развернуть';
  btn.setAttribute('aria-expanded',String(!foldedObjects.has(a.id)));
  fold.onclick=e=>{e.stopPropagation();if(foldedObjects.has(a.id))foldedObjects.delete(a.id);else foldedObjects.add(a.id);renderWorldOutline()};
  btn.prepend(fold)
 }
 btn.draggable=!runtime.active&&!a.world?.locked;
 btn.ondragstart=e=>{e.dataTransfer.setData('application/x-orbiz-row',a.id);e.dataTransfer.effectAllowed='move'};
 btn.ondragover=e=>{if(e.dataTransfer.types.includes('application/x-orbiz-row')){e.preventDefault();btn.style.outline='1px solid currentColor'}};
 btn.ondragleave=()=>btn.style.outline='';
 btn.ondrop=e=>{
  btn.style.outline='';const id=e.dataTransfer.getData('application/x-orbiz-row');
  if(!id||runtime.active)return;
  e.preventDefault();e.stopPropagation();
  const obj=p.sprites.find(s=>s.id===id),parent=e.shiftKey?null:a;
  if(!obj||obj.world?.locked||obj.world?.parent===(parent?.id||''))return;
  const seen=new Set([id]);
  for(let target=parent;target;target=p.sprites.find(s=>s.id===target.world?.parent)){
   if(seen.has(target.id))return toast('Нельзя сделать объект потомком самого себя');
   seen.add(target.id)
  }
  const view=editorView(),node=view?.nodes.get(id)?.root,to=parent?view?.nodes.get(parent.id)?.root:view?.scene;
  if(!node||!to)return;
  node.updateWorldMatrix(true,false);to.updateWorldMatrix(true,false);
  const local=to.matrixWorld.clone().invert().multiply(node.matrixWorld);
  const pos=node.position.clone(),quat=node.quaternion.clone(),scale=node.scale.clone();
  local.decompose(pos,quat,scale);
  const recomposed=local.clone().compose(pos,quat,scale);
  if(local.elements.some((v,i)=>Math.abs(v-recomposed.elements[i])>.001)||scale.toArray().some(v=>v*100/obj.size>150||v*100/obj.size<.025))return toast('Сначала выровняйте масштаб родителя');
  const rot=node.rotation.clone().setFromQuaternion(quat,'YXZ');
  before();obj.world??=worldObject({shape:modelAsset(obj.asset)?'model':'box'});
  obj.world.parent=parent?.id||'';foldedObjects.delete(parent?.id);selected=id;pickedWorld.clear();
  worldCommit(id,pos.toArray(),[rot.x,rot.y,rot.z].map(v=>v*180/Math.PI),scale.toArray())
 }
}
function renderWorldOutline(){
 const tree=$('worldTree'),scroll=tree.scrollTop;tree.replaceChildren();
 if(pickedWorldScene!==p.sceneKey){pickedWorldScene=p.sceneKey;pickedWorld.clear()}
 const liveIds=new Set(p.sprites.map(a=>a.id));
 for(const id of pickedWorld)if(!liveIds.has(id))pickedWorld.delete(id);
 const query=$('worldSearch').value.trim().toLocaleLowerCase('ru'),seen=new Set();
 const append=(a,depth)=>{
  const shape=a.world?.shape||(modelAsset(a.asset)?'model':'box');
  const btn=actionButton(a.name,e=>worldSelect(a.id,false,e.ctrlKey||e.metaKey||e.shiftKey),'world-object',shape==='model'?'layers':'blocks');
  btn.dataset.objectId=a.id;
  if(a.id===selected)btn.setAttribute('aria-current','true');
  btn.title=a.name+' · '+worldShapes[shape]+' · Двойной щелчок — фокус';btn.style.setProperty('--depth',Math.min(depth,6));
  btn.setAttribute('aria-pressed',String(a.id===selected||pickedWorld.has(a.id)));btn.oncontextmenu=e=>{e.preventDefault();contextMenu(e,[['sliders','Свойства',()=>{worldSelect(a.id,false);worldProperties()}],['layers','Дублировать с дочерними',()=>duplicateWorld([a])],['trash','Удалить объект',()=>removeSprite(a)]],btn)};
  if(a.scripts.length){const count=document.createElement('span');count.textContent=a.scripts.length;count.title='Скрипты';btn.append(count)}
  hierarchyRow(btn,a,children,query);tree.append(btn);
 };
 const children=new Map();
 for(const item of p.sprites){
  const parent=item.world?.parent;
  if(!children.has(parent))children.set(parent,[]);
  children.get(parent).push(item);
 }
 function visit(a,depth,hide=false){if(seen.has(a.id))return;seen.add(a.id);if(!hide)append(a,depth);
  for(const child of children.get(a.id)||[])visit(child,depth+1,hide||foldedObjects.has(a.id))}
 if(query){for(const a of p.sprites.filter(a=>a.name.toLocaleLowerCase('ru').includes(query)))append(a,0)}
 else{for(const a of p.sprites.filter(a=>!a.world?.parent))visit(a,0);for(const a of p.sprites)visit(a,0)}
 if(!tree.childElementCount){const note=document.createElement('p');note.textContent=query?'Объекты не найдены':'Добавьте первый объект на сцену';tree.append(note)}
 tree.scrollTop=scroll;const active=actor();$('worldGroup').disabled=pickedWorld.size<2;$('worldDuplicate').disabled=!active;
 const label=pickedWorld.size>1?'Выбрано '+pickedWorld.size:active?.name;$('worldSelectionName').textContent=label||'Объект не выбран';$('worldProps').disabled=!active;
 renderTransform(active);
}
function renderTransform(active){
 const panel=$('worldPosition');
 panel.replaceChildren();
 if(!active)return;
 const mode=$('worldGizmo').value;
 const scale=mode==='scale',rotate=mode==='rotate';
 const title=scale?'Масштаб':rotate?'Поворот, °':'Положение, м';
 const props=rotate?['modelPitch','modelYaw','modelRoll']:['x','y','modelDepth'];
 const targets=topWorldSelection(activeWorldSelection());
 const multiple=targets.length>1;
 const read=(obj,i)=>scale?(obj.world?.scale?.[i]??1):(obj[props[i]]??0)/(rotate?1:12);
 const caption=document.createElement('dt');
 caption.style.cssText='grid-column:1/-1;font-size:11px;font-weight:600';
 caption.textContent=multiple?(scale?'Множитель масштаба':rotate?'Повернуть на, °':'Сместить на, м'):title;
 panel.append(caption);
 for(const [i,axis] of ['X','Y','Z'].entries()){
  const cell=document.createElement('div'),label=document.createElement('dt'),field=document.createElement('input');
  const initial=multiple?Number(scale):Number(read(targets[0]||active,i).toFixed(4));
  label.textContent=axis;
  field.type='number';field.step=rotate?'1':'0.1';field.value=initial;
  field.disabled=runtime.active||!targets.length||targets.some(t=>t.world?.locked);
  field.setAttribute('aria-label',caption.textContent+' '+axis);
  field.style.cssText='width:100%;min-width:0;height:26px;padding:2px;color:inherit;background:transparent;font:inherit;font-variant-numeric:tabular-nums';
  field.onkeydown=e=>{
   if(e.key==='Escape'){field.value=initial;field.blur()}
   if(e.key==='Enter'){e.preventDefault();field.blur()}
  };
  field.onchange=()=>{
   const value=field.valueAsNumber;
   if(runtime.active||!field.isConnected||value===initial)return;
   const next=targets.map(obj=>multiple?(scale?read(obj,i)*value:read(obj,i)+value):value);
   if(next.some(n=>!Number.isFinite(n)||(scale?(n<.025||n>150):Math.abs(n)>(rotate?360:10000)))){
    field.value=initial;toast(scale?'Допустимый масштаб от 0,025 до 150':'Проверьте значение оси');return;
   }
   before();
   targets.forEach((obj,k)=>{
    if(scale){
     obj.world??=worldObject({shape:modelAsset(obj.asset)?'model':'box'});
     obj.world.scale??=[1,1,1];
     obj.world.scale[i]=next[k];
    }else obj[props[i]]=rotate?wrapDegrees(next[k]):next[k]*12;
   });
   changed();
  };
  cell.append(label,field);panel.append(cell);
 }
 if(!multiple&&active.world&&active.world.shape!=='group'&&!runtime.active&&!active.world.locked){
  renderAppearance(panel,active);
 }
}
function wireWorld(){
 wireKit();
 $('gfxSettings').onclick=graphicsDialog;$('worldAdd').onclick=shapeMenu;$('worldProps').onclick=worldProperties;
 $('worldSceneTab').onclick=()=>selectWorldMode('scene');$('worldBlocksTab').onclick=()=>selectWorldMode('blocks');
 $('worldSearch').oninput=renderWorldOutline;
 $('worldColliders').onclick=()=>{if(!worldView)return;worldView.debug=!worldView.debug;$('worldColliders').setAttribute('aria-pressed',String(worldView.debug))};
 $('worldGroup').onclick=groupWorld;$('worldDuplicate').onclick=()=>duplicateWorld(activeWorldSelection());
 $('worldWide').onclick=()=>{const wide=document.body.classList.toggle('world-wide');$('worldWide').setAttribute('aria-pressed',String(wide))};
 $('importModel').onclick=()=>$('modelFiles').click();
 $('worldModels').onclick=()=>{libraryTab='characters';renderLibrary();$('library').scrollIntoView({behavior:'smooth',block:'nearest'});$('modelBrowserSearch')?.focus({preventScroll:true})};
 $('modelFiles').onchange=async e=>{const files=[...e.target.files],file=files.find(f=>/\.gl(?:b|tf)$/i.test(f.name));e.target.value='';if(!file)return;
 const target=p,scene=p.sceneKey;try{const asset=await readModel(await OrbizWorld.importFile(file,files),file.name.replace(/\.[^.]+$/,''));if(p!==target||p.sceneKey!==scene)return;if(!installImages([asset],'characters'))throw Error('В проекте недостаточно места')}catch(err){toast(err.message,4500)}};
 $('worldProjection').onchange=e=>{before();p.space.projection=e.target.value;worldView?.projection(e.target.value);changed()};
 $('worldGizmo').onchange=e=>{worldView?.gizmo.setMode(e.target.value);renderTransform(actor())};
 // Selection rebuilds the rows on each click, so track double clicks by object ID.
 let lastRow, lastTime=0;
 $('worldTree').addEventListener('click',e=>{
  const id=e.target.closest('[data-object-id]')?.dataset.objectId;
  if(!id||runtime.active||e.ctrlKey||e.shiftKey||e.metaKey){lastRow=null;return}
  if(lastRow===id&&e.timeStamp-lastTime<400){lastRow=null;focusKit();return}
  lastRow=id;lastTime=e.timeStamp;
 });
 const canvas=$('worldCanvas'); canvas.ondragover=e=>{if(e.dataTransfer.types.some(t=>['application/x-orbiz-model','application/x-orbiz-catalog','text/uri-list'].includes(t)))e.preventDefault()};
 canvas.ondrop=async e=>{e.preventDefault();const catalogId=e.dataTransfer.getData('application/x-orbiz-catalog');if(catalogId){if(p.sprites.length>=300||runtime.active)return;const point=worldView.dropPoint(e.clientX,e.clientY);await window.OrbizModelBrowser?.place(catalogId,point);return}const id=e.dataTransfer.getData('application/x-orbiz-model');if(p.sprites.length>=300||runtime.active)return;const point=worldView.dropPoint(e.clientX,e.clientY);if(!modelAsset(id)){try{const url=new URL(e.dataTransfer.getData('text/uri-list').split('\n').find(l=>l&&!l.startsWith('#')));if(url.origin===location.origin&&url.pathname.startsWith(orbizLibraryRoot.pathname+'engine/')&&url.searchParams.has('library'))await importFromLibrary(url.searchParams.get('library'),point)}catch{}return}
 const s=sprite(id,point.x*12,6,p.customAssets);s.modelDepth=point.z*12;s.world=worldObject({shape:'model'});before();p.sprites.push(s);selected=s.id;changed()};
}
function stageInfo(view){
 const info=$('flightStatus'),help=$('gameHelp');
 const retry=$('roundRetry');if(view?.mission!=='escape'||!view.playing||runtime.variables.get('Раунд')!==-1)retry.hidden=true;
 if(view?.mission==='escape'&&view.playing){
  const summary=help.querySelector('summary');if(summary.textContent!=='Управление')summary.textContent='Управление';
  help.hidden=false;help.querySelector('p').textContent='WASD — бег · Shift — спринт · Пробел — прыжок · V — вид. Скройтесь за стеной и смените выход.';
  const vars=runtime.variables;
  info.hidden=false;
  if(vars.get('Раунд')===-1){
   if(view.lossAge===null||!view.savedResult){
    view.savedResult=true;
    try{localStorage.setItem('orbiz-escape-best',String(vars.get('Рекорд')))}catch{}
   }
   retry.hidden=!(view.lossAge>=.9);
   retry.onclick??=()=>$('run').click();
   info.textContent=retry.hidden?'Раунд окончен':'Время '+vars.get('Секунды')+' с · Рекорд '+vars.get('Рекорд')+' с';
  }else {view.savedResult=false;info.textContent=vars.get('Раунд')===1?(view.spotted?'Замечен':'Скрылся'):'Приготовьтесь'}
  return;
 }
 const flying=view?.flight;
 info.hidden=!flying||flying.signal?.panel.hidden===false;
 if(flying){const text=flying.status;if(info.textContent!==text)info.textContent=text}
 help.hidden=!flying||flying.signal?.panel.hidden===false;
 const summary=help.querySelector('summary');
 const label=flying?.active?'G · '+(flying.byLook?'Лететь по взгляду':'Аркадный режим')+' · Управление':'Управление';
 if(summary.textContent!==label)summary.textContent=label;
 if(flying){
  const hint='E — пульт / пилот · G — сменить режим · '+(flying.byLook?'W / S — вперёд и назад по взгляду':'W / S — вперёд и назад по горизонтали')+
   ' · A / D — вбок · мышь — обзор · пробел — вверх · Shift — вниз · V — вид · R — сброс'+(flying.signal?' · Q — точный полёт · F — к последней точке':flying.mission?' · Летите через кольца':' · T — гонка');
  if(help.querySelector('p').textContent!==hint)help.querySelector('p').textContent=hint;
 }
}
function drawDisplay(t){
 requestAnimationFrame(drawDisplay);const elapsed=lastTick?Math.min((t-lastTick)/1000,.2):0;lastTick=t;
 if(document.querySelector('dialog.vehicle-preview[open]'))return;
 pendingTime+=elapsed;while(pendingTime>=1/60){runtime.tick(1/60);pendingTime-=1/60}
 const limitMs=displayOptions.fps?1000/displayOptions.fps:0;if(limitMs&&t+.25<lastPaint)return;
 const dt=Math.min((t-(drawDisplay.previous||t))/1000,.2);drawDisplay.previous=t;lastPaint=limitMs?(lastPaint&&t-lastPaint<limitMs?lastPaint+limitMs:t+limitMs):0;
 if(!fpsTime)fpsTime=t;
 if(t-fpsTime>=600){$('fpsValue').textContent=Math.round(fpsFrames*1000/(t-fpsTime))+' FPS';fpsTime=t;fpsFrames=0}fpsFrames++;
 if(!runtime.paused)artFrame=Math.floor(t/16.667);const settings=displaySettings();
 if(nativeWorld()){
  const view=ensureWorld();view?.draw(dt,runtime.active,runtime.paused,runtime.actors,p.customAssets,settings,selected);
  renderWatchers();stageInfo(view);const targets=$('worldTargets');const label=runtime.active&&view?.player?'Игрок: '+view.player.a.name+(view.target?' · Камера: '+view.target.a.name:''):'';
  if(targets.textContent!==label)targets.textContent=label;return
 }
 stageInfo(null);if((document.fullscreenElement||$('stageWrap').classList.contains('large-window'))&&['high','ultra'].includes(settings.quality))settings.ratio=Math.max(settings.ratio,Math.min(2,2400/Math.max(1,$('stage').clientWidth)));
 // Sample art at display resolution while collisions stay in 480 × 270 coordinates.
 if(settings.filter==='auto')settings.filter='smooth';
 const cssWidth=$('stage').clientWidth;
 if(cssWidth&&settings.filter!=='pixel'&&['high','ultra'].includes(settings.quality)){
  const limit=settings.quality==='ultra'?3840:2560;
  settings.ratio=Math.min(Math.max(1,limit/cssWidth),Math.max(settings.ratio,Math.min(2,1440/cssWidth)));
 }
 const c=$('stage'),w=Math.max(1,Math.round(c.clientWidth*settings.ratio)),h=Math.max(1,Math.round(c.clientHeight*settings.ratio));
 if(c.width!==w||c.height!==h){c.width=w;c.height=h}c.style.imageRendering=settings.filter==='pixel'?'pixelated':'auto';
 const ctx=c.getContext('2d');ctx.orbizFilter=settings.filter;ctx.setTransform(w/480,0,0,h/270,0,0);drawScene(ctx);
}

function activeWorldSelection(){
 const ids=pickedWorld.size?pickedWorld:new Set([selected]);
 return p.sprites.filter(a=>ids.has(a.id));
}
function topWorldSelection(objects){
 const byId=new Map(p.sprites.map(a=>[a.id,a])),ids=new Set(objects.map(a=>a.id));
 return objects.filter(a=>{
  const seen=new Set([a.id]);for(let parent=a.world?.parent;parent&&!seen.has(parent);parent=byId.get(parent)?.world?.parent){if(ids.has(parent))return false;seen.add(parent)}
  return true;
 });
}
function groupWorld(){
 const members=topWorldSelection(activeWorldSelection());
 if(!worldView||members.length<2||p.sprites.length>=300)return;
 const transforms=members.map(a=>worldView.reparentTransform(a.id));if(transforms.some(t=>!t))return;
 before();
 const group=primitive('group','Группа',0,0,0,[1,1,1],'#729eae');group.world.body='off';
 for(const [i,a] of members.entries()){
  const {position,angles,scale}=transforms[i];
  a.world??=worldObject({shape:modelAsset(a.asset)?'model':'box'});
  [a.x,a.y,a.modelDepth]=position.map(v=>v*12);
  [a.modelPitch,a.modelYaw,a.modelRoll]=angles;a.world.scale=scale.map(n=>n*100/a.size);a.world.parent=group.id;
 }
 p.sprites.push(group);pickedWorld.clear();pickedWorld.add(group.id);selected=group.id;changed();
}
let worldClipboard;
function worldShortcut(e,mod){
 if(runtime.active||!nativeWorld()||document.body.dataset.worldTab!=='scene'||e.altKey||e.target.closest('.script-panel'))return false;
 if(mod&&e.code==='KeyA'){
  const ids=[...$('worldTree').querySelectorAll('[data-object-id]')].map(row=>row.dataset.objectId);
  if(ids.length){
   pickedWorld.clear();
   for(const id of ids.slice(1))pickedWorld.add(id);
   worldSelect(ids[0],false,true);
  }
  return true;
 }
 if(!mod&&(e.key==='Delete'||e.key==='Backspace')){
  const targets=activeWorldSelection();
  if(!targets.length)return false;
  before();
  const ids=new Set(targets.map(a=>a.id));
  for(const a of p.sprites)if(ids.has(a.world?.parent))a.world.parent='';
  p.sprites=p.sprites.filter(a=>!ids.has(a.id));
  pickedWorld.clear();selected=p.sprites[0]?.id;changed();
  return true;
 }
 const mode={KeyW:'translate',KeyE:'rotate',KeyR:'scale'}[e.code];
 if(!mod&&mode&&!document.pointerLockElement&&!worldView?.gizmo.dragging&&!document.querySelector('dialog[open]')){
  if(!e.repeat){$('worldGizmo').value=mode;$('worldGizmo').dispatchEvent(new Event('change'))}return true;
 }
 if(mod&&e.code==='KeyC'){
  const roots=topWorldSelection(activeWorldSelection());
  if(!roots.length)return false;
  worldClipboard=structuredClone({project:p.id,scene:p.sceneKey,source:p.sprites,roots});
  toast('Скопировано объектов: '+roots.length);return true;
 }
 if(mod&&e.code==='KeyV'&&worldClipboard?.project===p.id&&worldClipboard.scene===p.sceneKey){
  duplicateWorld(worldClipboard.roots,worldClipboard.source,true);return true;
 }
 return false;
}
function worldCopyIds(roots,source){
 const ids=new Map();
 function collect(a){if(ids.has(a.id))return;ids.set(a.id,uid());for(const child of source.filter(s=>s.world?.parent===a.id))collect(child)}
 roots.forEach(collect);return ids
}
function worldCopies(source,ids,rootIds,offset=[1,0,0]){
 const copies=[];
 for(const a of source.filter(s=>ids.has(s.id))){
  const next=structuredClone(a);next.id=ids.get(a.id);
  if(rootIds.has(a.id)){next.name=(a.name.slice(0,23)+' копия');next.x+=offset[0]*12;next.y+=offset[1]*12;next.modelDepth=(a.modelDepth||0)+offset[2]*12}
  if(next.world?.spring&&ids.has(next.world.spring))next.world.spring=ids.get(next.world.spring);
  if(next.world?.parent&&ids.has(next.world.parent))next.world.parent=ids.get(next.world.parent);
  next.scripts=a.scripts.map(list=>list.map(cloneBlock));next.positions={};
  uniqueCopiedProcedures(next.scripts);
  next.scripts.forEach((list,i)=>{const at=a.positions[a.scripts[i][0].id];if(at)next.positions[list[0].id]={...at};
   visitBlocks(list,b=>{if(typeof b.params.target==='string'){const target=b.params.target;
    if(target.startsWith('@id:')&&ids.has(target.slice(4)))b.params.target='@id:'+ids.get(target.slice(4));
    else if(['chase3','flyChase','contact3','near3'].includes(b.type)){
     const matches=source.filter(s=>s.name===target);if(matches.length===1&&ids.has(matches[0].id))b.params.target='@id:'+ids.get(matches[0].id);
    }
   }});
  });copies.push(next);
 }
 return copies
}
function duplicateWorld(objects,source=p.sprites,paste=false){
 const roots=topWorldSelection(objects),rootIds=new Set(roots.map(a=>a.id));
 if(!roots.length)return;
 const ids=worldCopyIds(roots,source);
 const grouped=paste&&roots.length>1&&roots.every(a=>a.world?.parent===roots[0].world?.parent);
 if(p.sprites.length+ids.size+Number(grouped)>300){toast('На сцене поместится не больше 300 объектов');return}
 before();const copies=worldCopies(source,ids,rootIds);
 p.sprites.push(...copies);pickedWorld.clear();selected=ids.get(roots[0].id);if(grouped){
  const center=key=>roots.reduce((sum,a)=>sum+(a[key]||0),0)/roots.length;
  const g=primitive('group','Копия группы',center('x')/12+1,center('y')/12,center('modelDepth')/12,[1,1,1],'#729eae');
  g.world.body='off';g.world.parent=roots[0].world?.parent||'';
  for(const a of roots){const b=copies.find(s=>s.id===ids.get(a.id));b.world??=worldObject({shape:modelAsset(b.asset)?'model':'box'});b.world.parent=g.id;b.x-=g.x;b.y-=g.y;b.modelDepth-=g.modelDepth}
  p.sprites.push(g);selected=g.id;
 }
 pickedWorld.add(selected);changed();
}
