'use strict';
// Visual layer shared by the catalog and editor, excluded from game exports.
(() => {
  const root=document.documentElement;
  const library=root.id==='orbiz-library';
  if(root.hasAttribute('data-player')||(!library && (typeof playingFile==='undefined'||playingFile)))return;
  const $id=id=>document.getElementById(id);
  const el=(tag,cls)=>{const n=document.createElement(tag);n.className=cls;return n};
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const toggle=el('button','night-switch icon');
  toggle.type='button';
  toggle.id='orbiz-winter-toggle';
  toggle.setAttribute('aria-label','Новогодняя тема');
  toggle.innerHTML='<svg class="i" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.55" stroke-linecap="round" stroke-linejoin="round">'+
    [0,60,120,180,240,300].map(a=>'<path transform="rotate('+a+' 12 12)" d="M12 12V2m-3 3 3 3 3-3"/>').join('')+'</svg>';
  $id(library?'appearanceButton':'appearanceSettings').before(toggle);
  if(!library){
    const small=matchMedia('(max-width:650px)');
    const shortcuts=$id('panelShortcuts');
    const sync=()=>{if(shortcuts)shortcuts.hidden=!small.matches};
    small.addEventListener('change',sync);sync()
  }
  // Keep reflections local to the hovered control. No listeners on game canvases.
  const fine=matchMedia('(hover:hover) and (pointer:fine)');
  const interactive=library
    ? '.library-views button,.asset-link,#heroActions .button,.card .game-actions .button,.top #launcherDownload'
    : '.panel-head,.library-head,#studioCreate,#worldBar,#worldModes,.mode-choice .template-card';
  let previous=null,lightFrame=0;
  let mx=0,my=0;
  const clear=()=>{
    previous?.classList.remove('night-shine');
    previous=null;
  };
  document.addEventListener('pointermove',event=>{
    if(!fine.matches||media.matches||event.buttons)return;
    const target=event.target.closest(interactive);
    if(previous!==target)clear();
    if(!target)return;
    previous=target;mx=event.clientX;my=event.clientY;
    if(lightFrame)return;
    lightFrame=requestAnimationFrame(()=>{
      lightFrame=0;
      if(!previous)return;
      const rect=previous.getBoundingClientRect();
      previous.style.setProperty('--beam-x',Math.round(mx-rect.left)+'px');
      previous.style.setProperty('--beam-y',Math.round(my-rect.top)+'px');
      previous.classList.add('night-shine');
    })
  },{passive:true});
  document.addEventListener('pointerleave',clear);
  document.addEventListener('scroll',clear,{capture:true,passive:true});
  const rail=library?$id('libraryBar'):document.querySelector('.topbar nav');
  const emblem=el('canvas','night-emblem');
  emblem.setAttribute('aria-hidden','true');
  emblem.style.display='none';rail.append(emblem);
  if(library) {
    const quick=el('nav','asset-links');
    quick.setAttribute('aria-label','Быстрый доступ к ассетам');
    const caption=el('span','rail-title');caption.textContent='Коллекции';quick.append(caption);
    for(const [kind,text,path] of [
      ['model','3D-модели','M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10'],
      ['sprite','Спрайты','M4 4h16v16H4zM8 8h1v2H8zm7 0h1v2h-1zM8 14v1h8v-1'],
      ['background','Фоны','M3 4h18v16H3zM3 17l5-6 4 5 4-4 5 6M16 8h.1'],
      ['prop','Предметы','m3 9 5-6h8l5 6-9 12zM3 9h18m-9 12L9 9l3-6 3 6-3 12']
    ]){
      const b=el('button','asset-link');
      b.innerHTML='<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="'+path+'"/></svg>';
      b.append(text);b.type='button';b.dataset.collectionKind=kind;
      b.onclick=()=>{
        libraryUI.go('assets');
        document.querySelector('#filters [data-kind="'+kind+'"]')?.click();
        window.scrollTo({top:0,behavior:'instant'});
      };
      quick.append(b)
    }
    const sync=()=>{
      const active=document.querySelector('#filters [aria-pressed=true]')?.dataset.kind;
      for(const b of quick.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.collectionKind===active&&libraryUI.scope==='assets'))
    };
    new MutationObserver(sync).observe($id('filters'),{childList:true});
    sync();$id('recentPlay').before(quick);
  }
  const sky=el('canvas','night-horizon'), snow=el('canvas','night-flakes');
  const zone=library?document.querySelector('#welcome .space'):document.querySelector('.script-panel');
  for(const canvas of [sky,snow]){
    canvas.setAttribute('aria-hidden','true');
    canvas.style.pointerEvents='none';
    canvas.style.display='none';canvas.hidden=true;zone.prepend(canvas);
  }
  if(library)window.orbizLandscape=canvas=>ridge(canvas);
  const key='orbiz-winter-theme';
  const winter=()=>root.classList.contains('orbiz-winter');
  function setWinter(on) {
    root.classList.toggle('orbiz-winter',on);
    toggle.setAttribute('aria-pressed',String(on));
    toggle.title=(on?'Выключить':'Включить')+' новогоднюю тему';
    snow.hidden=!on;sky.hidden=!library&&!on;
  }
  let on=true;
  try {on=localStorage.getItem(key)!=='off'}catch{}
  setWinter(on);
  function seed(n){return ()=>((n=(Math.imul(n,1664525)+1013904223)>>>0)/4294967296)}
  function context(canvas) {
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    const c=canvas.getContext('2d');if(!c)return;
    c.setTransform(dpr,0,0,dpr,0,0);return {c,w,h}
  }
  function glow(c,x,y,r,color) {
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);g.addColorStop(1,'transparent');
    c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)
  }
  function line(c,x,y,u,v,color,b=1){
    c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.lineWidth=b;c.strokeStyle=color;c.stroke()
  }
  function ridge(surface=sky){
    const view=context(surface);if(!view)return;
    const {c,w,h}=view,rand=seed(472);
    const id=surface===sky?$id('welcome')?.dataset.scene:'hornli';
    const lake=id==='below',street=id==='district';
    const base=c.createLinearGradient(0,0,0,h);
    base.addColorStop(0,'#06070a');base.addColorStop(.33,street?'#382122':lake?'#0c2e34':'#18242f');
    base.addColorStop(.65,street?'#a56340':lake?'#378a89':'#8c8280');
    base.addColorStop(1,'#0c1018');c.fillStyle=base;c.fillRect(0,0,w,h);
    glow(c,w*.57,h*.57,h*.63,'#ffb26385');
    if(winter()){
      c.save();c.globalCompositeOperation='screen';
      for(let i=0;i<36;i++){
        c.beginPath();c.moveTo(w*.16,-h*.1);c.bezierCurveTo(w*.6,h*(1.1-i*.01),w*.56,-h*.22,w*1.12,h*(.18+i*.003));
        c.strokeStyle=lake?'#82ffed02':'#99bfff02';c.lineWidth=h*.065;c.stroke()
      }
      c.restore()
    }
    for(let i=0;i<w*.42;i++){
      const x=rand()*w,y=rand()*h*.6;
      c.globalAlpha=.12+rand()*.78;c.fillStyle='#ffefd8';const r=rand()**3*1.6+.5;c.fillRect(x,y,r,r);
      if(i%27===0){glow(c,x,y,8,'#ffddbfb0');line(c,x,y-4,x,y+4,'#ffe9bdac',.7)}
    }
    c.globalAlpha=1;
    const face=(points,color)=>{
      c.beginPath();for(const [x,y] of points)c.lineTo(x,y);c.closePath();c.fillStyle=color;c.fill()
    };
    const pine=(x,y,s,color)=>{
      line(c,x,y,x,y-s,color,Math.max(.5,s*.012));
      for(let k=1;k<16;k++){
        const span=s*k*.014*(.55+rand()*.55),cy=y-s+k*s*.055;
        face([[x,cy-s*.06],[x+span,cy+s*.12],[x,cy+s*.07],[x-span,cy+s*.11]],color)
      }
    };
    const terrain=['#536273','#303f4d','#1b2633','#0e161f','#090e14'];
    for(let l=0;l<5;l++){
      let row=[];
      for(let x=-2;x<w+4;x+=2){
        const t=x/w,peak=Math.abs(Math.sin(t*(8+l)+l*17.6));
        let y=h*(.41+.115*l+.135*peak+.04*Math.sin(t*35+l)+.019*Math.sin(x*.092)+.017*rand());
        row.push([x,y]);
      }
      face([...row,[w+2,h],[-2,h]],terrain[l]);
      for(let i=1;i<row.length;i++){
        const [x,y]=row[i];
        if(l<3&&winter()&&row[i-1][1]>y){
          face([[x-2,row[i-1][1]],[x,y],[x-rand()*16,y+rand()*h*.105]],'#e4edfa29')
        }
        if(l>=3&&rand()>.76)pine(x,y+3,h*(.015+rand()**2*.045)*(l-2),terrain[l]);
        if(l===3&&rand()>.87){
          const yy=y+rand()*h*.12;
          glow(c,x,yy,7,'#ffb052ac');c.fillStyle='#ffdfab';c.fillRect(x,yy,2,1.4)
        }
      }
    }
    if(winter())for(let i=0;i<45;i++){
      const x=rand()**3*w*.25;
      pine(i%2?x:w-x,h+15,h*(.055+.31*rand())*(1-x/w*2),'#05090e')
    }
  }

  let gem,flakes,offset=0,aim=0;
  function orbit(time){
    if(!gem)return;
    aim+=(offset-aim)*.12;
    window.orbizMark(emblem,.42*Math.sin(time*.0007)+aim*.4,-.17+.13*Math.cos(time*.00063),.014,-.1)
  }
  function snowfall(time){
    if(!flakes||!winter())return;
    const {c,w,h}=flakes;c.clearRect(0,0,w,h);

    // Warm micro lights on fine suspended wires.
    for(let j=0;j<2;j++){
      if(library&&w<670&&j)break;
      const span=library?w*.28:w*.36,dir=j?-1:1;
      const at=t=>[j*w+dir*t*span-(j&&library?Math.min(w*.24,243):0),library?(-5+Math.min(28,h*.06)*Math.sin(Math.PI*t)-7*t):h*(.06+.095*Math.sin(Math.PI*t)-.09*t)];
      let last=at(0);
      for(let i=1;i<=44;i++){
        const p=at(i/44);line(c,...last,...p,'#99815c8a',.9);last=p;
        if(i%4===0){
          const y=p[1]+4+(i%3)*3;
          line(c,p[0],p[1],p[0],y,'#927444a8',.8);
          glow(c,p[0],y,10+Math.sin(time*.001+i)*4,'#ffb647de');
          c.fillStyle='#fff0c1';c.beginPath();c.arc(p[0],y,1.8,0,Math.PI*2);c.fill()
        }
      }
    }
  }
  let frame=0,lastPaint=0,visible=true;
  function draw(t) {
    frame=0;
    if(document.hidden||root.hasAttribute('data-player')||(!library&&$id('run')?.classList.contains('run-active')))return;
    if(!media.matches&&!(library&&$id('welcome').classList.contains('paused'))&&(gem||visible&&flakes&&winter()))frame=requestAnimationFrame(draw);
    if(t&&t-lastPaint<42)return;
    lastPaint=t;
    if(root.hasAttribute('data-rolling'))return;
    orbit(t);if(visible)snowfall(t)
  }
  function refresh(){
    if(frame)cancelAnimationFrame(frame);
    gem=context(emblem);flakes=context(snow);
    ridge();draw(0)
  }
  new ResizeObserver(refresh).observe(zone);
  new ResizeObserver(refresh).observe(emblem);
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)refresh()}).observe(zone);
  if(library)new MutationObserver(refresh).observe($id('welcome'),{attributes:true,attributeFilter:['data-scene','class']});
  else new MutationObserver(refresh).observe($id('run'),{attributes:true,attributeFilter:['class']});
  emblem.addEventListener('pointermove',e=>{offset=(e.offsetX/emblem.clientWidth-.5)*3});
  emblem.addEventListener('pointerleave',()=>{offset=0});
  document.addEventListener('visibilitychange',refresh);
  media.addEventListener('change',refresh);
  toggle.onclick=()=>{
    setWinter(!winter());
    try{localStorage.setItem(key,winter()?'on':'off')}catch{}
    refresh()
  };
  new MutationObserver(()=>orbit(performance.now())).observe(root,{attributes:true,attributeFilter:['data-accent']});
  window.addEventListener('storage',e=>{if(e.key===key){setWinter(e.newValue!=='off');refresh()}});
  refresh()
})();
