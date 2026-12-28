'use strict';
// Reuse the game's meshes, camera and editable actor roots without starting its simulation.
(()=>{
 const sizes={gauge:[3.2,2.25,.25],cup:[.38,.55,.38],market:[1.6,2,1.35],finish:[3,14,3],truck:[5,3,2.6],gate:[6,4,.65],lamp:[.4,6,.4],ladder:[.5,3.5,1.6],part:[1,1,1],rock:[1,1,1]};
 const {makeFactory,Texture,Box,Mesh,Material}=OrbizWorld.workshop;
 const factory=makeFactory(),maps=new Map(),templates=new Map();
 function map(name){
   if(maps.has(name))return maps.get(name);
   const img=document.createElement('canvas');img.width=img.height=256;
   const c=img.getContext('2d');c.fillStyle='#eee';c.fillRect(0,0,256,256);
   let seed=421;
   function random(){seed=seed*16807%2147483647;return seed/2147483647}
   for(let i=0;i<6000;i++){
     c.fillStyle='rgba(12,21,32,'+random()*.2+')';
     c.fillRect(random()*256,random()*256,name==='wood'?random()*64:2,1)
   }
   for(let y=0;y<256;y+=32){
     if(name==='water'){
       c.fillStyle='#e7ffff';c.fillRect(0,y,256,32);
       for(let j=0;j<20;j++){c.fillStyle=random()>.6?'#fff':'#9fcee7';c.fillRect(random()*256,y+random()*32,random()*35,1)}
     }else{
       c.fillStyle='#10192288';c.fillRect(0,y,256,1);
       for(let x=0;x<256;x+=64){
         if(name==='brick')c.fillRect(x+y%64,y,2,32);
         if(name==='metal'){c.fillRect(x,y,1,32);c.fillRect(x+4,y+4,3,3)}
         if(name==='windows'){c.fillStyle='#132031';c.fillRect(x+3,y+3,58,25);
           for(let j=0;j<3;j++){c.fillStyle=random()>.65?'#fff4bf':'#638298';c.fillRect(x+5+j*18,y+5,16,19)}}
       }
     }
   }
   const texture=new Texture(img);maps.set(name,texture);return texture
 }
 function shape(kind){
   if(templates.has(kind))return templates.get(kind).clone();
   let g;
   function box(x,y,z,a,b,c,color){
     const m=new Mesh(new Box(a,b,c),new Material({color}));m.position.set(x,y,z);
     if(!g)g=m;else g.add(m)
   }
   if(kind==='car'||kind==='toy'){
     box(0,-.19,0,.98,.74,.92,kind==='toy'?0x566749:0xb03428);
     box(0,.375,.16,.88,.58,.57,0x233d58);box(0,.73,.16,.89,.14,.56,kind==='toy'?0x566749:0xb03428);
     for(const a of [-1,1])for(const b of [-1,1])box(a*.45,-.5,b*.31,.2,.31,.12,0x13181e);
     if(kind==='toy'){box(0,.54,0,.7,.4,.7,0x3d4a38);box(0,.95,.4,.12,.12,.7,0x1b2420)}
   }else if(kind==='hall'){
     box(0,0,0,1,1,1,0x7699a6);box(0,.48,0,1.04,.08,1.04,0x2c3b44);
     box(0,-.2,.52,.55,.7,.04,0x1d2a33);box(0,.28,.53,.62,.06,.05,0xc9a15a);
   }else if(kind==='tower'){
     box(0,0,0,1,1,1,0xd7cdb5);g.material.map=map('windows');
     for(const y of [-.28,-.08,.12,.32])box(0,y,0,1.04,.04,1.04,0x8d8474);
   }else{
     box(0,0,0,1,1,1,0xebe4da);g.material.map=map('windows');
     box(0,.505,0,1.03,.035,1.03,0x364459);box(.19,.57,.18,.3,.11,.36,0x788591);
     for(const x of [-.49,.49])for(const z of [-.49,.49])box(x,0,z,.045,1,.045,0x9ca5ae);
     if(kind==='house'){box(0,.62,0,.42,.22,.42,0xb77242);box(.28,.2,.51,.18,.28,.04,0x3a2a22)}
   }
   templates.set(kind,g);return g.clone()
 }
 // Imported GLBs and game props share materials. Give only the edited object a copy.
 function restoreSurface(n){
   if(!n.finish)return;
   for(const [part,material] of n.finish.originals)part.material=material;
   for(const m of n.finish.clones.values())m.dispose();
   n.finish=null
 }
 function finishModel(n,root){
   if(!root)return;
   const style=n.a.world?.surface||'auto';
   if(n.finish?.root===root&&n.finish.style===style)return;
   restoreSurface(n);
   if(style==='auto')return;
   const originals=[],clones=new Map();
   const material=source=>{
     if(!source)return source;
     if(!clones.has(source)){
       const m=source.clone();
       m.map=style==='plain'?null:map(style);
       if(m.color)m.color.lerp(new m.color.constructor(n.config.color),.3);
       clones.set(source,m)
     }
     return clones.get(source)
   };
   root.traverse(part=>{
     if(!part.isMesh||!part.material||part.material.transparent&&part.material.opacity<.85)return;
     const m=part.material;
     originals.push([part,m]);
     part.material=Array.isArray(m)?m.map(material):material(m)
   });
   n.finish={root,style,originals,clones}
 }
 function prepare(n){
   if(n.skinRoot)return finishModel(n,n.skinRoot);
   if(n.config.replaced)return;
   const {a,mesh}=n;if(!mesh||!mesh.material||Array.isArray(mesh.material))return;
   if(n.designScripts!==a.scripts){
     n.designScripts=a.scripts;
     const blocks=(a.scripts||[]).flat();
     const prop=blocks.find(b=>b.type==='flowProp'||b.type==='prefab3');
     const kind=prop?.params?.kind;
     const design=prop?.type==='flowProp'&&Object.hasOwn(sizes,kind)?kind:
       prop?.type==='prefab3'&&['house','small','tower','car','toy','hall'].includes(kind)?kind:null;
     if(n.designKey!==design){
       restoreSurface(n);n.decor?.removeFromParent();n.decor=null;n.designKey=design;
       if(design){
         const real=Object.hasOwn(sizes,design);
         const art=real?factory(design):shape(design);
         if(real){const [x,y,z]=sizes[design];art.position.y=-.5;art.scale.set(1/x,1/y,1/z)}
         art.traverse(child=>child.userData.actor=a.id);n.root.add(art);n.decor=art
       }
     }
     n.defaultSkin=blocks.some(b=>b.type==='flowPool')?'water':blocks.some(b=>b.type==='flowLand')?'metal':'';
   }
   if(n.decor){mesh.visible=false;finishModel(n,n.decor);return}
   const tex=a.world?.surface||'auto';
   const style=tex==='auto'?n.defaultSkin:tex;
   if(n.appliedStyle!==style){
     n.appliedStyle=style;
     if(!n.original)n.original=mesh.material;
     if(style&&style!=='plain'){
       if(!n.textured)n.textured=n.original.clone();
       mesh.material=n.textured;mesh.material.map=map(style);
       mesh.material.color.set(style==='water'? '#48a7ce':n.config.color);
       mesh.material.needsUpdate=true
     }else mesh.material=n.original
   }
 }
 let basin=null;
 function unmount(){
   if(!basin)return;
   const cached=new Set();
   basin.root.traverse(o=>{
     if(o.isInstancedMesh)o.dispose();
     if(o.geometry)cached.add(o.geometry);
     for(const m of [o.material].flat())if(m){cached.add(m);if(m.map)cached.add(m.map)}
   });
   cached.forEach(r=>r.dispose());
   basin.root.removeFromParent();basin=null
 }
 function valley(view){
   if(basin||!window.studioValley||!view.scene)return;
   const ground=[];
   let pool;
   for(const n of view.nodes.values()){
     for(const b of (n.a.scripts||[]).flat()){
       if(b.type==='flowLand')ground.push({p:b.params,n});
       if(b.type==='flowPool')pool={p:b.params,n}
     }
   }
   if(!pool||!ground.some(d=>d.p.kind==='mill'))return;
   const root=new OrbizWorld.workshop.Group();
   basin={root,ground,pool,w:{scene:{fog:{}}}};
   window.studioValley(basin);
   const base=new Mesh(new Box(232,.4,205),new Material({color:0x43643a}));
   base.position.y=-13.7;root.add(base);
   view.scene.add(root);
 }
 const proto=OrbizWorld.prototype,sync=proto.sync,reset=proto.reset,remove=proto.remove;
 function clear(n){
   n.clearFinish?.();n.clearFinish=null;n.finishKey=null;
   restoreSurface(n);
   if(n.decor){n.decor.removeFromParent();n.decor=null;n.designKey=null}
   if(n.original)n.mesh.material=n.original;
   n.textured?.dispose();n.original=n.textured=null;n.appliedStyle=n.designScripts=null
 }
 proto.reset=function(...args){unmount();this.checkedMap=null;this.nodes?.forEach(clear);return reset.apply(this,args)};
 proto.remove=function(n){clear(n);return remove.call(this,n)};
 proto.sync=function(...args){
   const edit=!this.playing&&!runtime.active;
   if(playingFile)this.hideGuides=true;
   if(!edit&&this.wasDesign){this.checkedMap=null;unmount()}
   if(!edit&&this.wasDesign)this.nodes.forEach(n=>{if(n.decor)n.mesh.visible=true;clear(n)});
   this.wasDesign=edit;
   const value=sync.apply(this,args);
   if(edit){this.nodes.forEach(prepare);if(!this.checkedMap||this.checkedMap!==p.id){this.checkedMap=p.id;valley(this)}}
   else {
    for(const entry of this.flow?.props||[])if(entry.model)finishModel(entry.n,entry.model);
    this.nodes.forEach(n=>{
     if(n.skinRoot)return finishModel(n,n.skinRoot);
     const style=n.a.world?.surface;
     if(style&&style!=='auto'&&style!=='plain'&&n.mesh?.material&&!n.textured){
       n.original=n.mesh.material;n.textured=n.original.clone();n.textured.map=map(style);n.mesh.material=n.textured
     }
    });
   }
   return value
 }
 if(playingFile){
   proto.select=function(){if(this.gizmo.object)this.gizmo.detach()};
   return
 }
 const fly=actionButton('Полёт',()=>{
   if(!worldView||runtime.active)return;
   const c=worldView.canvas;c.focus();
   if(!c.requestPointerLock)return toast('Захват мыши недоступен');
   c.requestPointerLock()?.catch(()=>toast('Разреши захват мыши в браузере'))
 },'outline');
 fly.title='Мышь — обзор · WASD — полёт · E/Q — вверх/вниз · Shift — быстрее · Esc — выход';
 let flying=false;
 document.addEventListener('pointerlockchange',()=>{
   flying=!runtime.active&&document.pointerLockElement===worldView?.canvas;
   fly.setAttribute('aria-pressed',String(flying));
   if(flying)toast(fly.title,4000)
 });
 document.addEventListener('mousemove',e=>{
   if(!flying||runtime.active)return;
   const {camera,orbit}=worldView;
   const v=orbit.target.clone().sub(camera.position),r=Math.max(.5,v.length());
   const yaw=Math.atan2(v.x,-v.z)+e.movementX*.002;
   const angle=Math.max(-1.54,Math.min(1.54,Math.asin(v.y/r)-e.movementY*.002));
   orbit.target.copy(camera.position).add(v.set(Math.sin(yaw)*Math.cos(angle),Math.sin(angle),-Math.cos(yaw)*Math.cos(angle)).multiplyScalar(r));
   orbit.update()
 });
 const scripts=actionButton('Все скрипты',()=>{
   const body=dialog('Скрипты сцены');
   const search=document.createElement('input');search.className='dialog-input';search.placeholder='Название объекта или блока';
   const list=document.createElement('div');body.append(search,list);
   const rows=p.sprites.map(a=>[a,a.scripts.map(stack=>stack.map(b=>definitions[b.type]?.[1]||b.type).join(' → '))]);
   function fill(){
     list.replaceChildren();
     for(const [a,lines] of rows){
      if(!lines.length||![a.name,...lines].join(' ').toLowerCase().includes(search.value.toLowerCase()))continue;
      const btn=actionButton(a.name+' · '+lines.length,()=>{$('dialog').close();worldSelect(a.id,false);selectWorldMode('blocks')},'outline');
      list.append(btn);
      for(const line of lines){const row=document.createElement('p');row.textContent=line;list.append(row)}
     }
   }
   search.oninput=fill;fill()
 },'outline');
 $('worldBar').append(fly,scripts);
})();
