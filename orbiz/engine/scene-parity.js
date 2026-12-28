'use strict';
// Unity-style scene parity: every built-in game opens with its live models,
// selectable hierarchy objects, and edits that survive Play.
(()=>{
 if(typeof OrbizWorld==='undefined'||!OrbizWorld.workshop)return;
 const kit=OrbizWorld.workshop;
 const {Group,Mesh,Material,Box,Cylinder,BufferGeometry,BufferAttribute,Texture,Loader,Bounds,Color}=kit;
 const CYL=Cylinder||Box;

 function mat(color,extra){return new Material({color,roughness:.72,metalness:.04,...extra})}
 function box(parent,x,y,z,w,h,d,color){
  const m=new Mesh(new Box(w,h,d),mat(color));
  m.position.set(x,y,z);m.castShadow=m.receiveShadow=true;parent.add(m);return m;
 }
 function cyl(parent,x,y,z,r,h,color,rx=0,rz=0){
  const geo=Cylinder?new Cylinder(r,r,h,12):new Box(r*2,h,r*2);
  const m=new Mesh(geo,mat(color));
  m.position.set(x,y,z);m.rotation.x=rx;m.rotation.z=rz;m.castShadow=true;parent.add(m);return m;
 }
 function mark(root,id){root.traverse(o=>{o.userData.actor=id});return root}

 function personMesh(color,pilot){
  const g=new Group(),skin=0xe2a37d,dark=0x1b242c;
  cyl(g,0,1,0,.3,.86,color);
  box(g,0,1.49,0,.43,.39,.39,skin);
  cyl(g,0,1.68,0,.23,.14,dark);
  if(pilot){box(g,0,1.55,-.17,.49,.18,.16,dark);box(g,0,1.55,-.26,.34,.09,.02,0x57d5cb)}
  for(const s of [-1,1]){
   cyl(g,s*.14,.75,0,.11,.66,dark);
   cyl(g,s*.31,1.23,0,.09,.42,color);
  }
  return g;
 }
 function droneMesh(color){
  const g=new Group();
  box(g,0,0,0,.42,.12,.42,color||0xff6037);
  box(g,0,.08,0,.18,.08,.18,0x1b242c);
  for(const [x,z] of [[-.38,-.38],[.38,-.38],[-.38,.38],[.38,.38]]){
   box(g,x,0,z,.46,.04,.06,0x2a333c);
   cyl(g,x,.04,z,.2,.03,0xd7e2ea);
  }
  return g;
 }
 function hutMesh(color){
  const g=new Group();
  box(g,0,0,0,1,1,1,color||0x755744);
  for(const s of [-1,1]){
   const roof=box(g,s*.25,.62,0,.62,.12,1.12,0xc0c7bb);
   roof.rotation.z=-s*.34;
  }
  box(g,.52,-.18,0,.08,.7,.28,0x3a2a22);
  box(g,.54,.12,0,.04,.28,.32,0xffe0a0);
  return g;
 }

 const glbCache=new Map();
 async function loadGlb(url){
  if(glbCache.has(url))return glbCache.get(url);
  const job=(async()=>{
   const res=await fetch(url);if(!res.ok)throw Error(url);
   const {scene}=await new Loader().parseAsync(await res.arrayBuffer(),'');
   return scene;
  })();
  glbCache.set(url,job);return job;
 }
 function fitGlb(scene,n){
  const root=scene.clone(true);
  const bounds=new Bounds().setFromObject(root),center=bounds.getCenter(root.position.clone());
  const height=Math.max(.001,bounds.max.y-bounds.min.y);
  root.position.sub(center);
  const rig=new Group();rig.add(root);
  const sy=1;
  rig.scale.setScalar(sy/height);
  rig.traverse(o=>{if(o.isMesh){o.castShadow=o.receiveShadow=true}});
  return rig;
 }

 let relief=null,reliefWait=null;
 function loadRelief(){
  if(relief)return Promise.resolve(relief);
  if(reliefWait)return reliefWait;
  reliefWait=fetch('alpine/relief.bin').then(r=>{if(!r.ok)throw Error('relief');return r.arrayBuffer()}).then(buf=>{
   relief=new Int16Array(buf);return relief;
  }).catch(()=>null);
  return reliefWait;
 }
 function dem(x,d){
  if(!relief)return 0;
  const h=Math.min(279.99,Math.max(0,(560+x)/4)),v=Math.min(369.99,Math.max(0,(240+d)/4));
  const ix=Math.floor(h),iy=Math.floor(v),fx=h-ix,fy=v-iy,i=ix+281*iy,r=relief;
  const a=r[i]??0,b=r[i+1]??a,c=r[i+281]??a,e=r[i+282]??a;
  return ((a*(1-fx)+b*fx)*(1-fy)+(c*(1-fx)+e*fx)*fy)*.1;
 }
 function ridgeHeight(points,x,d){
  if(!points.length)return dem(x,d)+20;
  let best=points[0],span=points[0];
  for(let i=0;i<points.length;i++){
   if(Math.abs(points[i].d-d)<Math.abs(best.d-d))best=points[i];
  }
  const near=points.filter(p=>Math.abs(p.d-d)<18);
  let y=best.y;
  if(near.length){
   near.sort((a,b)=>a.d-b.d);
   const lo=near[0],hi=near.at(-1);
   const t=hi.d===lo.d?0:(d-lo.d)/(hi.d-lo.d);
   y=lo.y+(hi.y-lo.y)*Math.max(0,Math.min(1,t));
   span=best;
  }
  const ridge=y-1.1;
  const dist=Math.abs(x-span.x);
  const blend=Math.max(0,Math.min(1,(dist-span.w*.6)/28));
  const ground=dem(x,d)+20;
  return ridge*(1-blend)+ground*blend;
 }
 function alpinePoints(){
  const pts=[];
  for(const a of p.sprites){
   if(!(a.scripts||[]).flat().some(b=>b.type==='alpinePoint'||b.type==='alpineHut'))continue;
   pts.push({x:a.x/12,y:a.y/12,d:-(a.modelDepth||0)/12,w:a.world?.scale?.[0]||4,a});
  }
  return pts.sort((a,b)=>a.d-b.d);
 }
 function ptsKey(){return alpinePoints().map(p=>[p.x,p.y,p.d,p.w].join(',')).join('|')}
 function buildMountain(view){
  const key=ptsKey();
  const old=view.scene.getObjectByName('parity-mountain');
  if(old&&old.userData.key===key)return;
  if(old){old.removeFromParent();old.traverse(o=>{o.geometry?.dispose?.();o.material?.dispose?.()})}
  if(!relief||!BufferGeometry||!BufferAttribute)return;
  const pts=alpinePoints();
  const geo=new BufferGeometry(),pos=[],idx=[],uv=[];
  const d0=-24,d1=660,x0=-130,x1=130,ds=5,xs=5;
  const cols=Math.round((x1-x0)/xs)+1,rows=Math.round((d1-d0)/ds)+1;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
   const x=x0+c*xs,d=d0+r*ds,y=ridgeHeight(pts,x,d);
   pos.push(x,y,-d);uv.push(x*.04,d*.04);
  }
  for(let r=0;r<rows-1;r++)for(let c=0;c<cols-1;c++){
   const a=r*cols+c,b=a+1,e=a+cols,f=e+1;
   idx.push(a,e,b,b,e,f);
  }
  geo.setAttribute('position',new BufferAttribute(new Float32Array(pos),3));
  geo.setAttribute('uv',new BufferAttribute(new Float32Array(uv),2));
  geo.setIndex(idx);
  geo.computeVertexNormals();
  const colors=[];
  for(let i=1;i<pos.length;i+=3){
   const y=pos[i], snow=Math.max(0,Math.min(1,(y-40)/90));
   colors.push(.42+.38*snow,.46+.4*snow,.4+.48*snow);
  }
  geo.setAttribute('color',new BufferAttribute(new Float32Array(colors),3));
  const material=new (kit.Basic||Material)({color:0xffffff,vertexColors:true,side:2});
  const mesh=new Mesh(geo,material);
  mesh.name='parity-mountain';mesh.userData.key=key;mesh.receiveShadow=true;mesh.castShadow=false;
  view.scene.add(mesh);
  view.scene.background=new Color(0x15233d);
  if(view.camera){
   view.camera.far=5000;view.camera.updateProjectionMatrix();
   view.camera.position.set(170,130,30);
   if(view.orbit?.target){view.orbit.target.set(-10,40,-160);view.orbit.update?.()}
   else view.camera.lookAt(-10,40,-160);
  }
 }

 function dressNode(n,edit){
  if(!n?.root||!edit||n.config.replaced||n.config.shape==='model')return;
  if(n.parityScripts===n.a.scripts&&n.parityFinish===n.config.finish)return;
  n.parityFinish=n.config.finish;
  if(n.parityKey==='ridge'&&n.config.finish&&n.mesh)n.mesh.visible=true;
  n.parityScripts=n.a.scripts;
  const a=n.a,blocks=(a.scripts||[]).flat();
  const prefab=blocks.find(b=>b.type==='prefab3')?.params?.kind;
  const hut=blocks.some(b=>b.type==='alpineHut');
  const alpinePoint=blocks.some(b=>b.type==='alpinePoint');
  const player=blocks.some(b=>b.type==='playerCreate'||b.type==='alpinePlayer'||b.type==='seat3');
  const drone=a.world?.role==='drone'||blocks.some(b=>b.type==='vehicle3');
  const resident=a.world?.role==='resident'||/^Горожанин/.test(a.name);
  let art=null,key='';
  if(alpinePoint&&!a.world?.finish){
   if(n.mesh)n.mesh.visible=false;
   key='ridge';
  }else if(hut){art=hutMesh(a.world?.color);key='hut'}
  else if(drone){art=droneMesh(a.world?.color);key='drone'}
  else if(resident||player){art=personMesh(a.world?.color||'#27798c',player&&usesVehicle3(p));key=player?'pilot':'person'}
  if(!art&&!key)return;
  if(n.parityKey===key&&n.parityRoot){
   if(n.mesh&&(art||key==='ridge'))n.mesh.visible=false;
   return;
  }
  n.parityRoot?.removeFromParent();n.parityRoot=null;n.parityKey=key;
  if(n.decor&&(drone||resident||player||hut)){n.decor.removeFromParent();n.decor=null}
  if(art){
   const [sx,sy,sz]=hut?[1,1,1]:drone?[1.9,.45,1.9]:[.8,1.8,.8];
   art.scale.set(1/sx,1/sy,1/sz);
   if(hut||drone||resident||player)art.position.y=player||resident?-.5:0;
   mark(art,a.id);n.root.add(art);n.parityRoot=art;
   if(n.mesh)n.mesh.visible=false;
  }
  if((player||resident)&&!n.parityGlb){
   n.parityGlb=true;
   loadGlb('../models/people-runner.glb').then(scene=>{
    if(!n.root.parent||n.a.id!==a.id)return;
    const rig=fitGlb(scene,n);mark(rig,a.id);
    n.parityRoot?.removeFromParent();n.root.add(rig);n.parityRoot=rig;
    if(n.mesh)n.mesh.visible=false;
   }).catch(()=>{});
  }
 }

 function seeded(seed,fn){
  const random=Math.random;let state=seed>>>0;
  Math.random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296);
  try{return fn()}finally{Math.random=random}
 }
 function exileWorld(seed){
  const W=6200,H=600,biomes=new Uint8Array(W),height=new Int16Array(W);
  return seeded(seed||1,()=>{
   let x=0,prev=-1;
   while(x<W){let b;do b=Math.floor(Math.random()*3);while(b===prev);const w=130+Math.floor(Math.random()*200);for(let i=x;i<Math.min(W,x+w);i++)biomes[i]=b;prev=b;x+=w}
   const noise=()=>{const t=new Float32Array(512);for(let i=0;i<512;i++)t[i]=Math.random();return v=>{const i=Math.floor(v),f=v-i,a=t[i&511],b=t[(i+1)&511],s=f*f*(3-2*f);return a+(b-a)*s}};
   const fbm=(n,v,oct=4)=>{let s=0,a=1,w=0;for(let o=0;o<oct;o++){s+=n(v)*a;w+=a;a*=.5;v*=2.03}return s/w};
   const P=[{amp:13,ridge:.15,dune:0},{amp:7,ridge:0,dune:1},{amp:30,ridge:1,dune:0}],R=34;
   const amp=new Float32Array(W),ridge=new Float32Array(W),dune=new Float32Array(W),pa=[0],pr=[0],pd=[0];
   for(let i=0;i<W;i++){const p=P[biomes[i]];pa.push(pa[i]+p.amp);pr.push(pr[i]+p.ridge);pd.push(pd[i]+p.dune)}
   for(let i=0;i<W;i++){const a=Math.max(0,i-R),b=Math.min(W,i+R+1),n=b-a;amp[i]=(pa[b]-pa[a])/n;ridge[i]=(pr[b]-pr[a])/n;dune[i]=(pd[b]-pd[a])/n}
   const n1=noise(),n2=noise(),n3=noise();
   for(let i=0;i<W;i++){
    let h=H*.35;h-=(fbm(n1,i/140)-.5)*2*amp[i];
    const r=1-Math.abs(2*fbm(n2,i/46,3)-1);h-=ridge[i]*r*r*amp[i]*.9;
    h-=dune[i]*Math.abs(Math.sin(i*.09+n3(i/60)*4))*4;
    if(dune[i]>.6&&n3(i/90+40)>.72)h-=6;
    height[i]=Math.max(H*.17,Math.min(H*.43,Math.floor(h)));
   }
   for(let pass=0;pass<3;pass++){
    const next=new Int16Array(W);
    for(let i=1;i<W-1;i++)next[i]=Math.floor((height[i-1]+height[i]*2+height[i+1])/4);
    height.set(next);
   }
   let spawn=Math.floor(W/2);
   seeded(seed^0x59ef31,()=>{
    for(let i=0;i<W;i++){
     const x=40+Math.floor(Math.random()*(W-80));
     if(height[x]>H*.2&&height[x]<H*.4){spawn=x;break}
    }
   });
   return {W,H,biomes,height,spawn};
  });
 }
 const TILE_COLOR=['#8b5a2b','#8b5a2b','#5cb048','#7a7a7a','#6b4423','#2d6a1e','#e8d88a','#f0f5ff'];
 function exileSprite(name,x,y,z,scale,color,shape='box'){
  const s=primitive(shape,name,x,y,z,scale,color);s.world.body='fixed';return s;
 }
 function ensureExileScene(){
  if(!exileOptions(p))return;
  if(p.mode==='3d')return;
  const seed=exileOptions(p).seed||1;
  const world=exileWorld(seed);
  const span=48,x0=Math.max(4,world.spawn-span),x1=Math.min(world.W-5,world.spawn+span);
  p.mode='3d';p.background='none';
  p.space=worldSettings({eye:[8,12,18],look:[0,3,0],sky:'#1b2744',camera:'third'});
  const keep=p.sprites[0];
  keep.visible=false;keep.name='Изгнанник';
  const objects=[keep];
  const group=(name)=>{const g=primitive('group',name,0,0,0,[1,1,1],'#729eae');g.world.body='off';g.world.exile=true;objects.push(g);return g};
  const land=group('Рельеф'),flora=group('Растения'),folk=group('Жители'),build=group('Строения');
  const ground=x=> (world.height[world.spawn]-world.height[x])*.22;
  const hero=exileSprite('Кай',0,ground(world.spawn)+1.1,0,[.7,1.7,.7],'#e07a3d','capsule');
  hero.world.exileKind='hero';hero.world.exile=true;hero.world.parent=folk.id;objects.push(hero);
  for(let x=x0;x<=x1;x+=2){
   const h=world.height[x],biome=world.biomes[x];
   const top=biome===1?'#e8d88a':biome===2?'#dfeaf4':'#5cb048';
   const dirt=biome===2?'#8aa0b8':'#8b5a2b';
   const y=ground(x);
   const tile=exileSprite('Тайл '+(x-world.spawn), (x-world.spawn)*.55, y, 0, [1.08,1.1,2.4], top);
   tile.world.exileKind='tile';tile.world.exile=true;tile.world.parent=land.id;objects.push(tile);
   const under=exileSprite('Порода '+(x-world.spawn),(x-world.spawn)*.55,y-1.3,0,[1.08,1.6,2.4],dirt);
   under.world.exileKind='rock';under.world.exile=true;under.world.parent=land.id;objects.push(under);
   if(biome===0&&(x%7===0)){
    const tree=exileSprite('Дерево '+(x-world.spawn),(x-world.spawn)*.55,y+2.1,0,[.35,3.2,.35],'#6b4423','cylinder');
    tree.world.exile=true;tree.world.parent=flora.id;objects.push(tree);
    const crown=exileSprite('Крона '+(x-world.spawn),(x-world.spawn)*.55,y+4.1,0,[2.2,2.4,2.2],'#2d6a1e','sphere');
    crown.world.exile=true;crown.world.parent=flora.id;objects.push(crown);
   }
   if(biome===2&&x%9===0){
    const pine=exileSprite('Ель '+(x-world.spawn),(x-world.spawn)*.55,y+2.4,0,[1.6,4.2,1.6],'#2f5d3a','cylinder');
    pine.world.exile=true;pine.world.parent=flora.id;objects.push(pine);
   }
  }
  const hx=(Math.min(x1-8,world.spawn+14)-world.spawn)*.55,hy=ground(Math.min(x1-8,world.spawn+14));
  const house=exileSprite('Дом у спавна',hx,hy+1.6,0,[4.2,3.1,3.4],'#b8864a');
  house.world.exile=true;house.world.parent=build.id;objects.push(house);
  const roof=exileSprite('Крыша дома',hx,hy+3.4,0,[4.8,.7,3.8],'#a04030');
  roof.world.exile=true;roof.world.parent=build.id;objects.push(roof);
  const chest=exileSprite('Сундук',hx+1.2,hy+.45,0,[.7,.55,.5],'#8b5a2b');
  chest.world.exile=true;chest.world.parent=build.id;objects.push(chest);
  const bench=exileSprite('Верстак',hx-1.1,hy+.45,0,[.8,.7,.5],'#8b5a2b');
  bench.world.exile=true;bench.world.parent=build.id;objects.push(bench);
  const npc=exileSprite('Торговец',hx,hy+1.05,.8,[.64,1.7,.64],'#d4a017','capsule');
  npc.world.exile=true;npc.world.parent=folk.id;objects.push(npc);
  const villager=exileSprite('Житель',hx+1.6,hy+1.05,.4,[.64,1.7,.64],'#6aa0c8','capsule');
  villager.world.exile=true;villager.world.parent=folk.id;objects.push(villager);
  p.sprites=objects.slice(0,300);
  selected=hero.id;
 }

 function ensureDistrictScenery(){
  if(!usesVehicle3(p)||p.space?.prepared||p.sprites.some(a=>a.world?.scenery||/^Дерево /.test(a.name)))return;
  if(p.sprites.length>240)return;
  const extras=[];
  const add=(name,x,y,z,scale,color,shape='box')=>{
   const s=primitive(shape,name,x,y,z,scale,color);s.world.scenery=true;s.world.body='off';
   s.scripts=[[block('sceneReady3'),block('prefab3',{kind:'skip'})]];extras.push(s);
  };
  for(let i=0;i<18;i++){
   const x=(i%2?1:-1)*(18+(i%5)*3),z=20-i*6;
   add('Дерево '+(i+1),x,1.6,z,[.4,3.2,.4],'#6b4423','cylinder');
   add('Крона '+(i+1),x,4.1,z,[2.4,2.6,2.4],'#3d7a45','sphere');
  }
  add('Фонарь площади',-6,2.4,8,[.18,4.8,.18],'#d9c27a','cylinder');
  add('Скамья',5,.35,6,[1.6,.4,.5],'#8a6238');
  add('Квартира · диван',-22,1.1,-18,[2.2,.7,.8],'#3d5c73');
  add('Квартира · стол',-20,.7,-16,[1.4,.7,.8],'#c4a574');
  add('Квартира · лампа',-19.2,1.6,-16,[.2,1.4,.2],'#f0d48a','cylinder');
  if(p.sprites.length+extras.length<=300)p.sprites.push(...extras);
 }

 function ensureBelowForest(){
  if(p.space?.prepared||p.title!=='Ниже отметки'||p.sprites.some(a=>a.world?.forest||a.name==='Лес'))return;
  if(p.sprites.length>250)return;
  const group=primitive('group','Лес',0,0,0,[1,1,1],'#3e6047');group.world.body='off';group.world.forest=true;
  const extras=[group];
  const spots=[[-62,-18],[-70,12],[-58,28],[64,-22],[72,8],[60,30],[-20,-58],[18,-62],[40,58],[-44,56],[-80,-40],[78,36]];
  spots.forEach(([x,z],i)=>{
   const tree=primitive('cylinder','Ель '+(i+1),x,2.4,z,[.45,4.8,.45],'#6a4a32');
   tree.world.forest=true;tree.world.parent=group.id;tree.world.body='off';extras.push(tree);
   const crown=primitive('sphere','Крона ели '+(i+1),x,5.6,z,[2.6,4.2,2.6],'#2f5d3a');
   crown.world.forest=true;crown.world.parent=group.id;crown.world.body='off';extras.push(crown);
  });
  const hills=primitive('sphere','Горы долины',0,8,-78,[90,28,22],'#3a4a44');
  hills.world.forest=true;hills.world.body='off';extras.push(hills);
  if(p.sprites.length+extras.length<=300)p.sprites.push(...extras);
 }

 function groupScene(){
  if(!nativeWorld()||p.sprites.some(a=>a.world?.folder||['Персонажи','Здания','Техника','Ландшафт','Реквизит'].includes(a.name)&&a.world?.shape==='group'))return;
  const buckets=new Map();
  const kind=a=>{
   if(a.world?.shape==='group')return '';
   const n=a.name;
   if(/Пилот|Смотритель|Альпинист|Кай|Посетитель|Игрок/.test(n))return 'Персонажи';
   if(/Дом|Ангар|Башня|Цех|Хижин|Приют|Магазин|Квартир/.test(n))return 'Здания';
   if(/Авто|Квадро|Дрон|Танк|Макет/.test(n))return 'Техника';
   if(/Дерев|Крон|Ель|Скал|Берег|Рельеф|Тайл|Пород|Гор/.test(n))return 'Ландшафт';
   if(/Фонар|Лестниц|Оград|Сундук|Верстак/.test(n))return 'Реквизит';
   return '';
  };
  for(const a of p.sprites){const k=kind(a);if(!k||a.world?.parent)continue;if(!buckets.has(k))buckets.set(k,[]);buckets.get(k).push(a)}
  if([...buckets.values()].every(v=>v.length<4))return;
  if(p.sprites.length+buckets.size>300)return;
  for(const [name,list] of buckets){
   if(list.length<3)continue;
   const g=primitive('group',name,0,0,0,[1,1,1],'#729eae');g.world.body='off';g.world.folder=true;
   for(const a of list){a.world??=worldObject({shape:'box'});a.world.parent=g.id}
   p.sprites.push(g);
  }
 }

 let prepared=false;
 function prepareProject(){
  if(playingFile||prepared&&p?.id===prepareProject.id)return;
  prepareProject.id=p?.id;prepared=true;
  try{
   const before=p.sprites.length,mode=p.mode;
   ensureExileScene();
   ensureDistrictScenery();
   ensureBelowForest();
   groupScene();
   if(p.space&&(usesVehicle3(p)||p.title==='Ниже отметки'))p.space.prepared=true;
   if(usesAlpine3(p)&&p.space){
    p.space.camera='third';p.space.distance=40;
    p.space.eye=[170,130,30];p.space.look=[-10,40,-160];p.space.sky='#15233d';
   }
   if(p.sprites.length!==before||p.mode!==mode){
    runtime.reset(p);persist();renderWorldOutline();
    if(nativeWorld())ensureWorld();
    worldView?.reset?.(p.space);
   }
  }catch(e){console.warn(e)}
 }

 const proto=OrbizWorld.prototype,sync=proto.sync,reset=proto.reset;
 proto.reset=function(...args){
  this.mountainActors=null;
  const mountain=this.scene?.getObjectByName('parity-mountain');
  mountain?.removeFromParent();mountain?.geometry.dispose();mountain?.material.dispose();
  this.nodes?.forEach(n=>{n.parityRoot?.removeFromParent();n.parityRoot=null;n.parityKey=null;n.parityGlb=false});
  return reset.apply(this,args);
 };
 proto.sync=function(...args){
  const value=sync.apply(this,args);
  const edit=!this.playing&&!runtime.active;
  if(edit&&nativeWorld()){
   if(usesAlpine3(p)){
    if(!relief&&!reliefWait)loadRelief();
    if(relief&&this.mountainActors!==args[0]){
     buildMountain(this);this.mountainActors=args[0];
    }
   }
   this.nodes.forEach(n=>dressNode(n,true));
  }
  return value;
 };

 const open=window.openProject;
 if(typeof open==='function'){
  window.openProject=function(next){prepared=false;const r=open(next);prepareProject();return r};
 }
 const render0=window.render;
 if(typeof render0==='function'){
  window.render=function(){prepareProject();return render0()};
 }

 document.addEventListener('orbiz-ready',prepareProject);
 if(document.readyState!=='loading')queueMicrotask(prepareProject);
})();
