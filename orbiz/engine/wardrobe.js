'use strict';
(()=>{
 const {Mixer,Loader,Bounds,Group,dispose}=OrbizWorld.workshop;
 const list={auto:'Исходный',runner:'Бегун',partner:'Напарник',mechanic:'Механик',comet:'Комета',sprout:'Росток'};
 const colors={auto:'Оригинал',snow:'Белый',amber:'Золото',wine:'Бордовый',ocean:'Синий'};
 const palette={snow:0xffffff,amber:0xf7b74a,wine:0xa6132e,ocean:0x276cdf};
 const panel=document.createElement('dialog');
 panel.style.cssText='max-width:min(385px,95vw);background:#12141bf5;border:1px solid #ffffff30;color:#faf8f2;padding:25px;border-radius:22px;box-shadow:0 12px 64px #0009';
 panel.innerHTML='<form method="dialog" style="display:grid;gap:14px"><small style="letter-spacing:3px;color:#edc797">ORBIZ / F4</small><strong style="font-size:21px">Персонаж</strong><label>Модель</label><select aria-label="Модель"></select><label>Цвет экипировки</label><select aria-label="Цвет экипировки"></select><p style="font-size:13px;color:#ccd1dd">Выбор сохраняется на этом устройстве для текущей игры. Видно от третьего лица.</p><button>Применить</button></form>';
 const [model,tone]=panel.querySelectorAll('select');
 for(const [select,values] of [[model,list],[tone,colors]]){
  select.style.cssText='border:1px solid #ffffff26;color:white;background:#232631;padding:11px;border-radius:10px';
  for(const [key,name] of Object.entries(values))select.add(new Option(name,key))
 }
 panel.querySelector('button').style.cssText='background:#efcc93;color:#17100d;border:none;border-radius:12px;padding:13px;cursor:pointer';
 let key='',choice='auto',color='auto',current;
 function reset(){
  if(!current)return;
  current.mixer?.stopAllAction();const {rig,parts}=current;current=null;
  if(rig){rig.removeFromParent();dispose(rig)}
  for(const [o,v] of parts)o.visible=v
 }
 const button=document.createElement('button');button.textContent='Персонаж · F4';button.hidden=true;
 button.style.cssText='border:1px solid #e8c59166;background:#1a202a;color:#fadba8;padding:6px 11px;border-radius:14px;cursor:pointer;white-space:nowrap';
 document.getElementById('run').before(button);
 function refresh(){
  if(typeof p==='undefined')return;
  const next=p.mode==='3d'&&p.sprites.some(a=>a.scripts.some(stack=>stack.some(b=>b.type==='playerCreate')))?'orbiz.suit.'+p.title:'';
  if(key===next)return;
  reset();key=next;button.hidden=!key;
  const [m,c]=(localStorage.getItem(key)||'').split('/');
  choice=Object.hasOwn(list,m)?m:'auto';color=Object.hasOwn(colors,c)?c:'auto'
 }
 refresh();setInterval(refresh,1100);
 function open(){
  refresh();if(!key||panel.open)return;
  if(document.pointerLockElement)document.exitPointerLock();
  model.value=choice;tone.value=color;
  (document.fullscreenElement||document.body).append(panel);panel.showModal()
 }
 button.onclick=open;
 panel.querySelector('form').onsubmit=()=>{
   choice=model.value;color=tone.value;
   if(choice==='auto'&&color!=='auto')choice='runner';
   localStorage.setItem(key,choice+'/'+color);reset()
 };
 addEventListener('keydown',e=>{if(e.code==='F4'&&!e.altKey&&key){e.preventDefault();open()}},true);
 async function mount(n){
  const job=current={n,parts:[],bones:[]};
  try{
   const res=await fetch('../models/people-'+choice+'.glb');
   if(!res.ok)throw Error();
   const {scene,animations}=await new Loader().parseAsync(await res.arrayBuffer(),'');
   if(current!==job||worldView?.player!==n){dispose(scene);return}
   const bounds=new Bounds().setFromObject(scene),center=bounds.getCenter(scene.position.clone());
   const height=bounds.max.y-bounds.min.y;
   scene.position.sub(center);
   const rig=job.rig=new Group();rig.add(scene);
   rig.scale.set(1/n.root.scale.x,1/n.root.scale.y,1/n.root.scale.z).multiplyScalar(n.root.scale.y/height);
   for(const o of n.root.children)if(o.isMesh){job.parts.push([o,o.visible]);o.visible=false}
   job.mixer=new Mixer(scene);
   job.actions=Object.fromEntries(animations.map(clip=>[clip.name,job.mixer.clipAction(clip)]));
   const materials=new Set();
   scene.traverse(o=>{if(o.isMesh){
    o.castShadow=o.receiveShadow=true;
    const m=o.material;
    if(color!=='auto'&&m?.color&&!materials.has(m)){
      materials.add(m);const rgb=m.color;
      if(Math.max(rgb.r,rgb.g,rgb.b)>.09&&!(rgb.r>rgb.g&&rgb.g>rgb.b&&rgb.r>.55))
        rgb.lerp(new rgb.constructor(palette[color]),.68)
    }
   }});
   n.root.add(rig)
  }catch{if(current===job)toast('Не удалось загрузить модель персонажа')}
 }
 const proto=OrbizWorld.prototype,draw=proto.renderAvatars,clear=proto.reset;
 proto.reset=function(...args){reset();return clear.apply(this,args)};
 proto.renderAvatars=function(...args){
  draw.apply(this,args);
  if(!args[1]||choice==='auto'||!this.player)return;
  const n=this.player;
  if(current?.n!==n){reset();mount(n)}
  if(!current.mixer||args[2])return;
  const v=n.body?.linvel()||{x:0,y:0,z:0},speed=Math.hypot(v.x,v.z);
  const clip=current.actions[Math.abs(v.y)>1.3?'Jump':speed>5?'Run':speed>.22?'Walk':'Idle'];
  if(clip&&current.clip!==clip){current.clip?.fadeOut(.16);clip.reset().fadeIn(.16).play();current.clip=clip}
  current.mixer.update(Math.min(.075,args[0]))
 }
})();