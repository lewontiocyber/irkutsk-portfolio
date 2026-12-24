'use strict';
(()=>{
 const clips={'example-hornli':'alpine','example-district':'district','example-below':'below'};
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const anchor='.card[data-asset-id]';
 let target,timer,movie,detail;
 function release(){
   if(!detail)return;
   const v=detail;detail=null;v.pause();v.abortLoad?.abort();if(v.src.startsWith('blob:'))URL.revokeObjectURL(v.src);v.removeAttribute('src');v.load();v.remove()
 }
 const modal=$('dialog');
 modal.addEventListener('close',()=>{if(!modal.open)release()});
 new MutationObserver(()=>{if(detail&&!detail.isConnected)release()}).observe(modal,{childList:true,subtree:true});
 window.detailMovie=(preview,id)=>{
   release();
   if(!Object.hasOwn(clips,id))return;
   const v=document.createElement('video');detail=v;
   v.className='detail-movie';v.controls=true;v.muted=true;v.loop=true;v.playsInline=true;
   v.setAttribute('aria-label','Нарезка игрового процесса');
   const cover=preview.querySelector('img');if(cover)v.poster=cover.src;
   v.onloadeddata=()=>{if(v===detail)v.classList.add('loaded')};
   v.onerror=()=>{if(v===detail)release()};
   const clip='./engine/reel-'+clips[id]+'.mp4?v=edit2';
   v.abortLoad=new AbortController();
   const strip=document.createElement('div');strip.className='cut-strip';
   const titles={alpine:['Восхождение','Ледоруб','У обрыва'],district:['Старт','Кольца','Над крышами'],below:['Станция','Плотина','У воды']};
   titles[clips[id]].forEach((title,i)=>{
    const b=document.createElement('button');b.type='button';b.textContent=title;
    b.onclick=e=>{e.stopPropagation();v.currentTime=i*3+.14;v.play().catch(()=>{})};
    strip.append(b)
   });
   v.ontimeupdate=()=>Array.from(strip.children).forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Math.min(2,Math.floor(v.currentTime/3)))));
   v.addEventListener('error',()=>strip.remove());
   preview.append(v);preview.after(strip);
   if(!strip.isConnected&&preview.parentNode===null)queueMicrotask(()=>{if(preview.isConnected&&detail===v)preview.after(strip)});
   const auto=!motion.matches&&!navigator.connection?.saveData;
   if(!auto)v.classList.add('loaded');
   fetch(clip,{signal:v.abortLoad.signal}).then(r=>{if(!r.ok)throw Error();return r.blob()}).then(blob=>{
     if(detail!==v)return;
     v.src=URL.createObjectURL(blob);
     if(auto)v.play().catch(()=>v.classList.add('loaded'))
   }).catch(()=>{if(detail===v){strip.remove();release()}})
 };
 document.addEventListener('visibilitychange',()=>{if(document.hidden)detail?.pause()});
 const enabled=()=>!motion.matches&&!navigator.connection?.saveData&&localStorage.getItem('orbiz-reels')!=='off';
 function stop(){
   clearTimeout(timer);
   if(movie){movie.pause();movie.removeAttribute('src');movie.load();movie.parentElement?.remove();movie=null}
   target=null
 }
 function play(){
   const preview=target?.querySelector('.preview');
   if(!preview?.isConnected||!target.matches(':hover')||!enabled()||document.hidden||$('dialog').open)return stop();
   const layer=document.createElement('span');layer.className='reel';layer.setAttribute('aria-hidden','true');
   const video=document.createElement('video');movie=video;
   video.muted=true;video.loop=true;video.playsInline=true;video.disablePictureInPicture=true;
   video.src='./engine/reel-'+clips[target.dataset.assetId]+'.mp4?v=edit2';
   const label=document.createElement('span');label.textContent='Геймплей';
   layer.append(video,label);preview.append(layer);
   const abort=()=>{if(movie===video)stop()};
   video.onplaying=()=>layer.classList.add('playing');
   video.onerror=abort;video.play().catch(abort)
 }
 document.addEventListener('pointerover',e=>{
   const card=e.target.closest(anchor);
   if(!card||card===target||!clips[card.dataset.assetId]||e.pointerType==='touch'||!enabled())return;
   stop();target=card;timer=setTimeout(play,2300)
 });
 document.addEventListener('pointerout',e=>{if(target&&!target.contains(e.relatedTarget))stop()});
 for(const type of ['pointerdown','visibilitychange'])document.addEventListener(type,stop,true);
 let lastScroll=window.scrollY;
 window.addEventListener('scroll',()=>{
   if(Math.abs(window.scrollY-lastScroll)<24)return;
   lastScroll=window.scrollY;stop()
 },{passive:true});
 window.addEventListener('blur',stop);
 document.addEventListener('keydown',e=>{if(e.key==='Escape')stop()});
 motion.addEventListener('change',stop);
 new MutationObserver(()=>{if(target&&!target.isConnected)stop()}).observe(document.querySelector('main'),{childList:true,subtree:true});
})();
function reelPreference(){
 const label=document.createElement('label'),input=document.createElement('input');
 input.type='checkbox';input.checked=localStorage.getItem('orbiz-reels')!=='off';
 input.onchange=()=>localStorage.setItem('orbiz-reels',input.checked?'on':'off');
 label.className='reel-setting';label.append(input,'Показывать геймплей при наведении');return label
}
