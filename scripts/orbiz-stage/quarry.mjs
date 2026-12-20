import * as T from 'three'
import R from '@dimforge/rapier3d-compat'
import {Works,titles,types,dist} from './works.mjs'
import {factory,V,port} from './foundry.mjs'
import {landscape} from './quarry-art.mjs'
export class Quarry{
 constructor(w){
  this.w=w;this.items=[];this.net=new Works;this.key='orbiz:pit:1:'+w.ui.flowKey()
  if(['host','join'].includes(new URLSearchParams(location.search).get('launch'))||location.hash.startsWith('#pit-'))this.key+=':room:'+crypto.randomUUID()
  this.events=new AbortController;this.root=new T.Group;w.scene.add(this.root);w.parts.push(this.root)
  this.make=factory();this.units=new Map;this.ray=new T.Raycaster;this.rotation=0
  const on=(t,k,fn)=>t.addEventListener(k,fn,{signal:this.events.signal,capture:true})
  on(window,'pagehide',()=>this.save())
  on(document,'keydown',e=>{
   if(e.repeat||!this.ready||e.target.closest('input,textarea,select,dialog'))return
   if(e.code==='Escape'||e.code==='KeyP'){e.stopImmediatePropagation();if(w.ui.paused())this.ui.resume();else this.pause(true);return}
   if(w.ui.paused()){
    e.stopImmediatePropagation()
    if(e.code==='KeyB'){if(this.menu)this.ui.resume();else this.ui.show('shop')}
    if(this.menu&&/^Digit[1-6]$/.test(e.code))this.ui.choose(Number(e.code.at(-1)))
    if(!this.menu&&e.code==='KeyR'&&this.resetShift())this.ui.resume()
    return
   }
   if(e.code==='KeyE')this.holding=true
   if(e.code!=='KeyE'&&/^(Digit[1-6]|Key[BRGMXFTZ])$/.test(e.code)){e.stopImmediatePropagation();this.keypress(e.code)}
  })
  on(document,'keyup',e=>{if(e.code==='KeyE')this.holding=false})
  on(window,'blur',()=>{this.holding=false})
  on(document,'pointerlockchange',()=>{const locked=document.pointerLockElement===w.canvas;if(locked)this.pause(false);else if(this.locked)this.pause(true);this.locked=locked})
  on(w.canvas,'pointerdown',()=>this.sound?.('start'))
 }
 resetShift(){if(!confirm('Удалить постройки и начать с пустыми руками?'))return false;this.transferJob=null;this.cancel();this.net.reset();this.refresh();this.home();this.save();return true}
 pause(v){this.holding=false;this.w.keys.clear();this.w.ui.pauseFlow(v);if(v&&document.pointerLockElement===this.w.canvas)document.exitPointerLock()}
 save(){if(this.ready&&!this.key.includes(':room:'))try{localStorage.setItem(this.key,JSON.stringify(this.net.s))}catch{this.msg('Не удалось сохранить игру')}}
 block(t,p,n){
  if(t==='flowUse'){if(this.ready&&!this.w.ui.paused())this.use(p.n);return}
  this.net.configure(t,p)
  if(['flowProp','flowLand','flowPool'].includes(t))this.items.push({t,p,n})
 }
 movePlayer(pt){
  const n=this.w.player;n.root.position.copy(pt);n.body.setTranslation(pt,true);n.body.setLinvel(V(),true)
  Object.assign(n.a,{x:pt.x*12,y:pt.y*12,modelDepth:pt.z*12})
 }
 home(){this.movePlayer(this.w.player.spawn);this.w.yaw=0;this.w.pitch=.2;this.safe=null}
 msg(v){this.note=v;this.until=performance.now()+1650}
 init(){
  const g=this.net,w=this.w
  const pool=this.items.find(d=>d.t==='flowPool');if(!pool||!g.zones[1])return
  this.pool=pool;g.top=pool.n.root.position.y;g.limit=this.items.find(d=>d.p.kind==='gate')?.p.percent??4
  this.ground=this.items.filter(d=>d.t==='flowLand')
  this.props=this.items.filter(d=>d.t==='flowProp')
  this.surfaces=this.ground.map(d=>d.n.mesh)
  this.blocks=[...w.nodes.values()].filter(n=>n!==w.player&&n.config.body==='fixed'&&!this.surfaces.includes(n.mesh))
  g.waterDistance=u=>dist(u,this.shore(u))
  try{
   const s=JSON.parse(localStorage.getItem(this.key))
   if(s?.level?.[1]>=0&&s.level[1]<=g.zones[1].capacity&&s.money>=0&&Array.isArray(s.units)&&s.units.every(u=>types.includes(u.kind)&&[u.x,u.y,u.z,u.r].every(Number.isFinite)))g.s=s
  }catch{}
  g.requirement("motor")
  this.ready=true;w.pitch=.275;w.yaw=-.48
  landscape(this);this.refresh()
 }
 shore(a){
  const n=this.pool.n,c=n.root.position,s=n.root.scale,h=this.net.height
  const pt=V(T.MathUtils.clamp(a.x,c.x-s.x/2,c.x+s.x/2),h,T.MathUtils.clamp(a.z,c.z-s.z/2,c.z+s.z/2))
  for(const {n,p} of this.ground){
   if(p.kind!=='step'||n.root.position.y+n.root.scale.y*.5<h)continue
   const b=n.root.position,size=n.root.scale
   if(Math.abs(pt.x-b.x)<=size.x*.5+.01&&Math.abs(pt.z-b.z)<=size.z*.5+.01){
    if(size.x>size.z)pt.z=b.z-Math.sign(b.z-c.z)*(size.z*.5+.02)
    else pt.x=b.x-Math.sign(b.x-c.x)*(size.x*.5+.02)
   }
  }
  return pt
 }
 afterStep(){
  if(!this.ready)return
  const a=this.w.player.body,b=a.translation(),h=this.net.height
  if(b.y<Math.max(-12.9,h-.35)){
   a.setTranslation(this.safe||this.w.player.spawn,true);a.setLinvel(V(),true);this.msg('Глубоко · вернулись на берег')
  }else if(b.y>h+.78&&Math.abs(a.linvel().y)<.12)this.safe={...b}
 }
 refresh(){
  for(const m of this.units.values()){m.group.removeFromParent();m.tag.removeFromParent();for(const name of ['lamp','fill'])m.group.getObjectByName(name)?.material.dispose();this.w.physics.removeRigidBody(m.body);m.tag.material.map.dispose();m.tag.material.dispose()}
  this.units.clear()
  for(const u of this.net.units){
   const group=this.make(u.kind);this.root.add(group);group.position.copy(u);group.rotation.y=u.r
   for(const name of ['lamp','fill']){const part=group.getObjectByName(name);if(part)part.material=part.material.clone()}
   const body=this.w.physics.createRigidBody(R.RigidBodyDesc.fixed().setTranslation(u.x,u.y+.72,u.z))
   this.w.physics.createCollider(R.ColliderDesc.cylinder(.72,.72),body)
   const tag=this.label();this.root.add(tag);tag.position.copy(u);tag.position.y+=u.kind==='tank'?2.55:2
   this.units.set(u,{group,body,tag})
  }
  this.redraw=true
 }
 closest(range=3.1,unitsOnly=false){
  const a=this.w.player.root.position;let best,score=range+1
  const entries=[...this.net.units]
  if(!unitsOnly)for(const d of this.props){
   if(!['cup','market','part','finish','ladder'].includes(d.p.kind)||!d.model.visible)continue
   entries.push(d)
  }
  for(const d of entries){
   const v=d.model?d.model.position:d,dx=v.x-a.x,dz=v.z-a.z,l=Math.hypot(dx,dz)
   const aim=l?(-dx*Math.sin(this.w.yaw)-dz*Math.cos(this.w.yaw))/l:0
   const rank=l-aim*1.1
   if(l<range&&rank<score&&Math.abs(v.y-a.y)<(d.p?.kind==='ladder'?4.5:2.4)){score=rank;best=d}
  }return best
 }
 cancel(){this.ghost?.removeFromParent();this.ghost=null;this.moving=null;this.pending=null;this.wire=null}
 preview(kind,u){
  this.cancel();this.moving=u;this.pending=kind;this.rotation=u?.r||0
  this.ghost=this.make(kind);this.root.add(this.ghost)
  this.ghost.traverse(m=>{if(m.isLineSegments)m.visible=false;if(m.isMesh){m.material=this.previewMaterial;m.castShadow=false}})
 }
 spot(){
  const w=this.w,a=w.player.root.position
  this.ray.setFromCamera({x:0,y:0},w.camera)
  const hit=this.ray.intersectObjects(this.surfaces,false)[0]
  const pt=hit&&hit.distance<9?hit.point.clone():V(a.x-Math.sin(w.yaw)*4,a.y,a.z-Math.cos(w.yaw)*4)
  if(this.grid){pt.x=Math.round(pt.x);pt.z=Math.round(pt.z)}
  this.ray.set(V(pt.x,a.y+2,pt.z),V(0,-1,0))
  const floor=this.ray.intersectObjects(this.surfaces,false)[0]
  if(floor)pt.y=floor.point.y
  let error=this.check(pt)
  this.ghost.position.copy(pt);this.ghost.rotation.y=this.rotation
  this.previewMaterial.color.set(error?0xff4930:0x50ffab)
  return {error,pos:{x:pt.x,y:pt.y,z:pt.z,r:this.rotation}}
 }
 check(pt){
  const a=this.w.player.root.position
  if(Math.hypot(pt.x-this.w.player.spawn.x,pt.z-this.w.player.spawn.z)<1.45)return 'Здесь точка старта';
  if(dist(pt,a)<1.55)return 'Слишком близко'
  if(pt.y<this.net.height-.01)return 'Под водой'
  for(const x of [-.84,0,.84])for(const z of [-.84,0,.84]){
   this.ray.set(V(pt.x+x,pt.y+1,pt.z+z),V(0,-1,0))
   const hit=this.ray.intersectObjects(this.surfaces,false)[0]
   if(!hit||Math.abs(hit.point.y-pt.y)>.09)return 'Край или уклон'
  }
  const bounds=new T.Box3().setFromCenterAndSize(V(pt.x,pt.y+1.1,pt.z),V(1.8,2.2,1.8))
  for(const n of this.blocks)if(n.collider?.isEnabled()&&bounds.intersectsBox(new T.Box3().setFromObject(n.mesh)))return 'Мешает стена или объект'
  if(this.net.units.some(u=>u!==this.moving&&dist(u,pt)<1.94))return 'Мешает оборудование'
  return ''
 }
 keypress(code){
  const g=this.net,s=g.s,u=this.closest(3.2,true)
  if(s.won)return
  if(code==='KeyZ'){this.cancel();this.home();return}
  if(code==='KeyB'){this.cancel();this.menu=true;this.pause(true);this.ui.show('shop');return}
  if(code==='KeyT'){this.cancel();return}
  if(!s.cup)return this.msg('Сначала подбери стаканчик')
  if(code.startsWith('Digit')){
   if(g.locked)return this.msg('Техника откроется после покупки ведра')
   const k=types[Number(code.at(-1))-1]
   if(g.requirement(k))return this.msg(g.requirement(k))
   if(s.money<g.costs[k])return this.msg(titles[k]+' · нужно '+g.costs[k]+' ₽')
   this.preview(k);this.menu=false;return
  }
  if(code==='KeyG')this.grid=!this.grid
  if(code==='KeyR')this.rotation+=Math.PI/2
  if(this.ghost)return
  if(!u)return this.msg('Подойди к технике')
  if(code==='KeyM')this.preview(u.kind,u)
  if(code==='KeyX'){this.cancel();g.remove(u);this.refresh();this.msg('Разобрано · деньги возвращены')}
  if(code==='KeyF'){
   if(!this.wire){if(['gen','sale'].includes(u.kind))return this.msg('Выбери выход насоса, бака или фильтра');this.wire=u;this.msg('Подойди к входу · F')}
   else{this.msg(g.connect(this.wire,u));this.wire=null;this.redraw=true}
  }
  this.save()
 }
 transfer(kind,station){
  const seconds=kind==='fill'?(this.net.s.bottle?1.8:1.25):1.15
  this.transferJob={kind,station,seconds,left:seconds}
 }
 process(dt){
  const job=this.transferJob
  if(!job||!dt)return
  const g=this.net,s=g.s,a=this.w.player.root.position,fill=job.kind==='fill'
  if((fill?dist(a,this.shore(a)):Math.hypot(a.x-job.station.x,a.z-job.station.z))>3.1||this.ghost){
   this.transferJob=null;this.msg('Операция отменена · подойди ближе');return
  }
  job.left-=dt
  if(job.left>0)return
  this.transferJob=null
  if(fill){
   const before=s.carry
   this.msg(g.use({kind:'tap',zone:1}))
   if(s.carry>before)this.action('scoop')
  }else if(s.carry){
   g.sell('carry');this.action('pour')
   this.msg(s.money>=g.nextSize.cost?'E · Купить · '+g.nextSize.name:'Продано')
  }
  this.save()
 }
 use(range){
  const g=this.net,s=g.s,a=this.w.player.root.position,d=this.closest(range)
  if(s.won||this.transferJob)return
  if(this.ghost){
   const {pos,error}=this.spot();if(error)return this.msg(error)
   if(!g.place(this.pending,pos,this.moving))return this.msg('Лимит или недостаточно денег')
   this.cancel();this.refresh();this.save();return this.msg('Установлено')
  }
  const near=dist(a,this.shore(a))<range
  let text=''
  if(!s.cup&&d?.p?.kind!=='cup')return this.msg('Подбери стаканчик')
  if(d?.kind==='hand'){
   if(this.stroke>0)return this.msg('Верни рукоять');const v=g.pump(d,g.bottle?24:72);text=v?'Выкачано '+Math.round(v)+' л':s.carry>=g.capacity?'Ёмкость полна':g.status(d)
   if(v){this.lever=d;this.stroke=g.goalsL?1.2:.6;this.sound('water')}
  }else if(d?.kind==='tank'){g.collect(d);text='Вода продана'}
  else if(d?.kind==='motor'){text=g.status(d)}
  else if(d?.p?.kind==='cup'){s.cup=true;this.action('pick');text='Стаканчик · подойди к воде'}
  else if(d?.p?.kind==='market'){
   if(s.carry&&g.bottle&&!s.big)return this.transfer('sell',d.model.position)
   if(s.carry){g.sell('carry');this.action('pour');text='Продано'}
   else if(!s.big){text=g.use({kind:'upgrade'});if(text.startsWith(g.vessel))this.action('pick')}
   else text='Набери воду'
  }else if(d?.p?.kind==='ladder'){
   const b=d.model.position;this.movePlayer(V(b.x+Math.sign(b.x)*1.6,b.y+4,b.z));text='Подъём'
  }else if(d?.p?.kind==='part'){s.part=true;text='Линза получена · поднимись к маяку'}
  else if(d?.p?.kind==='finish')text=g.use({kind:'finish'})
  else if(near&&s.level[1]&&g.bottle&&!s.big&&s.carry<g.capacity)return this.transfer('fill')
  else if(near&&s.level[1]){const before=s.carry;text=g.use({kind:'tap',zone:1});if(s.carry>before)this.action('scoop')}
  else text='Подойди ближе'
  this.msg(text);this.save()
 }
 frame(dt,paused){
  if(!this.w.player)return
  if(!this.ready)this.init()
  if(!this.ready)return
  if(dt&&this.net.goalsL&&this.holding&&!this.ghost&&!this.transferJob&&this.lever&&this.stroke<=0&&this.closest(2.9)===this.lever&&this.net.status(this.lever).startsWith('E ·'))this.use(2.9)
  this.process(dt)
  this.net.tick(dt)
  this.draw(dt,paused)
  if((this.timer=(this.timer||0)+dt)>.65){this.timer=0;this.save()}
 }
 dispose(){this.save();this.events.abort();this.cleanup?.()}
}
