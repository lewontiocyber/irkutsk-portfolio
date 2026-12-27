'use strict';
(()=>{
 const by=id=>document.getElementById(id);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const once='orbiz-intro-v2';
 const header=document.querySelector('header.top');
 const intro=by('orbizIntro'), seal=by('introMark'),land=by('introLand');
 let progress=0,yaw=0,aim=0,active=false,frame=0,last=0;
 let birth=0;
 function film(t,p){
  const ctx=seal.getContext('2d'),w=seal.width;
  if(!w)return;
  const elapsed=motion.matches?6:Math.max(0,(t-birth)/1000);
  const ease=Math.pow(1-Math.min(1,elapsed/1.75),4);
  const a=motion.matches?0:elapsed;
  const turn=-.77*ease+.21*Math.sin(a*.78)+yaw*.6+.68*Math.sin(Math.PI*p);
  window.orbizMark?.(seal,turn,-.12+.095*Math.sin(a*.92),.009+.19*ease+.072*Math.sin(Math.PI*p)**2,-.075-.53*ease+.17*p);
  ctx.save();ctx.translate(w/2,w/2);ctx.scale(w,w);
  ctx.rotate(-.39+.055*Math.sin(a*.65)+p*.2);
  for(let ring=0;ring<2;ring++){
   const rad=.458-ring*.055,tilt=.181+.033*ring;
   for(const front of [false,true]){
    ctx.globalCompositeOperation=front?'source-over':'destination-over';
    ctx.beginPath();ctx.ellipse(0,0,rad,tilt,0,front?0:Math.PI,front?Math.PI:2*Math.PI);
    ctx.lineWidth=.0011;ctx.strokeStyle=ring?'#ffcd781f':front?'#ffe7ac73':'#ffdfac55';ctx.stroke();
    for(let j=0;j<56;j++){
     const phase=a*(ring?-.36:.49)+j*2.39996+p*2.1;
     if((Math.sin(phase)>0)!==front)continue;
     const x=rad*Math.cos(phase),y=tilt*Math.sin(phase);
     const sz=j%17===0?.007:.0013*(1+Math.cos(j*48+a)*.58);
     ctx.fillStyle=j%17===0?'#fff7d9':'#f5c981cc';
     ctx.beginPath();ctx.arc(x,y,sz,0,Math.PI*2);ctx.fill();
     if(j%17===0){
      const glow=ctx.createRadialGradient(x,y,0,x,y,.048);glow.addColorStop(0,'#ffd98acc');glow.addColorStop(1,'#ffae3900');
      ctx.fillStyle=glow;ctx.fillRect(x-.048,y-.048,.096,.096)
     }
    }
   }
  }
  ctx.restore()
 }
 function render(t=0){
  frame=0;
  if(!active||document.hidden||intro.hidden)return;
  if(!motion.matches)frame=requestAnimationFrame(render);
  if(t&&t-last<12)return;
  last=t;
  yaw+=(aim-yaw)*.12;
  const p=motion.matches?0:progress;
  film(t||performance.now(),p);
 }
 function update(){
  if(intro.hidden)return;
  if(scrollY>=intro.offsetHeight-1){
    const y=scrollY-intro.offsetHeight;
    active=false;cancelAnimationFrame(frame);intro.hidden=true;window.scrollTo({top:Math.max(0,y),behavior:'instant'});return
  }
  const height=intro.offsetHeight-innerHeight;
  const ratio=Math.max(0,Math.min(1,-intro.getBoundingClientRect().top/Math.max(1,height)));
  progress=ratio;
  intro.style.setProperty('--flight',motion.matches?0:ratio.toFixed(4));
  intro.classList.toggle('chapter-two',ratio>.48);
  const showing=scrollY<intro.offsetHeight;
  if(showing!==active){active=showing;if(!showing)cancelAnimationFrame(frame);else render()}
 }
 function resize(){
  if(intro.hidden)return;
  const scale=Math.min(2,devicePixelRatio||1);
  seal.width=Math.round(seal.clientWidth*scale);seal.height=Math.round(seal.clientHeight*scale);
  window.orbizLandscape?.(land);update();cancelAnimationFrame(frame);render()
 }
 function start(){
  birth=performance.now();last=0;intro.classList.remove("loaded");intro.hidden=false;
  intro.classList.remove('chapter-two');
  try{sessionStorage.setItem(once,'seen')}catch{}
  window.scrollTo({top:0,behavior:'instant'});
  resize();
  requestAnimationFrame(()=>intro.classList.add('loaded'))
 }
 function enter(){
  window.scrollTo({top:intro.offsetHeight,behavior:motion.matches?'instant':'smooth'});
  header.querySelector('.brand')?.focus({preventScroll:true})
 }
 by('introSkip').onclick=enter;
 by('introEnter').onclick=enter;
 by('introNext').onclick=()=>window.scrollTo({top:intro.offsetHeight-innerHeight,behavior:motion.matches?'instant':'smooth'});
 by('introReplay').onclick=()=>{start();by('introSkip').focus({preventScroll:true})};
 intro.addEventListener('pointermove',e=>{aim=(e.clientX/innerWidth-.5)*.8});
 intro.addEventListener('pointerleave',()=>{aim=0});
 document.addEventListener('keydown',e=>{if(e.key==='Escape'&&active&&!by('dialog').open)enter()});
 window.addEventListener('scroll',update,{passive:true});
 window.addEventListener('resize',resize);
 document.addEventListener('visibilitychange',resize);
 motion.addEventListener('change',resize);
 new MutationObserver(()=>{if(active&&motion.matches)render()}).observe(document.documentElement,{attributes:true,attributeFilter:['data-accent']});
 if(!intro.hidden)start();
 // Direct actions, author links and selected text keep their own behavior.
 document.addEventListener('click',e=>{
  if(e.defaultPrevented||e.target.closest('a,button,input,[role=button]')||window.getSelection()?.toString())return;
  e.target.closest('.card[data-kind=project]')?.querySelector('.preview')?.click()
 });
 // Launch the real dialog from the card while retaining its normal keyboard behavior.
 let source;
 document.addEventListener('click',e=>{
  const card=e.target.closest('.card');
  if(!card||!e.target.closest('.preview,.card-name')||by('dialog').open||motion.matches)return;
  source=card.getBoundingClientRect();
  setTimeout(()=>{if(!by('dialog').open)source=null},0)
 },true);
 const modal=by('dialog');
 new MutationObserver(()=>{
  if(!modal.open||!source)return;
  const from=source;source=null;
  const box=modal.getBoundingClientRect();
  const dx=from.x+from.width/2-box.x-box.width/2,dy=from.y+from.height/2-box.y-box.height/2;
  const scale=Math.min(.87,from.width/box.width,from.height/box.height);
  modal.animate([
   {transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')',opacity:.36,borderRadius:'30px'},
   {transform:'translate(0,0) scale(1)',opacity:1,borderRadius:'20px'}
  ],{duration:420,easing:'cubic-bezier(.15,.83,.25,1)'})
 }).observe(modal,{attributes:true,attributeFilter:['open']});
 // Classic satin banners stay on the original four slots; scenic banners paint their own canvas.
 const cloth={orbit:[255,205,135],lagoon:[78,136,228],dusk:[223,55,78],glacier:[238,244,255]};
 const scenic=new Set(['alpine','neon','ocean','aurora','forest','ember','nebula']);
 let timer=0,hero,paused=false;
 try{paused=localStorage.getItem('orbiz-cloth-motion')==='off'}catch{}
 function paintScenic(ctx,w,h,banner,time){
  const t=time*.00064;
  ctx.clearRect(0,0,w,h);
  if(banner==='alpine'){
   const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,'#070b16');sky.addColorStop(.62,'#15233c');sky.addColorStop(1,'#0a1018');
   ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#f4e2b4';ctx.beginPath();ctx.arc(w*.82,h*.2,9,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#d7c08a55';ctx.beginPath();ctx.arc(w*.82,h*.2,18+Math.sin(t)*2,0,Math.PI*2);ctx.fill();
   ctx.fillStyle='#ffffffcc';
   for(let i=0;i<28;i++){ctx.fillRect((i*47)%w,(i*19)%(h*.5),1.2,1.2)}
   ctx.fillStyle='#152033';ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(0,h*.62);ctx.lineTo(w*.16,h*.46);ctx.lineTo(w*.28,h*.64);ctx.lineTo(w*.5,h*.12);ctx.lineTo(w*.62,h*.5);ctx.lineTo(w*.76,h*.32);ctx.lineTo(w*.9,h*.56);ctx.lineTo(w,h*.42);ctx.lineTo(w,h);ctx.fill();
   ctx.fillStyle='#e7eef8';ctx.beginPath();ctx.moveTo(w*.5,h*.12);ctx.lineTo(w*.45,h*.28);ctx.lineTo(w*.55,h*.26);ctx.closePath();ctx.fill();
  }else if(banner==='neon'){
   ctx.fillStyle='#08202a';ctx.fillRect(0,0,w,h);
   ctx.strokeStyle='#3dffe0cc';ctx.lineWidth=2;
   for(let i=0;i<6;i++){const y=h*(.18+i*.12)+Math.sin(t+i)*3;ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(w,y+18);ctx.stroke()}
   ctx.strokeStyle='#ff4fd888';ctx.beginPath();ctx.moveTo(w*.1,h);ctx.lineTo(w*.42,h*.2);ctx.lineTo(w*.7,h*.72);ctx.lineTo(w,h*.28);ctx.stroke();
   ctx.fillStyle='#3dffe0';ctx.fillRect(w*.62,h*.18,18,3);ctx.fillStyle='#ff4fd8';ctx.fillRect(w*.2,h*.62,26,3);
  }else if(banner==='ocean'){
   const sea=ctx.createLinearGradient(0,0,0,h);sea.addColorStop(0,'#031018');sea.addColorStop(.55,'#063044');sea.addColorStop(1,'#021018');
   ctx.fillStyle=sea;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#0a3d4c';ctx.fillRect(0,h*.62,w,h*.38);
   ctx.fillStyle='#123844';ctx.fillRect(w*.18,h*.46,12,h*.16);ctx.fillRect(w*.46,h*.38,16,h*.24);ctx.fillRect(w*.72,h*.5,10,h*.12);
   ctx.fillStyle='#7ad0c8';ctx.fillRect(w*.2,h*.5,3,3);ctx.fillRect(w*.5,h*.42,3,3);
   ctx.strokeStyle='#7ad0c855';ctx.beginPath();
   for(let x=0;x<=w;x+=8){const y=h*.7+Math.sin(x*.04+t*2)*4;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}
   ctx.stroke();
  }else if(banner==='aurora'){
   ctx.fillStyle='#061018';ctx.fillRect(0,0,w,h);
   for(let i=0;i<3;i++){
    ctx.strokeStyle=i===1?'#5dffc2aa':'#f0c56aaa';ctx.lineWidth=10-i*2;ctx.beginPath();
    for(let x=0;x<=w;x+=6){const y=h*(.22+i*.1)+Math.sin(x*.03+t+i)*10;x?ctx.lineTo(x,y):ctx.moveTo(x,y)}
    ctx.stroke()
   }
   ctx.fillStyle='#ffffffaa';for(let i=0;i<18;i++)ctx.fillRect((i*53)%w,(i*17)%(h*.4),1.2,1.2);
  }else if(banner==='forest'){
   ctx.fillStyle='#0c2218';ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#d7c48a';ctx.beginPath();ctx.arc(w*.82,h*.2,8,0,Math.PI*2);ctx.fill();
   const pines=[[.08,.78,.28],[.22,.82,.34],[.4,.76,.4],[.58,.8,.32],[.76,.74,.38],[.92,.8,.3]];
   for(const [x,base,ht] of pines){
    ctx.fillStyle='#0d2418';ctx.fillRect(w*x-2,h*base,4,h-h*base);
    ctx.fillStyle='#123024';ctx.beginPath();ctx.moveTo(w*x,h*(base-ht));ctx.lineTo(w*x-16,h*base);ctx.lineTo(w*x+16,h*base);ctx.fill()
   }
  }else if(banner==='ember'){
   ctx.fillStyle='#1a0a08';ctx.fillRect(0,0,w,h);
   const glow=ctx.createRadialGradient(w*.5,h*.92,8,w*.5,h*.92,h*.95);
   glow.addColorStop(0,'#ffb15a');glow.addColorStop(.35,'#ff6a2a');glow.addColorStop(.7,'#7a220e');glow.addColorStop(1,'transparent');
   ctx.fillStyle=glow;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#2a100c';ctx.beginPath();ctx.moveTo(0,h);ctx.lineTo(0,h*.62);ctx.lineTo(w*.22,h*.38);ctx.lineTo(w*.38,h*.56);ctx.lineTo(w*.54,h*.22);ctx.lineTo(w*.7,h*.5);ctx.lineTo(w*.86,h*.3);ctx.lineTo(w,h*.48);ctx.lineTo(w,h);ctx.fill();
   ctx.fillStyle='#ffb15a';
   for(let i=0;i<14;i++){const x=(i*37+time*.02)%w,y=h*.7-((time*.03+i*13)%46);ctx.fillRect(x,y,2,2)}
  }else{
   ctx.fillStyle='#140c28';ctx.fillRect(0,0,w,h);
   const a=ctx.createRadialGradient(w*.28,h*.36,4,w*.28,h*.36,70);a.addColorStop(0,'#7a4dff88');a.addColorStop(1,'transparent');
   const b=ctx.createRadialGradient(w*.74,h*.58,4,w*.74,h*.58,64);b.addColorStop(0,'#3d8cff77');b.addColorStop(1,'transparent');
   ctx.fillStyle=a;ctx.fillRect(0,0,w,h);ctx.fillStyle=b;ctx.fillRect(0,0,w,h);
   ctx.fillStyle='#fff';
   for(let i=0;i<36;i++){const twinkle=.45+.55*Math.abs(Math.sin(t+i));ctx.globalAlpha=twinkle;ctx.fillRect((i*29)%w,(i*17)%h,1.3,1.3)}
   ctx.globalAlpha=1;
  }
 }
 function mount(){
  const current=modal.open?modal.querySelector('.identity'):null;
  if(hero===current)return;
  hero=current;cancelAnimationFrame(timer);if(!hero)return;
  hero.querySelectorAll('.identity-cover canvas,.cloth-motion').forEach(e=>e.remove());
  const field=document.createElement('canvas'),cover=hero.querySelector('.identity-cover');
  if(!cover)return;
  const w=340,h=140;field.width=w;field.height=h;field.setAttribute('aria-hidden','true');
  cover.append(field);
  const ctx=field.getContext('2d');if(!ctx)return;
  const banner=hero.dataset.banner,scene=scenic.has(banner);
  const pixels=scene?null:ctx.createImageData(w,h),tone=cloth[banner]||cloth.orbit;
  let previous=-100;
  const pause=document.createElement('button');pause.type='button';pause.className='cloth-motion';
  cover.append(pause);
  function paint(time=0){
    if(!hero?.isConnected||!modal.open||!field.isConnected)return;
    const run=!paused&&!motion.matches;
    pause.hidden=motion.matches;
    if(run)timer=requestAnimationFrame(paint);
    if(time&&time-previous<55)return;
    previous=time;
    if(scene){paintScenic(ctx,w,h,banner,motion.matches?0:time);return}
    const t=time*.00064;
    let pos=0;
    for(let j=0;j<h;j++){
     const v=j/h-.5,off=Math.sin(v*6+t)*.56,twist=Math.cos(v*10-t*.67);
     for(let i=0;i<w;i++){
      const u=i/w-.5;
      const radius=Math.sqrt(u*u+.25*v*v);
      const bend=Math.sin(9*u+3*v+t)+Math.cos(14*u-3*v-t*.56)*.48;
      const f=radius*31+bend*1.52+off+twist*.39+Math.cos(u*11+off*2)*.5;
      const light=Math.max(0,Math.sin(f+t*.22));
      const spec=light**20;
      const gloss=.065+.16*light+.35*spec+.32*Math.max(0,Math.cos(f*2.7+off))**42;
      const l=gloss*(.45+.55*Math.cos(u*9-v*5+t+Math.sin(v*6+u*5))**2)*Math.min(1,radius*6);
      for(let k=0;k<3;k++)pixels.data[pos++]=6+tone[k]*l+spec*l*44;
      pixels.data[pos++]=255
     }
    }
    ctx.putImageData(pixels,0,0)
  }
  function change(){
    cancelAnimationFrame(timer);previous=-100;
    pause.textContent=paused?'Включить фон':'Пауза';
    pause.setAttribute('aria-pressed',String(!paused));paint()
  }
  pause.onclick=()=>{paused=!paused;try{localStorage.setItem('orbiz-cloth-motion',paused?'off':'on')}catch{}change()};
  change()
 }
 new MutationObserver(mount).observe(modal,{childList:true,subtree:true,attributes:true,attributeFilter:['open']});
 motion.addEventListener('change',()=>{hero=null;modal.querySelectorAll('.identity-cover canvas,.cloth-motion').forEach(e=>e.remove());mount()});
})();
