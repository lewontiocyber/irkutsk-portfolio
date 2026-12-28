'use strict';

function renderAppearance(panel,a){
 const fields=document.createElement('section');
 fields.className='scene-appearance';
 const choose=document.createElement('select');
 choose.setAttribute('aria-label','Заменить модель');
 choose.add(new Option('Заменить модель…',''));
 const groups=new Map();
 for(const entry of window.OrbizModelBrowser?.catalog()||[]){
  if(!['glb','library','project','shape'].includes(entry.kind))continue;
  if(!groups.has(entry.category)){
   const group=document.createElement('optgroup');
   group.label=entry.category;groups.set(entry.category,group);choose.append(group);
  }
  groups.get(entry.category).append(new Option(entry.title,entry.id));
 }
 choose.onchange=async()=>{
  if(!choose.value)return;
  choose.disabled=true;
  await OrbizModelBrowser.replace(choose.value,a);
  choose.value='';choose.disabled=false;
 };
 fields.append(choose);
 for(const [key,title,type] of [['color','Цвет','color'],['rough','Шероховатость','range'],['metal','Металличность','range'],['emission','Эмиссия','color']]){
  const label=document.createElement('label'),input=document.createElement('input');
  input.type=type;input.min=0;input.max=1;input.step=.01;
  input.value=a.world[key]??'#000000';
  input.setAttribute('aria-label',title);
  let dirty=false;
  input.oninput=()=>{
   if(!dirty)before();
   dirty=true;
   a.world.finish=true;
   a.world[key]=type==='range'?input.valueAsNumber:input.value;
   input.title=input.value;
  };
  input.onchange=()=>{if(!dirty)input.oninput();dirty=false;persist()};
  label.append(title,input);fields.append(label);
 }
 panel.append(fields);
}

// Never tint shared GLB or factory materials in place.
function applyFinish(root,c){
 const copies=new Map();
 function copy(m){
  if(!m?.color)return m;
  if(!copies.has(m)){
   const next=m.clone();
   next.color.set(c.color);next.vertexColors=false;
   next.roughness=c.rough;next.metalness=c.metal;
   next.emissive?.set(c.emission||'#000000');
   copies.set(m,next);
  }
  return copies.get(m);
 }
 const originals=[];
 root.traverse(part=>{
  if(!part.isMesh||!part.material||part!==root&&part.userData.actor&&part.userData.actor!==root.userData.actor)return;
  originals.push([part,part.material]);
  part.material=Array.isArray(part.material)?part.material.map(copy):copy(part.material);
 });
 return ()=>{
  for(const [part,m] of originals)part.material=m;
  copies.forEach(m=>m.dispose());
 };
}

function updateFinish(n,root){
 const c=n.config;
 if(!c.finish&&!n.clearFinish)return;
 const key=c.finish&&[c.color,c.metal,c.rough,c.emission].join('/');
 if(n.finishKey===key&&n.finishRoot===root)return;
 n.clearFinish?.();
 n.finishKey=key;n.finishRoot=root;
 n.clearFinish=key&&root?applyFinish(root,c):null;
}

// The standalone games expect world coordinates. Keep the editable hierarchy intact.
function playSnapshot(){
 const source=snapshot(),view=editorView();
 if(!view)return source;
 for(const a of source.sprites){
  if(!a.world)continue;
  const node=view.nodes.get(a.id);
  if(!node)continue;
  for(let o=node.root;o;o=o.parent)if(!o.visible)a.visible=false;
  if(!a.world.parent&&a.size===100)continue;
  const {position,angles,scale}=view.reparentTransform(a.id);
  [a.x,a.y,a.modelDepth]=position.map(v=>v*12);
  [a.modelPitch,a.modelYaw,a.modelRoll]=angles;
  a.world.scale=scale;a.world.parent='';a.size=100;
 }
 return source;
}

// Same-origin preview only. The standalone bundles still work without the editor.
async function connectScene(frame,source){
 const view=worldView;
 if(!view||playingFile)return;
 const objects=new Map(source.sprites.map(a=>[a.id,a]));
 await Promise.all([...view.nodes.values()].map(n=>n.loading));
 if(!frame.isConnected)return;
 // WebGLAttributes tests typed arrays with instanceof in the player's realm.
 const geometries=new Map();
 function localGeometry(part){
  const source=part.geometry;
  if(!source)return;
  if(!geometries.has(source)){
   const g=source.clone();
   for(const attr of [g.index,...Object.values(g.attributes),...Object.values(g.morphAttributes).flat()]){
    if(!attr)continue;
    const buffer=attr.data||attr;
    buffer.array=frame.contentWindow.structuredClone(buffer.array);
   }
   geometries.set(source,g);
  }
  part.geometry=geometries.get(source);
  if(part.material)part.material=Array.isArray(part.material)?part.material.map(m=>m.clone()):part.material.clone();
 }
 function mount(parent,id,moving=false){
  const n=view.nodes.get(id),a=objects.get(id);
  if(!n||!a||!a.visible)return;
  updateFinish(n,n.skinRoot||n.parityRoot||n.decor||n.mesh);
  const root=n.root.clone(false);
  for(const child of n.root.children){
   if(child.userData.actor&&child.userData.actor!==id)continue;
   if(child.visible)root.add(child.clone(true));
  }
  root.position.set(0,0,0);
  root.rotation.set(...[a.modelPitch,a.modelYaw,a.modelRoll].map(x=>(x||0)*Math.PI/180),'YXZ');
  root.scale.fromArray(a.world.scale);
  if(!moving)root.position.set(a.x/12,a.y/12,(a.modelDepth||0)/12);
  root.traverse(localGeometry);
  parent.add(root);
  return root;
 }
 frame.contentWindow.orbizEditor={objects,mount,applyFinish,districtLayer,...previewBindings(objects,mount)};
}

// Preserve animated parents. Apply authoring offsets beneath the simulation pose.
function previewBindings(objects,mount){
 const find=type=>[...objects.values()].find(a=>a.scripts.flat().some(b=>b.type===type));
 function moving(parent,id,base){
  const a=objects.get(id);
  if(!a)return;
  if(a.world.replaced){
   parent.clear();
   const model=mount(parent,id,true);
   if(model&&base[1]>1)model.position.y=base[1]/2;
   return;
  }
  if(!parent.children.length)return;
  const pivot=new OrbizWorld.workshop.Group();
  pivot.add(...parent.children.slice());
  parent.add(pivot);
  pivot.rotation.set(...[a.modelPitch,a.modelYaw,a.modelRoll].map(x=>(x||0)*Math.PI/180),'YXZ');
  pivot.scale.fromArray(a.world.scale.map((v,i)=>v/base[i]));
  if(a.world.finish)applyFinish(pivot,a.world);
 }
 function alpine(scene,game){
  for(const a of objects.values()){
   if(!a.world||a.world.shape==='group'||!a.visible)continue;
   const types=a.scripts.flat().map(b=>b.type);
   if(types.includes('alpinePlayer')){
    game.d=-(a.modelDepth||0)/12;game.x=a.x/12;
    game.surface=game.floor(game.d,game.x);
    game.y=game.surface.y+a.y/12-1;
    game.checkpoint=game.d;
   }else if(!types.includes('alpinePoint')||a.world.replaced||a.world.finish)mount(scene,a.id);
  }
 }
 return {moving,alpine,find};
}

// District geometry and collision boxes are authored in map coordinates.
function districtLayer(scene,colliders,build,actor,origin,scale){
 if(!actor?.visible||actor.world.replaced)return;
 const pivot=new OrbizWorld.workshop.Group(),content=new OrbizWorld.workshop.Group();
 pivot.position.set(actor.x/12,actor.y/12,(actor.modelDepth||0)/12);
 pivot.rotation.set(...[actor.modelPitch,actor.modelYaw,actor.modelRoll].map(x=>(x||0)*Math.PI/180),'YXZ');
 pivot.scale.fromArray(scale.map((v,i)=>actor.world.scale[i]/v));
 content.position.fromArray(origin).negate();
 pivot.add(content);scene.add(pivot);
 const start=colliders.length;
 const update=build(content,colliders);
 content.updateWorldMatrix(true,true);
 for(const box of colliders.slice(start)){
  const center=pivot.position.clone().set(box.x,box.y,box.z).applyMatrix4(content.matrixWorld);
  const m=content.matrixWorld.elements;
  const [w,h,d]=[0,1,2].map(i=>Math.abs(m[i])*box.w+Math.abs(m[i+4])*box.h+Math.abs(m[i+8])*box.d);
  Object.assign(box,{x:center.x,y:center.y,z:center.z,w,h,d});
 }
 if(actor.world.finish)applyFinish(content,actor.world);
 return update;
}

// Quarry detail meshes are built in world space. Bind them to the same transform as
// the editable collider, even when a group has moved or the original was deleted.
function bindQuarryArt(view,id,origin,scale,...parts){
 const node=view.nodes.get(id);
 if(!node||!node.a.visible||node.config.replaced){
  for(const part of parts)part.visible=false;
  return;
 }
 const pivot=new OrbizWorld.workshop.Group();
 pivot.position.copy(node.root.position);
 pivot.rotation.copy(node.root.rotation);
 pivot.scale.fromArray(scale.map((v,i)=>node.root.scale.getComponent(i)/v));
 parts[0].parent.add(pivot);
 for(const part of parts){
  pivot.add(part);
  part.position.sub(pivot.position.clone().fromArray(origin));
 }
 if(node.config.finish)applyFinish(pivot,node.config);
}

// The quarry batches industrial buildings by geometry. Transform each instance
// before batching so both the painted structure and its sign follow the collider.
function buildQuarryPlant(node,batches,parent,build){
 const start=parent.children.length;
 const counts=Object.fromEntries(Object.entries(batches).map(([k,v])=>[k,v.length]));
 build();
 const {root,config}=node,base=root.scale.toArray();
 const matrix=root.matrix.clone().compose(root.position,root.quaternion,
  root.scale.clone().set(base[0]/34,base[1]/12,base[2]/12));
 matrix.multiply(root.matrix.clone().makeTranslation(-root.position.x,-6,-root.position.z));
 for(const [kind,instances] of Object.entries(batches)){
  for(let i=counts[kind]||0;i<instances.length;i++){
   const [pose,color]=instances[i];
   pose.premultiply(matrix);
   if(config.finish)color.set(config.color);
  }
 }
 for(const sign of parent.children.slice(start))sign.applyMatrix4(matrix);
}
