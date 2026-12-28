'use strict';
// A checkpoint is local to this browser. Never persist executable scripts or live multiplayer state.
(()=>{
 const toast=document.createElement('output');
 toast.style.cssText='position:fixed;left:50%;bottom:14%;transform:translateX(-50%);padding:10px 16px;border:1px solid #ffdc9838;border-radius:12px;background:#0c111bef;color:#fff4d7;font:600 14px system-ui;z-index:2147483640;pointer-events:none;max-width:90%;text-align:center';
 let timer;
 function say(message){
   (document.fullscreenElement||document.body).append(toast);
   toast.textContent=message;clearTimeout(timer);timer=setTimeout(()=>toast.remove(),3100)
 }
 const xyz=({x,y,z})=>({x,y,z});
 const copy=(o,keys)=>Object.fromEntries(keys.split(' ').filter(k=>['number','string','boolean'].includes(typeof o[k])).map(k=>[k,o[k]]));
 const assign=(obj,data,keys)=>Object.assign(obj,copy(data,keys));
 const still={x:0,y:0,z:0};
 function move(n,p){
   n.body.setTranslation(p,true);n.body.setLinvel(still,true);n.body.setAngvel(still,true);
   n.root.position.copy(p)
 }
 function slot(id,load,read,restore){
   const key='orbiz:point:1:'+id;
   if(load){
     const raw=localStorage.getItem(key);
     if(!raw)return say('Нет точки сохранения · нажми F6');
     const state=JSON.parse(raw);
     if(!restore(state))return say('Точка не подходит для этой сцены')
   }else localStorage.setItem(key,JSON.stringify(read()));
   say(load?'Продолжаем с сохранённой точки':'Прогресс сохранён · F7 для загрузки')
 }
 const runtimeNow=()=>typeof runtime==='undefined'?null:runtime;
 function save(load){
   const d=window.orbizDistrict?.(),h=window.orbizPeak?.(),r=runtimeNow();
   if(d){
     if(!d.free)return say('Точки доступны в свободном полёте');
     const a=d.game,keys='pitch yaw first fly linked';
     return slot('district:'+d.key,load,()=>({pilot:xyz(a.pilot),drone:xyz(a.drone),pose:a.pose.toArray(),...copy(a,keys)}),s=>{
       assign(a,s,keys);Object.assign(a.pilot,xyz(s.pilot));Object.assign(a.drone,xyz(s.drone));
       a.pose.fromArray(s.pose);Object.assign(a.v,still);a.bank=0;return true
     })
   }
   if(h){
     if(!load&&(h.edge||h.sliding||h.drop||h.done||h.drill))return say('Сначала остановись на склоне');
     const keys='x d y hp time falls checkpoint down';
     return slot('hornli:'+h.scene.title,load,()=>({anchors:h.anchors,...copy(h,keys)}),s=>{
       h.resumePoint(s);return true
     })
   }
   if(!r?.active)return;
   if(r.deep?.save){if(load)return say('При запуске пекарня загрузится автоматически');return say(r.deep.save()===false?'Хранилище недоступно':'Пекарня сохранена')}
   if(r.deep)return say('Матч с экипажем идёт в реальном времени');
   const w=typeof worldView!=='undefined'&&worldView?.playing?worldView:null;
   if(w?.flow){
     const f=w.flow;
     if(f.guest||f.cinematic)return say('Сохраняет ведущий между сценами');
     if(load)return say('P · выбери сохранение в меню смены');
     f.save();return say(f.unsaved?'Хранилище недоступно':'Смена сохранена · P для выбора слота')
   }
   if(w){
     const flight=w.flight;
     if(!flight?.signal||!w.player?.body||flight.finished)return say('В этом режиме сохраняется рекорд');
     return slot('signal:'+flight.recordKey,load,()=>({
       player:xyz(w.player.body.translation()),drone:xyz(flight.drone.body.translation()),
       ...copy(flight,'active next heading elapsed'),...copy(w,'pitch yaw')
     }),s=>{
       if(s.next<0||s.next>=flight.gates.length)return false;
       if(flight.active!==s.active)flight.key('KeyE');
       if(flight.active!==s.active)return false;
       move(w.player,s.player);move(flight.drone,s.drone);flight.last.copy(s.drone);
       assign(flight,s,'next heading elapsed');assign(w,s,'pitch yaw');
       flight.lastYaw=w.yaw;flight.bank=0;flight.restore(s.next);
       flight.gates.forEach((g,i)=>flight.light(g,i<s.next?'done':i===s.next?'active':'waiting'));
       return true
     })
   }
   const fields='x y size angle direction visible facing costume velocityX velocityY vx vy';
   const loadMap=(to,from)=>{for(const [k,v] of from)if(to.has(k))to.set(k,v)};
   slot('stage:'+r.bakeryKey,load,()=>({vars:[...r.variables],actors:r.actors.map(a=>({id:a.id,locals:[...a.locals],...copy(a,fields)}))}),s=>{
     const list=new Map(r.actors.map(a=>[a.id,a]));
     if(!s.actors.length||!s.actors.some(a=>list.has(a.id)))return false;
     loadMap(r.variables,s.vars);
     for(const a of s.actors){const o=list.get(a.id);if(o){assign(o,a,fields);loadMap(o.locals,a.locals)}}
     return true
   })
 }
 window.addEventListener('keydown',e=>{
   if(!['F6','F7'].includes(e.key)||e.ctrlKey||e.altKey||e.metaKey||e.repeat||document.querySelector('dialog[open]'))return;
   if(!runtimeNow()?.active&&!window.orbizDistrict?.()&&!window.orbizPeak?.())return;
   e.preventDefault();e.stopImmediatePropagation();
   try{save(e.key==='F7')}catch{say('Не удалось прочитать или записать точку')}
 },true);
 let prev;
 setInterval(()=>{
   const r=runtimeNow(),a=window.orbizDistrict?.(),g=window.orbizPeak?.(),w=typeof worldView==='undefined'?null:worldView;
   const session=a?.free?a.game:g||(!a&&r?.active&&!r.deep&&!w?.flow&&(!w?.playing||w.flight?.signal)?r.actors:null);
   if(session&&session!==prev&&!document.querySelector('dialog[open]'))say('F6 · сохранить точку     /     F7 · продолжить');
   prev=session
 },1600)
})();
