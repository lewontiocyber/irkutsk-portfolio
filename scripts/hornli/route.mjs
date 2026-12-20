import {assemble} from './components.mjs'
export const clamp=(v,a,b)=>Math.max(a,Math.min(v,b)),mix=(a,b,t)=>a+(b-a)*t;
export function route(project){
 const scene=assemble(project)
 const {cfg,nodes,huts,cuts,weather,goal,end,home,motion}=scene
 const reach=clamp(cfg.alpineAxes||108,40,150)/100,hold=clamp(cfg.alpineHold||2.4,1,6)
 const slide=clamp(cfg.alpineSlide||2.6,1,5),install=clamp(cfg.alpineClip||1.8,1,4),range=clamp(cfg.alpineRope||6,3,12)
 const smooth=t=>{t=clamp(t,0,1);return t*t*(3-2*t)}
 const rows=[],strips=[];
 function row(a,b,t){

  const d=mix(a.d,b.d,t),blend=Math.min(1,Math.max(0,d-8)/5,...huts.map(h=>Math.abs(d-h.d)/6),Math.abs(d-end)/5)
  const face=b.y-a.y>scene.player.grade*.01*(b.d-a.d)
  let shift=0,bank=0,widthCut=1.76
  for(const [start,end,sign,offset,width] of cuts){
   if(d>=start-3&&d<end+3)widthCut=width
   shift+=sign*offset*smooth((d-start)/(end-start))*(1-smooth((d-end)/27))
   bank+=sign*smooth((d-start+3)/4)*smooth((end+3-d)/4)
  }
  const cliff=Math.min(1,Math.abs(bank)),noise=blend*(1-cliff*.78)
  // Broad shoulders and switchbacks share their profile with the collision rows.
  const contour=smooth((d-22)/42)*smooth((end-d)/28)*Math.min(1,...huts.map(h=>smooth((Math.abs(d-h.d)-14)/28)))
  const shoulder=contour*(3.25*Math.sin(d*.036)+1.2*Math.sin(d*.078))
  const x=mix(a.x,b.x,t)+shift+shoulder+noise*(.93*Math.sin(d*.135)+.52*Math.cos(d*.238))
  const y=mix(a.y+a.h/2,b.y+b.h/2,t)+noise*(.105*Math.sin(d*.75)+.038*Math.sin(2*d))
  const width=face?Math.max(1.34,mix(a.w,b.w,t)*.46+.18*Math.sin(d*.46)):Math.max(1.05,mix(a.w,b.w,t)/2+.13*noise*Math.sin(d*.63))
  const r=mix(width,widthCut*.5+.14*Math.sin(d*1.04)+.09*Math.sin(d*2.16),cliff)
  const kind=scene.zone(scene.surfaces,d)?.kind
  const ice=kind==='ice'
  return {d,x,y,r,ice,face,cliff:bank,snow:!ice&&kind==='snow',bank:noise*.15*Math.cos(d*.48)-bank*.16,color:a.color}
 }
 for(let i=1;i<nodes.length;i++){
  const a=nodes[i-1],b=nodes[i],n=Math.ceil((b.d-a.d)*2);
  for(let j=0;j<n;j++)rows.push(row(a,b,j/n));
  if(!n)rows.push(row(a,b,0))
 }
 rows.push(row(nodes.at(-1),nodes.at(-1),0));
 for(let i=1;i<rows.length;i++)if(rows[i].d>rows[i-1].d)strips.push([rows[i-1],rows[i]]);
 for(const a of rows){
  const k=Math.min(1,Math.abs(a.d-330)/4,Math.max(0,a.d-8)/4)
  a.nodes=Array.from({length:7},(_,i)=>{
   const u=i/3-1,h=k*(.077*Math.sin(5*u+a.d*1.26)+.058*Math.cos(8*u-a.d*.58)+.21*u*u*Math.sin(.63*a.d))
   return [a.x+a.r*u,a.y+a.bank*u+h,-a.d]
  })
 }
 function floor(d,x){
  let lo=0,hi=strips.length-1;
  while(lo<hi){const m=lo+hi>>1;if(strips[m][1].d<=d)lo=m+1;else hi=m}
  const [a,b]=strips[lo],t=clamp((d-a.d)/(b.d-a.d),0,1),cx=mix(a.x,b.x,t),r=mix(a.r,b.r,t);
  const j=clamp(Math.floor(3+3*(x-cx)/r),0,5),l=a.nodes[j],m=a.nodes[j+1],n=b.nodes[j],o=b.nodes[j+1]
  const dx=x-mix(l[0],n[0],t),diagonal=t*(o[0]-n[0])
  const y=dx<diagonal?mix(l[1],n[1],t)+dx*(o[1]-n[1])/(o[0]-n[0]):mix(l[1],o[1],t)+(dx-diagonal)*(m[1]-l[1])/(m[0]-l[0])
  return {x:cx,d,y,r,face:a.face,cliff:a.cliff,dx:(b.x-a.x)/(b.d-a.d),ice:a.ice,snow:a.snow,slope:(b.y-a.y)/(b.d-a.d)}
 }
 const pace=clamp(+project.variables.find(v=>v.name==='Скорость на тропе')?.value||2.835,1,4);const max=clamp(+project.variables.find(v=>v.name==='Запас сил')?.value||100,50,200);
 const shelters=rows.filter(a=>a.d>18&&a.d<620&&Math.abs(a.d%39-19)<1.3);
 const s={scene,picks:[null,null],summit:floor(end,floor(end,0).x).y,rows,huts,floor,x:0,d:0,y:0,vx:0,vd:0,hp:max,max,time:0,wind:0,safe:false,falls:0,surface:floor(0,0),checkpoint:0,done:false,message:'',notice:0,down:false,hand:1,plant:0,hold,reach:0,drill:0,latched:false,sliding:false,caught:false,range,rope:null,drop:0,strike:0};
 const say=m=>{s.message=m;s.notice=2.4};
 function place(d){let x=floor(d,0).x;Object.assign(s,{d,x,y:floor(d,x).y,surface:floor(d,x),vx:0,vd:0})}
 place(0);


 // An installed clip belongs to exactly one physical point until collected.
 s.anchors=[]
 const distance=(a,b)=>Math.hypot(a.x-b.x,a.d-b.d,a.y-b.y)
 const stock=10
 function updateRope(){
  s.free=stock-s.anchors.length
  s.near=s.anchors.find(a=>distance(a,s)<1.12)
  s.rope=s.anchors.filter(a=>distance(a,s)<=range).sort((a,b)=>distance(a,s)-distance(b,s))[0]||null
  s.safe=!!s.rope
  s.remaining=s.safe?range-distance(s,s.rope):0
 }
 updateRope()
 function clear(){
  s.picks.fill(null);s.vx=s.vd=s.reach=s.plant=s.drill=s.strike=0;s.collect=null
  s.sliding=s.caught=s.atFoot=false;s.edge=null;s.braking=false;s.stall=0;s.idleWind=0
 }
 function fall(){
  const anchor=s.rope
  clear();s.falls++;s.drop=.55
  if(anchor){
   Object.assign(s,{x:anchor.x,y:anchor.y,d:anchor.d,surface:floor(anchor.d,anchor.x),caught:true})
   say('Верёвка удержала · отдохни и возьми хват')
  }else{
   place(s.checkpoint);s.hp=max;say('Срыв · возврат к последней полке')
  }
  updateRope()
 }
 function edgeFall(sign){
  const f=s.surface
  const rim=f.x+sign*(f.r-.04)
  const y=floor(s.d,rim).y
  clear()
  s.edge={sign,rim,y,t:0,grip:false,progress:0,miss:false}
  s.x=rim;s.y=y
 }
 function edgeStep(dt,k,yaw){
  const e=s.edge
  e.t+=dt
  if(!e.grip){
   s.x=e.rim+e.sign*(.08+e.t*.84)
   s.y=e.y-5.8*e.t*e.t
   if(e.t>(s.safe?.46:1.04))fall()
   return
  }
  const inward=-e.sign*((+!!k.KeyD- +!!k.KeyA)*Math.cos(yaw)-(+!!k.KeyW- +!!k.KeyS)*Math.sin(yaw))
  e.progress=clamp(e.progress+dt*(inward>.32?1.12:-.28),0,1)
  s.hp=Math.max(0,s.hp-dt*13)
  s.x=mix(e.fromX,e.rim-e.sign*.54,e.progress)
  s.y=mix(e.fromY,floor(s.d,s.x).y,e.progress)
  if(e.progress>=1){
   s.surface=floor(s.d,s.x);s.edge=null;s.plant=hold;s.reach=0;s.strike=.18
   updateRope();say('На гребне · поставь следующий зацеп')
  }else if(!s.hp||e.t>2.55)fall()
 }
 s.release=()=>{
  if(s.drop||s.edge||s.drill||s.caught)return
  s.picks.fill(null);s.reach=s.plant=0;s.braking=false
 }
 s.hit=hand=>{
  if(s.done||s.drop||s.drill||s.strike>0)return
  if(s.edge){
   const e=s.edge
   if(e.grip||e.miss)return
   if(hand!==+(e.sign<0)||e.t<.09||e.t>.62||s.hp<16){e.miss=true;return}
   Object.assign(e,{grip:true,fromX:s.x,fromY:s.y})
   s.hand=hand;s.picks[hand]={x:e.rim,d:s.d,y:e.y,time:s.time}
   s.sound?.('hit');return
  }
  if(!s.atFoot&&!s.surface.face&&!s.edge){say('Подойди к склону');return}
  if(hand===s.hand){say(hand?'Теперь ЛКМ':'Теперь ПКМ');return}
  if(s.plant>0&&s.reach>.06){say('Сначала перенеси вес · W или S');return}
  if(s.hp<4){say('Нет сил · отдохни на страховке');return}
  // Search by height as well as depth so the tips stay on steep faces.
  let d=s.d,x=s.x,y=s.y
  for(let i=1;i<=27;i++){
   const z=clamp(s.d+i*.055,nodes[0].d,nodes.at(-1).d),a=floor(z,s.x)
   const xx=clamp(s.x+(hand?.32:-.32),a.x-a.r+.09,a.x+a.r-.09)
   const yy=floor(z,xx).y
   if(yy-s.y>1.91||Math.hypot(xx-s.x,z-s.d)>1.49)break
   d=z;x=xx;y=yy
  }
  if(d===s.d){say('Сместись ближе к центру склона');return}
  s.picks[hand]=Object.freeze({x,d,y,time:s.time})
  s.hp-=3.45;s.plant=hold;s.reach=reach;s.hand=hand;s.strike=.48;s.sound?.('hit');s.notice=0
  if(s.sliding){s.vd=0;s.stall=0}
  s.sliding=s.caught=false
 }
 s.step=(dt,k,yaw=0)=>{
  if(s.done)return;
  s.time+=dt;s.notice-=dt;s.drop=Math.max(0,s.drop-dt);s.strike=Math.max(0,s.strike-dt);
  const cycle=weather?(s.time-weather.delay)%weather.period:0;
  let auto=project.variables.find(v=>v.name==='Метель')?.value!==0&&weather&&s.time>weather.delay?clamp(Math.min(cycle/13,(weather.length-cycle)/16),0,1):0;
  s.wind+=clamp((s.testWeather??auto)-s.wind,-dt/12,dt/9);
  s.shelter=Math.abs(s.surface.cliff)>.7||(huts.some(a=>Math.abs(a.d-s.d)<5)||shelters.some(a=>Math.abs(a.d-s.d)<2.7&&s.x<a.x+1.1));
  s.gust=s.wind*(s.shelter?.06:1.16);
  if(s.drop>0)return;
  const up=+!!k.KeyW- +!!k.KeyS,side=+!!k.KeyD- +!!k.KeyA;

  const f=s.surface,slow=k.ShiftLeft||k.ShiftRight

  if(s.edge){edgeStep(dt,k,yaw);return}
  const travel=up*Math.cos(yaw)+side*Math.sin(yaw)
  const descend=travel<-.45&&!k.KeyE&&!s.sliding
  // Braking on a controlled descent is distinct from catching a fall.
  if(descend)s.braking=true
  else if(!f.face||travel>.1||side||s.sliding||s.plant||s.caught)s.braking=false
  if(descend){
   s.sliding=s.caught=false;s.stall=0;s.atFoot=false
   s.picks.fill(null);s.plant=s.reach=0
  }
  if(!k.KeyE){s.drill=0;s.latched=false}
  if(k.KeyE&&!s.latched&&!s.sliding){
   if(!s.drill){
    s.collect=s.near
    if(s.collect&&s.caught&&f.face){say('Сначала возьми хват');s.latched=true}
    else if(!s.collect&&!s.free){say('Нет карабинов · забери установленный');s.latched=true}
    else if(f.face&&!s.braking&&!s.plant&&!s.caught){say('Сначала поставь ледоруб');s.latched=true}
    else if(f.face&&!s.caught&&s.hp<=4*(s.collect?.68:install)+.1){say('Не хватает сил для карабина');s.latched=true}
    else{
     const d=clamp(s.d+.42/Math.max(1,f.slope),nodes[0].d,end)
     const edge=floor(d,s.x),x=clamp(s.x+.27,edge.x-edge.r+.13,edge.x+edge.r-.13)
     s.installPoint=s.collect?.point||{x,d,y:floor(d,x).y}
    }
   }
   if(!s.latched){
    s.vx=s.vd=0
    const prev=s.drill
    s.drill+=dt/(s.collect?.68:install)
    if(f.face&&!s.caught)s.hp=Math.max(0,s.hp-dt*4)
    if(Math.floor(prev*6)!==Math.floor(s.drill*6))s.sound?.(s.drill>.7?'hit':'ice')
    if(s.drill>=1){
     if(s.collect)s.anchors.splice(s.anchors.indexOf(s.collect),1)
     else {
      s.anchors.push({d:s.d,x:s.x,y:s.y,point:s.installPoint})
      if(f.face){
       s.caught=true;s.sliding=false;s.picks.fill(null)
       s.reach=s.plant=s.strike=0
      }
     }
     say(s.collect?'Карабин в рюкзаке':'Карабин защёлкнут · '+range+' м')
     s.latched=true;s.drill=0;updateRope()
    }
    // Bracing costs stamina. Cancelling never replenishes time or reach.
    return
   }
  }
  s.plant=Math.max(0,s.plant-dt);if(!s.plant)s.reach=0
  for(const [i,p] of s.picks.entries())if(p&&(!s.plant||distance(s,p)>2.58))s.picks[i]=null
  if(!f.face){s.sliding=false;s.caught=false;if(!s.atFoot&&s.plant){s.picks.fill(null);s.plant=s.reach=0}}
  if(f.face&&!descend&&!s.braking&&!s.plant&&!s.caught){
   if(s.safe&&distance(s,s.rope)<.14){s.caught=true;s.vd=0}
   else s.sliding=true
   s.drill=0
  }
  const steep=f.face||f.slope>.74,braced=slow||s.plant>0
  const effort=Math.hypot(s.vd,s.vx)
  s.hp=clamp(s.hp+dt*(s.caught?16:s.braking?4:f.face?-.66:effort<.08?12:5),0,max)
  if(!descend&&!s.hp&&!s.caught&&f.face){s.plant=0;s.sliding=true}
  const stride=slow?(f.face?.88:1.04):steep?(s.plant?motion.ascent:s.hp<8?.5:.91):f.ice?motion.ice:f.r<1.25?.94:f.snow?motion.snow:pace
  const speed=stride/Math.max(1,Math.hypot(side,up))
  const exposed=!s.safe&&!s.shelter&&!up&&!side&&!s.plant&&!s.drill&&s.wind>.56
  s.idleWind=exposed?(s.idleWind||0)+dt:0
  const drift=smooth((s.idleWind-2.6)/3.2)*s.gust
  const outward=Math.abs(f.cliff)>.03?Math.sign(f.cliff):1
  const shove=s.gust*(.14+.48*Math.sin(2.4*s.time)+.22*Math.sin(5*s.time))*(s.safe?.025:braced?.08:1)
              +outward*drift*(f.ice?1.32:.98)
  const damping=braced?16:f.ice?3.7-s.gust*1.4:f.snow?8:12
  const slip=f.ice&&!braced&&effort>.08?.065*(1+s.gust):0
  s.vx+=(speed*(side*Math.cos(yaw)-up*Math.sin(yaw))+shove-s.vx)*(1-Math.exp(-dt*damping));
  if(!s.sliding)s.vd+=(speed*(side*Math.sin(yaw)+up*Math.cos(yaw))-slip-s.vd)*(1-Math.exp(-dt*damping));

  if(s.drill||s.caught||(s.braking&&!descend))s.vd=s.vx=0
  if(descend){
   const incline=Math.max(0,f.slope,floor(s.d-.12,s.x).slope)
   s.vd=-Math.min(slow?.94:f.face?1.38:2.25,(slow?1.5:2.7)/Math.max(1,incline))
  }else if(f.face){
   if(s.sliding){
    s.vd=-Math.min(slide,Math.max(.22,-s.vd)+dt*7)
    s.stall=(s.stall||0)+dt
    if(s.stall>.88){fall();return}
   }else{
    s.stall=0
    const scale=Math.max(1,Math.hypot(1,f.slope)/1.46)
    const advance=Math.min(Math.abs(s.vd)*dt,s.reach/scale)
    s.vd=Math.sign(s.vd)*advance/dt
    s.reach=Math.max(0,s.reach-advance*scale)
   }
  }else s.stall=0
  let d=clamp(s.d+s.vd*dt,Math.max(nodes[0].d,-5),end),x=s.x+s.vx*dt;
  // Shift follows the bend, including on the way back. A/D sets a lateral offset.
  if((descend&&!side)||(!s.drill&&!s.caught&&slow&&up&&!side&&!s.sliding&&Math.abs(Math.cos(yaw))>.78)){
   const bend=floor(d,s.x)
   x=s.x+bend.x-f.x+clamp(f.x-s.x,-.43*dt,.43*dt)
   s.vx=0
  }
  if(descend&&s.down&&home&&d<home.d+2&&!side){
   d=Math.max(home.d,d)
   x=s.x+clamp(home.x+home.w/2+.5-s.x,-dt*2,dt*2)
  }
  for(let h of huts)if(Math.abs(d-h.d)<h.l/2+.24&&Math.abs(x-h.x)<h.w/2+.24){if(Math.abs(s.x-h.x)>=h.w/2+.24)x=s.x;else d=s.d}
  if(s.sliding&&s.safe&&s.d>=s.rope.d&&d<=s.rope.d+.035){fall();return}
  let next=floor(d,x)
  if(!descend&&!f.face&&next.face&&!s.plant){
   s.vd=0;d=s.d;next=floor(d,x);s.atFoot=true
  }else if(next.face||Math.abs(s.vd)>.05)s.atFoot=false
  // Block the uphill bank. The opposite edge is an actual drop.
  if(Math.abs(next.cliff)>.32&&(x-next.x)*Math.sign(next.cliff)<-next.r+.16){
   if((s.x-next.x)*Math.sign(next.cliff)<-next.r+.16){d=s.d;s.vd=0;next=floor(d,x)}
   x=next.x-Math.sign(next.cliff)*(next.r-.16);s.vx=0;next=floor(d,x)
  }

  if(Math.abs(x-next.x)>next.r){edgeFall(Math.sign(x-next.x));return}
  if(s.sliding&&!next.face){fall();return}
  Object.assign(s,{d,x,y:next.y,surface:next})
  const protectedBefore=s.safe
  updateRope()
  if(protectedBefore&&!s.safe)say('Вышел за радиус страховки')
  if(!next.face&&Math.abs(d-s.checkpoint)>42&&(s.down?d<s.checkpoint:d>s.checkpoint)&&next.r>=1.28&&Math.abs(next.cliff)<.2)s.checkpoint=d
  if(!s.down&&d>=end-.03){
   if(goal.win==='summit'){s.done=true;return}
   clear();s.down=true;s.turn=true;s.checkpoint=end-.5;say(goal.top+' м · Возвращайся к старту')
  }
  if(s.down&&Math.abs(d-(home?.d||0))<(home?.l/2||1)){
   if(!home||Math.abs(x-home.x-home.w/2)<1.25&&Math.abs(d-home.d)<1.5)s.done=true
   else say('Подойди к освещённой двери')
  }
 }
 return s
}
