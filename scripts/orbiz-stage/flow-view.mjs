import {Network,chain} from './flow.mjs'
import {decorate} from './flow-art.mjs'
export class FlowView{
 constructor(w){
  this.w=w;this.net=new Network;this.items=[];this.key='orbiz:flow:v2:'+w.ui.flowKey();
  this.hud=document.createElement('div');w.canvas.parentElement.append(this.hud);
  this.hud.style.cssText='position:absolute;inset:0;pointer-events:none;color:white;z-index:6;font:600 clamp(11px,1vw,17px)/1.45 system-ui;text-align:center';
  this.hud.innerHTML='<div style="background:#082630e8;padding:8px 12px;display:inline-block;white-space:pre-line"></div><div style="position:absolute;bottom:10%;left:0;right:0"><span style="background:#092634ef;padding:8px;white-space:pre-line"></span></div>';
  this.events=new AbortController;
  window.addEventListener('pagehide',()=>this.save(),{signal:this.events.signal});
  const pause=v=>{w.keys.clear();w.ui.pauseFlow(v);if(v&&document.pointerLockElement===w.canvas)document.exitPointerLock()};
  document.addEventListener('keydown',e=>{
   if(e.repeat||e.target.closest('input,textarea,select,dialog'))return;
   if(e.code==='Escape'||e.code==='KeyP'){e.stopImmediatePropagation();pause(!w.ui.paused())}
   if(e.code==='KeyR'&&w.ui.paused()&&confirm('Сбросить воду, покупки и прогресс этой станции?')){this.net.reset();this.introDone=false;this.save();const a=w.player;a.body.setTranslation(a.spawn,true);a.body.setLinvel({x:0,y:0,z:0},true);w.yaw=1.15;pause(false)}
  },{signal:this.events.signal,capture:true});
  document.addEventListener('pointerlockchange',()=>{if(document.pointerLockElement===w.canvas)pause(false);else if(this.locked)pause(true);this.locked=document.pointerLockElement===w.canvas},{signal:this.events.signal})
 }
 block(t,p,n){
  if(t==='flowUse'){
   if(this.w.ui.paused()||this.net.s.won)return;
   const d=this.closest(p.n);
   if(d){this.message=this.net.use(d.p);this.until=performance.now()+1200;this.save();this.effect?.(d)}
   return
  }
  this.net.configure(t,p);
  if(['flowPool','flowPort','flowDevice','flowGate'].includes(t))this.items.push({t,p,n})
 }
 closest(range){
  let best;
  const a=this.w.player?.root.position;if(!a)return;
  for(const d of this.items){
   if(!d.p.kind||d.p.kind==='part'&&this.net.s.part)continue;
   const b=d.n.root.position,dist=Math.hypot(a.x-b.x,a.z-b.z);
   if(dist<range){range=dist;best=d}
  }return best
 }
 save(){if(this.ready)try{localStorage.setItem(this.key,JSON.stringify(this.net.s))}catch{this.unsaved=true}}
 frame(dt,paused){
  const g=this.net;if(!this.w.player||!Object.keys(g.zones).length)return;
  if(!this.ready){
   try{const old=JSON.parse(localStorage.getItem(this.key));if(old&&Array.isArray(old.links)&&old.tank>=0&&old.money>=0&&Object.keys(g.zones).every(i=>old.level[i]>=0&&old.level[i]<=g.zones[i].capacity)&&old.tank<=g.max)g.s=old}catch{}
   this.ready=true;decorate(this);this.w.pitch=.15;this.w.yaw=1.15
  }
  g.tick(dt);const s=g.s;
  if((this.timer=(this.timer||0)+dt)>.75){this.save();this.timer=0}
  let goal='',target,zone=1,min=Infinity;
  for(const {n,p,t} of this.items){
   const ratio=g.ratio(p.zone);
   if(t==='flowPool'){
    n.mesh.position.y=(ratio-1)*p.depth/n.root.scale.y;
    n.mesh.visible=ratio>0;
    const dist=n.root.position.distanceTo(this.w.player.root.position);
    if(dist<min){zone=p.zone;min=dist}
   }
   if(t==='flowGate'){
    if(ratio<=p.percent/100)s.open[p.zone]=true;
    n.mesh.visible=!s.open[p.zone];n.collider?.setEnabled(n.mesh.visible)
   }
   if(p.kind==='part')n.mesh.visible=!s.part&&ratio<=p.percent/100
  }
  const i=s.active;
  const nextZone=Math.max(1,...Object.keys(s.open).filter(k=>s.open[k]).map(k=>Number(k)+1));
  const unlock=this.items.find(d=>d.p.zone===i&&(d.t==='flowGate'||d.p.kind==='part'))?.p.percent;
  const broken=chain.findIndex((k,j)=>j>0&&j<s.bought&&!s.links[j]);
  const relay=this.items.find(d=>d.p.kind==='boost'&&d.p.zone===i&&g.ratio(i)<=d.p.percent/100&&!s.relays?.[i+'-'+d.p.percent]);
  if(!this.items.some(d=>d.p.kind==='finish'))goal=g.goals[i]||'';
  else if(s.won)goal='Маяк зажжён  ·  Станция восстановлена';
  else if(s.part){target='finish';goal=s.installed?'Включи маяк':'Вернись к маяку у входа'}
  else if(!s.power&&s.bought){target='pump';goal='Включи насос'}
  else if(broken!==-1){target=chain[broken];goal='Соедини порт'}
  else if(!s.big&&s.money>=g.upgrade&&s.bought===0){target='upgrade';goal='Купи увеличенный ковш'}
  else if(s.bought<5){
   const next=chain[s.bought];
   if(s.money>=g.costs[next]){target=next;goal='Купи порт за '+g.costs[next]+' ₽'}
   else if(s.tank>=g.max){target='drain';goal='Продай воду из бака'}
   else {target=s.carry?'market':'tap';goal='Накопи '+g.costs[next]+' ₽ на '+this.items.find(d=>d.p.kind===next)?.n.a.name}
  }else if(this.items.some(d=>d.p.kind==='part'&&g.ratio(d.p.zone)<=d.p.percent/100)){target='part';goal='Забери линзу'}
  else if(i!==nextZone){target='intake';goal='Переключи водозабор'}
  else if(s.valve&&s.level[i]===0){target='valve';goal='Закрой шлюз'}
  else if(relay){target='boost';goal='Ускорь насос · реле на стене'}
  else goal=g.goals[i]+' · '+unlock+'%';
  this.target=target==='boost'?relay:this.items.find(d=>d.p.kind===target&&target&&(target!=='intake'||d.p.zone===nextZone)&&(target!=='tap'||s.level[d.p.zone]>0));
  const d=this.closest(2.55),j=chain.indexOf(d?.p.kind);
  const a=this.target?.n.root.position,b=this.w.player.root.position;
  if(a){
   const angle=Math.atan2(a.x-b.x,b.z-a.z)+this.w.yaw;
   goal+='  '+['↑','↗','→','↘','↓','↙','←','↖'][(Math.round(angle*4/Math.PI)%8+8)%8]+' '+this.target.n.a.name+'  '+Math.round(a.distanceTo(b))+' м'
  }
  const info='Отсек '+zone+'   '+Math.ceil(s.level[zone])+' л · '+Math.ceil(g.ratio(zone)*100)+'%     /     '+Math.floor(s.money)+' ₽     /     Ковш '+Math.round(s.carry)+' из '+g.capacity+' л';
  const pipe='№'+i+'   '+(g.stop||+g.rate.toFixed(2)+' л/с')+'   ·   Бак '+Math.round(s.tank)+' / '+g.max+(s.valve?'   ·   Шлюз '+s.valve+' открыт':'');
  const prompt=s.won?'Смена завершена   ·   '+Math.round(s.sold)+' л продано   ·   '+Math.floor(s.elapsed/60)+' мин   ·   Esc — меню':d&&!(d.p.kind==='market'&&!s.carry&&!s.tank)?'E   '+d.n.a.name+(j>=0?(j>=s.bought?'  '+d.p.cost+' ₽':(j?s.links[j]:s.power)?' · отключить':' · включить'):d.p.kind==='valve'?(s.valve===d.p.zone?' · закрыть':' · открыть'):''):'WASD   идти    ·    клик   обзор    ·    Esc   пауза';
  this.hud.firstChild.textContent=s.won?goal:info+'\n'+pipe+'\n'+goal;
  if(!this.introDone&&s.elapsed<6&&!s.carry&&!s.won&&!paused){
   this.hud.firstChild.textContent='WASD  •  идти     /     клик и мышь  •  обзор     /     E  •  действие\nНабери воду у голубого крана слева и продай у жёлтого бака';
  }else this.introDone=true;
  this.hud.lastChild.firstChild.textContent=paused?'Пауза    ·    P продолжить    ·    R сбросить':this.unsaved?'Хранилище недоступно':performance.now()<this.until?this.message:prompt;
  this.paint?.(dt,paused)
 }
 dispose(){this.save();this.events.abort();this.hud.remove();this.cleanup?.()}
}
