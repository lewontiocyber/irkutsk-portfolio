'use strict';
(()=>{
 const root=document.documentElement;
 const layer=(tag,id)=>{
   const el=document.createElement(tag);el.id=id;el.hidden=true;el.setAttribute('aria-hidden','true');
   document.body.append(el);return el
 };
 const sky=layer('canvas','librarySnow'),canvas=layer('canvas','snowGround'),roll=layer('span','snowRoll');
 const air=sky.getContext('2d'),ctx=canvas.getContext('2d');
 if(!air||!ctx)return;
 const bank=document.createElement('button');bank.id='snowBank';bank.type='button';
 bank.setAttribute('aria-label','Скатать ком снега. Три нажатия создают снеговика. Delete — разбить.');
 const hint=document.createElement('div');hint.id='snowTip';hint.setAttribute('role','status');
 document.body.append(bank,hint);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const intro=document.getElementById('orbizIntro'),dialog=document.getElementById('dialog');
 const flakes=[],men=[],packs=new WeakMap(),pieces=[];
 let floor=[],ledges=[],w=0,h=0,last=0,frame=0,drag=null,dirty=true,shown=false,hideTip,activeX=0;
 let groundDirty=true,previousStep=0;
 const depth=208;
 function tell(message){
  hint.textContent=message;hint.classList.add('visible');
  clearTimeout(hideTip);hideTip=setTimeout(()=>hint.classList.remove('visible'),3800)
 }
 function flake(p,random){
  p.x=Math.random()*w;p.y=random?Math.random()*h:-5;p.z=.16+Math.random()**2*.84;
  p.a=Math.random()*Math.PI*2;return p
 }

 // Caps travel with the card, including native scroll, hover tilt and carousel transitions.
 function bounds(){
   dirty=false;ledges=[];
   const nodes=document.querySelectorAll('#featured .card,#games .card,#cards .card');
   for(const node of nodes){
     const b=node.getBoundingClientRect();
     if(!b.width||b.top<50||b.top>=h||b.right<0||b.left>w)continue;
     const shelf=node.parentElement.getBoundingClientRect();
     const l=Math.max(b.left+9,shelf.left),r=Math.min(b.right-9,shelf.right);
     if(l<r)ledges.push({node,l,r,x:b.left+9,y:b.top,span:b.width-18})
   }
   for(const edge of ledges){
     const {node,span}=edge;
     let cap=packs.get(node);
     if(!cap){
       const el=document.createElement('canvas');
       el.className='snow-cap';el.setAttribute('aria-hidden','true');el.width=600;el.height=18;
       const brush=el.getContext('2d');brush.scale(2,2);
       cap={el,brush,levels:Array.from({length:51},(_,i)=>2+.65*Math.cos(i*.32)+Math.random()*.85)};
       node.append(el);packs.set(node,cap);paintCap(cap)
     }
     edge.cap=cap
   }
 }
 function paintCap({brush:c,levels}){
   c.clearRect(0,0,300,9);c.beginPath();c.moveTo(0,0);
   for(let i=0;i<levels.length;i++)c.lineTo(i*6,levels[i]*Math.min(1,i*.38,(50-i)*.38));
   c.lineTo(300,0);c.closePath();
   const g=c.createLinearGradient(0,0,0,8);g.addColorStop(0,'#fff');g.addColorStop(1,'#b3c9e6d9');
   c.fillStyle=g;c.fill()
 }
 function pile(pack,x,y,l,r){
   ctx.beginPath();ctx.moveTo(l,y);
   for(let p=l;p<r;p+=3){
     const u=(p-x)/6,i=Math.floor(u),v=u-i;
     const a=pack[i]||0,b=pack[i+1]??a;
     ctx.lineTo(p,y-((1-v)*a+v*b)*Math.min(1,(p-l)/12,(r-p)/12))
   }
   ctx.lineTo(r,y);ctx.closePath();
   const grad=ctx.createLinearGradient(0,y-6,0,y+1);
   grad.addColorStop(0,'#fff');grad.addColorStop(1,'#c7d4e5e3');
   ctx.fillStyle=grad;ctx.fill()
 }
 function mound(pack,i,amount,limit){
   for(let j=-3;j<=3;j++)if(i+j>=0&&i+j<pack.length)pack[i+j]=Math.min(limit,Math.max(0,pack[i+j]+amount*(1-Math.abs(j)*.25)))
 }
 function dot(x,y,r,fill){ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill()}
 function ball(x,y,r){
   const g=ctx.createRadialGradient(x-r*.36,y-r*.42,.4,x,y,r);
   g.addColorStop(0,'#fff');g.addColorStop(.7,'#e5eaf2');g.addColorStop(1,'#97a9bf');
   dot(x,y,r,g)
 }
 function person({x,n,r}){
   const y=h-r-5;
   ball(x,y,r);
   if(n<2)return;
   const mid=y-1.42*r;
   ball(x,mid,r*.75);
   for(const cy of [mid,mid+.32*r,y-.25*r,y+.12*r])dot(x,cy,r*.082,'#102038');
   if(n<3)return;
   const head=mid-1.04*r;
   ball(x,head,r*.56);
   for(const a of [-1,1])dot(x+a*.2*r,head-.07*r,.069*r,'#101828');
   ctx.fillStyle='#be893c';ctx.beginPath();ctx.moveTo(x,head);ctx.lineTo(x+.48*r,head+.13*r);ctx.lineTo(x,head+.15*r);ctx.fill();
   ctx.fillStyle='#771e2a';ctx.fillRect(x-.54*r,head+.4*r,1.08*r,r*.22);ctx.fillRect(x+.22*r,head+.5*r,r*.23,r*.58);
   ctx.fillStyle='#102039';ctx.fillRect(x-.68*r,head-.48*r,1.36*r,.12*r);ctx.fillRect(x-.43*r,head-r,.86*r,.55*r);
   ctx.fillStyle='#debe82';ctx.fillRect(x-.43*r,head-.62*r,.86*r,.09*r)
 }
 // A short strip for grounded snow and fragments. The pointer ball is composited separately.
 function drawGround(t){
   groundDirty=false;
   ctx.clearRect(0,h-depth,w,depth);
   pile(floor,0,h,-12,w+12);
   men.forEach(person);
   const dt=Math.max(0,Math.min(.045,(t-previousStep)*.001));previousStep=t;
   for(let i=pieces.length-1;i>=0;i--){
     const p=pieces[i];
     p.age+=dt;
     if(p.age>=p.life){pieces.splice(i,1);continue}
     p.vy+=740*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
     const ground=h-(floor[Math.floor(p.x/6)]||9)-p.r;
     if(p.y>ground&&p.vy>0){p.y=ground;p.vy*=-.38;p.vx*=.66}
     ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.a+p.age*p.spin);
     ctx.globalAlpha=Math.min(1,(p.life-p.age)*3.2);
     if(p.tint){ctx.fillStyle=p.tint;ctx.fillRect(-p.r,-p.r*.4,p.r*2,p.r*.8)}
     else if(p.r<3)dot(0,0,p.r,'#f8faff');
     else{
       ctx.beginPath();ctx.moveTo(-p.r,-p.r*.2);ctx.lineTo(-p.r*.25,-p.r);ctx.lineTo(p.r*.9,-.35*p.r);ctx.lineTo(p.r*.5,p.r);ctx.lineTo(-p.r*.8,p.r*.6);ctx.closePath();
       ctx.clip();ball(0,0,p.r*1.1)
     }
     ctx.restore()
   }
 }
 function scatter(m){
   men.splice(men.indexOf(m),1);
   const now=performance.now();if(!pieces.length)previousStep=now;
   if(!reduce.matches){
     for(let i=0;i<38;i++){
       const size=i<9?m.r*(.23+Math.random()*.24):.8+Math.random()*1.9;
       const tint=['#0f203a','#0d1931','#8d2132','#c9984c'][i];
       pieces.push({x:m.x+(Math.random()-.5)*m.r,y:h-6-m.r*(i<4?3.4:.6+Math.random()*2.9),
         vx:(Math.random()-.5)*340,vy:-55-Math.random()*245,a:Math.random()*6,spin:(Math.random()-.5)*15,
         age:0,life:.56+Math.random()*.76,r:size,tint})
     }
     if(pieces.length>152)pieces.splice(0,pieces.length-152)
   }
   mound(floor,Math.floor(m.x/6),5,19);
   tell('Снеговик рассыпался');layout()
 }
 document.addEventListener('contextmenu',e=>{
   if(!shown||drag)return;
   const m=men.find(m=>m.n===3&&Math.abs(m.x-e.clientX)<=m.r+4&&e.clientY>=h-8-4.5*m.r&&e.clientY<=h);
   if(!m)return;
   e.preventDefault();e.stopPropagation();scatter(m)
 },true);
 bank.addEventListener('keydown',e=>{
   if(e.key==='Delete'){
     const m=men.find(m=>m.x===activeX)||men.at(-1);
     if(m)scatter(m)
   }
 });
 function drawAir(t,dt){
   air.clearRect(0,0,w,h);
   for(const p of flakes){
     const old=p.y;
     p.y+=dt*(22+53*p.z);p.x+=Math.cos(t*.00095+p.a)*dt*14;
     if(p.x<-2)p.x=w+1;if(p.x>w+2)p.x=-1;
     for(const b of ledges)if(old<b.y&&p.y>=b.y&&p.x>b.l&&p.x<b.r){
       mound(b.cap.levels,Math.round((p.x-b.x)*50/b.span),.54+p.z,8);
       paintCap(b.cap);flake(p,false);break
     }
     if(p.y>=h-(floor[Math.floor(p.x/6)]||0)){
       mound(floor,Math.floor(p.x/6),.68+p.z,19);groundDirty=true;flake(p,false)
     }
   }
   for(let i=0;i<4;i++){
     air.beginPath();
     for(const p of flakes)if(p.y>58&&Math.floor(p.z*4)===i){
       const r=.45+p.z*1.35;
       air.moveTo(p.x+r,p.y);air.arc(p.x,p.y,r,0,Math.PI*2)
     }
     air.fillStyle='rgba(239,245,255,'+(.3+i*.16)+')';air.fill()
   }
 }
 function tick(t){
   frame=0;if(!shown)return;
   if(dirty)bounds();
   if(!drag&&(!reduce.matches||!last)){
     drawAir(t,last?Math.max(0,Math.min(.075,(t-last)/1000)):0);last=t
   }
   if((groundDirty&&!drag)||pieces.length)drawGround(t);
   if(!reduce.matches&&(!drag||pieces.length))frame=requestAnimationFrame(tick)
 }
 function layout(){
   groundDirty=true;
   if(shown&&!frame)frame=requestAnimationFrame(tick)
 }
 function measure(){
   dirty=true;if(shown&&!frame)frame=requestAnimationFrame(tick)
 }
 function refresh(){
   shown=root.classList.contains('orbiz-winter')&&intro.hidden&&!document.hidden&&!dialog.open&&!document.body.classList.contains('in-scene');
   bank.hidden=canvas.hidden=sky.hidden=!shown;
   cancelAnimationFrame(frame);frame=0;last=0;
   drag=null;roll.hidden=true;root.removeAttribute('data-rolling');pieces.length=0;
   if(!shown){hint.classList.remove('visible');return}
   w=root.clientWidth;h=innerHeight;
   const d=Math.min(devicePixelRatio||1,2);
   sky.width=w;sky.height=h;
   canvas.width=w*d;canvas.height=depth*d;ctx.setTransform(d,0,0,d,0,(depth-h)*d);
   flakes.length=0;
   for(let i=0;i<Math.min(190,w*h/6500);i++)flakes.push(flake({},true));
   floor=Array.from({length:Math.ceil(w/6)+2},(_,i)=>floor[i]??(8+1.6*Math.sin(i*.18)+Math.random()*1.8));
   men.forEach(m=>m.x=Math.max(24,Math.min(w-24,m.x)));
   dirty=true;layout()
 }
 const watch=new MutationObserver(refresh);
 for(const [node,attribute] of [[root,'class'],[intro,'hidden'],[document.body,'class'],[dialog,'open']])watch.observe(node,{attributes:true,attributeFilter:[attribute]});
 for(const node of document.querySelectorAll('#featured,#games,#cards'))new MutationObserver(measure).observe(node,{childList:true});
 new ResizeObserver(measure).observe(document.querySelector('main'));
 addEventListener('resize',refresh);addEventListener('scroll',measure,{passive:true,capture:true});
 document.addEventListener('visibilitychange',refresh);reduce.addEventListener('change',refresh);
 document.addEventListener('transitionend',e=>{if(e.target.matches('.card'))measure()});
 function place(x,r){
   let m=men.find(o=>Math.abs(o.x-x)<Math.max(36,o.r*2.35));
   if(m&&m.n===3){scatter(m);return}
   if(m)m.n++;
   else{
     m={x:Math.min(w-26,Math.max(26,x)),n:1,r:Math.max(15,Math.min(24,r))};
     if(men.length>=12)men.shift();
     men.push(m)
   }
   activeX=m.x;
   tell(m.n===3?'Снеговик готов. Нажми на него правой кнопкой, чтобы разбить.':'Ком '+m.n+' из 3. Добавь ещё один рядом.');
   layout()
 }
 function follow(){
   roll.hidden=false;
   roll.style.transform='translate3d('+(drag.x-24)+'px,'+(drag.y-24)+'px,0) scale('+(drag.r/24)+')'
 }
 bank.addEventListener('pointerenter',()=>{if(!drag)tell('Проведи по сугробу и отпусти. Три кома рядом образуют снеговика.')});
 bank.addEventListener('pointerdown',e=>{
   if(e.button!==0||drag)return;
   e.preventDefault();bank.setPointerCapture(e.pointerId);
   root.setAttribute('data-rolling','');
   drag={id:e.pointerId,x:e.clientX,y:h-12,r:10};follow()
 });
 bank.addEventListener('pointermove',e=>{
   if(drag?.id!==e.pointerId)return;
   drag.r=Math.min(24,drag.r+Math.abs(e.clientX-drag.x)*.075);
   drag.x=e.clientX;drag.y=Math.min(e.clientY,h-drag.r-3);follow();
   mound(floor,Math.floor(drag.x/6),-1.2,19)
 });
 bank.addEventListener('pointerup',e=>{if(drag?.id===e.pointerId){place(e.clientX,drag.r);drag=null;roll.hidden=true;root.removeAttribute('data-rolling');layout()}});
 bank.addEventListener('lostpointercapture',()=>{drag=null;roll.hidden=true;root.removeAttribute('data-rolling');layout()});
 bank.addEventListener('click',e=>{if(e.detail===0)place(activeX||w*.5,19)});
 refresh()
})();
