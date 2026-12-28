'use strict';
// Scene authoring tools. Project data passes through worldObject before loading.
(()=>{
 const proto=OrbizWorld.prototype;
 const {Texture}=OrbizWorld.workshop;
 const edit=()=>!playingFile&&nativeWorld()&&!runtime.active;
 const originalBody=proto.makeBody;
 proto.makeBody=function(n,...args){
  originalBody.call(this,n,...args);
  const c=n.config;
  if(c.mass!=null&&n.collider){
   n.collider.setMass(c.mass);n.collider.setFriction(c.friction);n.collider.setRestitution(c.bounce)
  }
 };
 const step=proto.step;
 proto.step=function(...args){
  for(const n of this.nodes.values()){
   const c=n.config;
   if(!c.spring||!n.body?.isDynamic())continue;
   const other=this.nodes.get(c.spring)?.body;if(!other||other===n.body)continue;
   const pos=n.body.translation(),to=other.translation(),v=n.body.linvel(),w=other.linvel();
   const delta=n.root.position.clone().set(to.x-pos.x,to.y-pos.y,to.z-pos.z);
   const distance=delta.length();if(distance<.001)continue;
   delta.divideScalar(distance);
   const speed=(w.x-v.x)*delta.x+(w.y-v.y)*delta.y+(w.z-v.z)*delta.z;
   delta.multiplyScalar(limit((distance-c.rest)*c.stiff+speed*Math.sqrt(c.stiff),-2000,2000)/60);
   n.body.applyImpulse(delta,true);if(other.isDynamic())other.applyImpulse(delta.negate(),true)
  }
  return step.apply(this,args)
 };
 let normals;
 function relief(){
  if(normals)return normals;
  const canvas=document.createElement('canvas');canvas.width=canvas.height=128;
  const ctx=canvas.getContext('2d'),pixels=ctx.createImageData(128,128);
  for(let i=0;i<16384;i++){
   const x=i%128,y=i>>7;
   pixels.data.set([128+54*Math.sin(x*Math.PI/8),128+54*Math.sin(y*Math.PI/8),242,255],4*i)
  }
  ctx.putImageData(pixels,0,0);normals=new Texture(canvas);normals.needsUpdate=true;return normals
 }
 function sculpt(n){
  const geom=n.mesh?.geometry,attr=geom?.attributes.position;
  if(!attr||attr.count!==1089||n.heights===n.config.heights)return;
  if(!n.originalY)n.originalY=Array.from({length:attr.count},(_,i)=>attr.getY(i));
  n.heights=n.config.heights;
  for(let i=0;i<attr.count;i++)attr.setY(i,n.heights?n.heights[i]/1000:n.originalY[i]);
  attr.needsUpdate=true;geom.computeVertexNormals();geom.computeBoundingSphere();geom.computeBoundingBox()
 }
 // Linear HDR sky for rough and glossy reflections. Three converts it to PMREM.
 function environment(view,space){
  const previous=view.studioSky;
  view.scene.environment=null;view.studioSky=null;previous?.dispose();
  if(!space?.reflection||!view.renderer.extensions.has('EXT_color_buffer_float'))return;
  const data=new Float32Array(256*128*4),sun=view.sun.position.clone().normalize();
  const base=view.sun.color.clone().set(space.sky),key=view.sun.color;
  for(let y=0;y<128;y++)for(let x=0;x<256;x++){
   const a=(x/256-.5)*2*Math.PI,b=(y/128-.5)*Math.PI,h=Math.sin(b);
   const dot=Math.cos(b)*(Math.cos(a)*sun.x+Math.sin(a)*sun.z)+h*sun.y;
   const disk=space.sun*(16*Math.pow(Math.max(0,dot),320)+.25*Math.pow(Math.max(0,dot),8));
   const i=(y*256+x)*4;
   for(const [j,ch] of ['r','g','b'].entries())data[i+j]=(h<0?.055:base[ch]*(.35+.44*(1-h)))*space.fill+key[ch]*disk;
   data[i+3]=1
  }
  const map=new Texture({data,width:256,height:128});
  // Three.js FloatType, EquirectangularReflectionMapping and LinearFilter.
  Object.assign(map,{isDataTexture:true,type:1015,mapping:303,flipY:false,generateMipmaps:false,minFilter:1006,magFilter:1006});
  map.needsUpdate=true;view.scene.environment=view.studioSky=map
 }
 // One merged mesh per vegetation layer. Far terrain retains its trees.
 function scatter(n,view){
  const settings=n.config,geom=n.mesh?.geometry;
  if(!geom||geom.attributes.position.count!==1089)return;
  const vegetation=settings.vegetation||0;
  if(!vegetation&&!n.plants)return;
  if(n.plantData!==settings.heights||n.density!==vegetation){
   for(const part of n.plants||[]){part.removeFromParent();part.geometry.dispose();part.material.dispose()}
   n.plants=[];n.plantData=settings.heights;n.density=vegetation;
   if(!vegetation)return;
   const {Box,Mesh,Material}=OrbizWorld.workshop;
   let seed=27;const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
   for(const grass of [false,true]){
    const g=new Box().toNonIndexed(),Attr=g.attributes.position.constructor;
    const xyz=[],colors=[],pos=geom.attributes.position;
    function triangle(a,b,c,color){xyz.push(...a,...b,...c);colors.push(...color,...color,...color)}
    for(let i=0;i<vegetation*(grass?90:4);i++){
     const cell=1+Math.floor(rnd()*31)+33*(1+Math.floor(rnd()*31));
     const x=pos.getX(cell),z=pos.getZ(cell),y=pos.getY(cell)-.004;
     const height=(.65+rnd()*.6)*(grass?.056:.53),r=grass?.004:.034;
     const color=grass?[.15,.32+rnd()*.31,.04]:[.025,.12+rnd()*.12,.07];
     const tiers=grass?1:3;
     for(let tier=0;tier<tiers;tier++){
      const scale=r*(1-.21*tier),floor=y+tier*height*.24;
      for(let side=0;side<(grass?2:6);side++){
       const point=k=>[x+Math.sin(k*Math.PI/3)*scale,floor,z+Math.cos(k*Math.PI/3)*scale];
       triangle(point(side),point(side+1),[x+(grass?.003:0),floor+height/(grass?1:2),z],color)
      }
     }
    }
    g.clearGroups();g.deleteAttribute('uv');g.deleteAttribute('normal');
    g.setAttribute('position',new Attr(new Float32Array(xyz),3));g.setAttribute('color',new Attr(new Float32Array(colors),3));g.computeVertexNormals();
    const m=new Mesh(g,new Material({vertexColors:true,side:2,roughness:.93}));
    m.userData.actor=n.a.id;m.castShadow=!grass;m.receiveShadow=true;m.raycast=()=>{};
    n.root.add(m);n.plants.push(m)
   }
  }
  if(n.plants?.length){
   const d=n.root.getWorldPosition(view.camera.position.clone()).distanceTo(view.camera.position);
   n.plants[1].visible=d<33;n.plants[0].visible=d<110
  }
 }
 const sync=proto.sync;
 proto.sync=function(...args){
  const result=sync.apply(this,args);
  for(const n of this.nodes.values()){
   const c=n.config,m=n.mesh?.material;
   if(c.shape==='terrain'){sculpt(n);scatter(n,this)}
   if(m&&m.isMeshStandardMaterial&&(n.lastFinish!==c||n.lastMaterial!==m)){
    n.lastFinish=c;n.lastMaterial=m;
    if(!this.playing||c.relief){
     m.metalness=c.metal;m.roughness=c.rough;
     if(c.relief||n.usedRelief){m.normalMap=c.relief?relief():null;m.needsUpdate=true;n.usedRelief=c.relief}
    }
   }
   updateFinish(n,n.skinRoot||n.parityRoot||n.decor||n.mesh);
   if(!this.playing&&c.locked&&this.gizmo.object===n.root)this.gizmo.detach();
   if(this.playing&&c.distance&&n.root.visible){
    const d=n.root.getWorldPosition(this.camera.position.clone()).distanceToSquared(this.camera.position);
    n.root.visible=d<c.distance*c.distance
   }
  }
  for(const entry of this.flow?.props||[])if(entry.model){entry.config=entry.n.config;updateFinish(entry,entry.model)};
  return result
 };
 const reset=proto.reset;
 proto.reset=function(space){
  const result=reset.apply(this,arguments);
  if(!space?.lighting){this.sun.position.set(12,20,8);this.sun.color.set(16773079)}
  if(space?.lighting){
   this.sun.intensity=space.sun;this.sun.color.set(space.tint);
   this.sun.position.set(Math.sin(space.azimuth)*12,space.altitude,Math.cos(space.azimuth)*12);
   this.ambient.intensity=space.fill;
   this.sun.shadow.bias=-.00024;this.sun.shadow.normalBias=.024;
  }
  environment(this,space);
  return result
 };
 if(playingFile)return;
 const ui=(tag,txt='',parent)=>{const el=document.createElement(tag);el.textContent=txt;parent?.append(el);return el};
 const button=(parent,txt,fn)=>{const b=ui('button',txt,parent);b.type='button';b.className='outline';b.onclick=fn;return b};
 const row=parent=>{const el=ui('div','',parent);el.style.cssText='display:flex;gap:7px;flex-wrap:wrap;align-items:center;margin:8px 0';return el};
 function input(parent,label,val,min,max,step=.01){
  const line=ui('label',label,parent);line.className='world-field';
  const f=ui('input','',line);f.type=typeof val==='boolean'?'checkbox':typeof val==='string'?'color':'number';
  if(f.type==='checkbox')f.checked=val;
  else{f.value=val;if(f.type==='number'){f.min=min;f.max=max;f.step=step}}
  return f
 }
 function save(body,apply){
  button(row(body),'Применить',()=>{
   for(const f of body.querySelectorAll('input[type=number]'))if(!Number.isFinite(f.valueAsNumber)||f.valueAsNumber<+f.min||f.valueAsNumber>+f.max){f.focus();return toast('Диапазон: '+f.min+' … '+f.max)}
   if(!edit())return;
   before();apply();$('dialog').close();changed()
  }).className='primary'
 }
 function components(a){
  const c=worldObject(a.world||{}),body=dialog('Компоненты · '+a.name);
  ui('b','Материал · PBR',body);
  const color=input(body,'Цвет',c.color),metal=input(body,'Металличность',c.metal,0,1),rough=input(body,'Шероховатость',c.rough,0,1);
  const bump=input(body,'Рельеф сетки · примитивы',!!c.relief);
  const styles=row(body);
  for(const [title,m,r] of [['Сталь',.85,.23],['Глина',0,.91],['Лак',.12,.16]])button(styles,title,()=>{metal.value=m;rough.value=r});
  ui('b','Коллайдер и физика',body);
  optionsRow(body,'Режим',bodyTypes,c.body,v=>c.body=v);
  const mass=input(body,'Масса, кг',c.mass??1,.01,1000),friction=input(body,'Трение',c.friction??.6,0,2),bounce=input(body,'Упругость',c.bounce??.1,0,1);
  optionsRow(body,'Пружина к объекту',Object.fromEntries([['','Нет'],...p.sprites.filter(s=>s!==a&&s.world?.shape!=='group').map(s=>[s.id,s.name])]),c.spring||'',v=>c.spring=v);
  const rest=input(body,'Длина, м',c.rest??2,.01,200),stiff=input(body,'Жёсткость, Н/м',c.stiff??15,1,200);
  note(body,'Пружина действует на динамическое тело. Цели нужен коллайдер.');
  const distance=input(body,'Скрывать дальше, м · 0 выкл.',c.distance||0,0,5000,1);
  const locked=input(body,'Заблокировать манипулятор',!!c.locked),visible=input(body,'Виден в сцене',a.visible!==false);
  save(body,()=>{a.visible=visible.checked;a.world=worldObject({...c,color:color.value,metal:+metal.value,rough:+rough.value,relief:bump.checked,locked:locked.checked,mass:+mass.value,friction:+friction.value,bounce:+bounce.value,rest:+rest.value,stiff:+stiff.value,distance:+distance.value})})
 }
 function lighting(){
  const s=p.space,body=dialog('Освещение сцены');
  const sky=input(body,'Небо',s.sky),tint=input(body,'Солнце',s.tint||'#fff0b9'),sun=input(body,'Яркость',s.sun??2.4,0,10),fill=input(body,'Заполняющий свет',s.fill??1.7,0,6);
  const reflection=input(body,'Отражения HDR-неба',!!s.reflection);
  const dir=input(body,'Азимут, °',Math.round((s.azimuth??.7)*180/Math.PI),-360,360,1),alt=input(body,'Высота источника',s.altitude??12,1,50);
  const bar=row(body);
  for(const [name,values] of [['Утро',['#adcfe6','#ffdfbd',2.4,1.6,70,9]],['Закат',['#e8a58e','#ffac64',3.1,1.2,-80,4]],['Луна',['#14223f','#96baff',1.1,.55,-20,16]]])button(bar,name,()=>[sky,tint,sun,fill,dir,alt].forEach((f,i)=>f.value=values[i]));
  save(body,()=>{Object.assign(s,{lighting:true,reflection:reflection.checked,sky:sky.value,tint:tint.value,sun:+sun.value,fill:+fill.value,azimuth:+dir.value*Math.PI/180,altitude:+alt.value});lastWorldProject=''})
 }
 function terrain(a){
  const n=editorView()?.nodes.get(a.id),attr=n?.mesh?.geometry.attributes.position;
  if(attr?.count!==1089)return toast('Выберите ландшафт');
  const body=dialog('Кисть рельефа · '+a.name),canvas=ui('canvas','',body);
  canvas.width=canvas.height=330;canvas.style.cssText='display:block;width:min(100%,330px);margin:auto;touch-action:none;cursor:crosshair;border-radius:12px';
  const ctx=canvas.getContext('2d'),heights=Array.from({length:1089},(_,i)=>Math.round(attr.getY(i)*1000));
  const size=input(body,'Радиус кисти',4,1,14,1),power=input(body,'Сила',30,1,160,1);
  const plants=input(body,'Сосны и трава · плотность',a.world.vegetation||0,0,5,1);
  let mode=1;optionsRow(body,'Кисть',{up:'Поднять',down:'Опустить',flat:'Сгладить'},'up',v=>mode=v==='flat'?0:v==='up'?1:-1);
  const paint=()=>heights.forEach((h,i)=>{ctx.fillStyle='hsl('+(150-h*.09)+' 39% '+limit(44+h*.055,13,86)+'%)';ctx.fillRect(i%33*10,Math.floor(i/33)*10,10,10)});
  function stroke(e){
   const b=canvas.getBoundingClientRect(),x=(e.clientX-b.left)/b.width*33-.5,y=(e.clientY-b.top)/b.height*33-.5;
   const target=heights[limit(Math.round(y),0,32)*33+limit(Math.round(x),0,32)];
   heights.forEach((v,i)=>{
    const f=Math.max(0,1-Math.hypot(i%33-x,Math.floor(i/33)-y)/Math.max(1,+size.value));
    heights[i]=limit(Math.round(v+f*(mode?mode*power.value:(target-v)*.6)),-1000,1000)
   });paint()
  }
  canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);stroke(e)};
  canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))stroke(e)};paint();
  button(row(body),'Выровнять всё',()=>{heights.fill(0);paint()});
  save(body,()=>{a.world.vegetation=Math.round(+plants.value);a.world.heights=heights;a.world.surface='plain';lastWorldProject=''})
 }
 function timeline(a){
  const body=dialog('Ключевые кадры · '+a.name);
  const stack=a.scripts.find(s=>s.length===2&&s[0].type==='start'&&s[1].type==='space_modelTimeline'&&s[1].body.every(b=>b.type==='space_modelKeyframe'));
  const keys=structuredClone(stack?.[1].body||[]);
  note(body,'Переход от исходной позы по времени в секундах. Кадры сохраняются в блоках и запускаются при старте.');
  const list=ui('div','',body),track=ui('div','',body);
  track.style.cssText='margin:12px 0;display:flex;gap:2px;height:22px';
  let index=0;
  function add(){
   keys.push(block('space_modelKeyframe',{x:a.x/12,y:a.y/12,z:(a.modelDepth||0)/12,rx:a.modelPitch||0,ry:a.modelYaw||0,rz:a.modelRoll||0,sec:1}));
   index=keys.length-1;draw()
  }
  function draw(){
   list.replaceChildren();track.replaceChildren();
   keys.forEach((k,i)=>{
    const btn=button(track,String(i+1),()=>{index=i;draw()});btn.style.cssText='min-width:22px;padding:0;flex:'+Math.max(.1,k.params.sec)+';background:'+(i===index?'#6751bf':'#374358')+';color:white'
   });
   const k=keys[index];if(!k)return;
   const fields=[['sec','Переход, с',0,60],['x','X, м'],['y','Y, м'],['z','Z, м'],['rx','X, °',-360,360],['ry','Y, °',-360,360],['rz','Z, °',-360,360]];
   for(const [key,label,min=-10000,max=10000] of fields){
    const f=input(list,label,k.params[key],min,max);f.oninput=()=>{if(Number.isFinite(f.valueAsNumber))k.params[key]=limit(+f.value,min,max)};
    if(key==='sec')f.onchange=()=>track.children[index].style.flex=Math.max(.1,k.params.sec)
   }
  }
  track.style.overflowX='auto';
  const bar=row(body);
  button(bar,'+ Кадр',()=>keys.length<64?add():toast('До 64 кадров'));
  button(bar,'Удалить кадр',()=>{keys.splice(index,1);index=Math.max(0,index-1);draw()});
  if(keys.length)draw();else add();
  save(body,()=>{
   if(stack){if(keys.length)stack[1].body=keys;else a.scripts.splice(a.scripts.indexOf(stack),1)}
   else if(keys.length)a.scripts.push([block('start'),block('space_modelTimeline',{},keys)])
  })
 }
 function presets(){
  const body=dialog('Префабы проекта'),key='orbiz-prefabs-'+p.id;
  let data=[];try{data=JSON.parse(localStorage.getItem(key)||'[]')}catch{}
  const store=()=>{try{localStorage.setItem(key,JSON.stringify(data));presets()}catch{toast('Недостаточно места в браузере')}};
  note(body,'Локальные копии объектов с дочерними элементами и блоками. Модели остаются в ресурсах проекта.');
  const roots=topWorldSelection(activeWorldSelection());
  if(roots.length)button(row(body),'Сохранить выделение',()=>{
   const ids=worldCopyIds(roots,p.sprites),items=structuredClone(p.sprites.filter(a=>ids.has(a.id)));
   for(const item of items)if(item.world&&!ids.has(item.world.parent))item.world.parent='';
   data.push({name:roots[0].name,ids:roots.map(s=>s.id),items});store()
  });
  data.forEach((entry,i)=>{
   const line=row(body);ui('b',entry.name+' · '+entry.items.length,line);
   button(line,'Вставить',()=>{
    if(entry.items.some(s=>!['characters','props'].some(k=>assets(k,p.customAssets).some(a=>a.id===s.asset))))return toast('В проекте нет исходной модели');
    $('dialog').close();duplicateWorld(entry.items.filter(s=>entry.ids.includes(s.id)),entry.items)
   });
   button(line,'Удалить копию',e=>{if(e.target.textContent!=='Подтвердить'){e.target.textContent='Подтвердить';return}data.splice(i,1);store()})
  })
 }
 const profile=ui('output','',$('stageWrap'));profile.hidden=true;
 profile.style.cssText='position:absolute;top:12px;left:12px;z-index:8;white-space:pre;pointer-events:none;background:#121929df;border-radius:9px;padding:10px 14px;color:#f5f8ff;font:12px/1.55 monospace';
 const oldTools=worldTools;worldTools=function(){oldTools();if(!nativeWorld())profile.hidden=true};
 let prev=0,count=0;
 const draw=proto.draw;
 proto.draw=function(...args){
  const value=draw.apply(this,args);
  if(profile.hidden)return value;
  const now=performance.now();count++;
  if(now-prev>650){
   const {render,memory}=this.renderer.info;
   profile.textContent=Math.round(count*1000/(now-prev))+' FPS   '+((now-prev)/count).toFixed(1)+' мс\n'+render.calls+' вызовов   '+render.triangles+' треуг.\n'+memory.geometries+' геометрий   '+memory.textures+' текстур\n'+this.nodes.size+' объектов   '+(this.batches?.length||0)+' пакетов';
   prev=now;count=0
  }
  return value
 };
 function menu(){
  if(!edit())return toast('Остановите игру для редактирования');
  const a=actor(),body=dialog('Студия 3D');
  if(a){
   ui('b',a.name,body);const bar=row(body);
   button(bar,'Компоненты',()=>components(a));button(bar,'Ключевые кадры',()=>timeline(a));
   if(a.world?.shape==='terrain')button(bar,'Кисть рельефа',()=>terrain(a));
   button(bar,a.visible?'Скрыть':'Показать',()=>{before();a.visible=!a.visible;$('dialog').close();changed()})
  }
  ui('b','Сцена',body);const bar=row(body);
  button(bar,'Освещение',lighting);button(bar,'Префабы',presets);
  button(bar,'Создать ландшафт',()=>{
   if(p.sprites.length>=300)return toast('Нет места на сцене');
   before();const obj=primitive('terrain','Рельеф',0,0,0,[18,3,18],'#679258');
   p.sprites.push(obj);selected=obj.id;pickedWorld.clear();$('dialog').close();changed();terrain(obj)
  });
  button(bar,profile.hidden?'Показать профайлер':'Скрыть профайлер',()=>{profile.hidden=!profile.hidden;prev=performance.now();count=0;$('dialog').close()});
  note(body,'Двойной щелчок — фокус. Перетащите строку на объект, чтобы назначить родителя. Удерживайте Shift при сбросе, чтобы вернуть объект в корень.')
 }
 const launch=button($('worldBar'),'Студия 3D',menu);launch.id='sceneStudio';$('worldBar').prepend(launch);
})();
