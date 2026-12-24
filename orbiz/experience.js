'use strict';
(()=>{
 const by=id=>document.getElementById(id);
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const once='orbiz-intro-v1';
 const header=document.querySelector('header.top');
 const intro=by('orbizIntro'), seal=by('introMark'),land=by('introLand');
 let progress=0,yaw=0,aim=0,active=false,frame=0,last=0;
 function render(t=0){
  frame=0;
  if(!active||document.hidden||intro.hidden)return;
  if(!motion.matches)frame=requestAnimationFrame(render);
  if(t&&t-last<12)return;
  last=t;
  yaw+=(aim-yaw)*.12;
  const p=motion.matches?0:progress;
  window.orbizMark?.(seal,.32*Math.sin(t*.00077)+p*Math.PI*2+yaw,-.14+.15*Math.sin(t*.0009),.012+.22*Math.sin(Math.PI*p)**4,-.085+.14*p);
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
  intro.hidden=false;
  intro.classList.remove('chapter-two');
  try{sessionStorage.setItem(once,'seen')}catch{}
  window.scrollTo({top:0,behavior:'instant'});
  resize();
  Promise.race([document.fonts.ready,new Promise(resolve=>setTimeout(resolve,1300))]).then(()=>{
    requestAnimationFrame(()=>intro.classList.add('loaded'))
  })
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
 // Satin folds in the four banner slots already supported by the profile service.
 const cloth={orbit:[255,205,135],lagoon:[78,136,228],dusk:[223,55,78],glacier:[238,244,255]};
 let timer=0,hero,paused=false;
 try{paused=localStorage.getItem('orbiz-cloth-motion')==='off'}catch{}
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
  const pixels=ctx.createImageData(w,h),tone=cloth[hero.dataset.banner]||cloth.orbit;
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
