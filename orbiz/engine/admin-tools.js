'use strict';
(()=>{
 const cfg=window.ORBIZ_CONFIG;
 if(!cfg?.supabaseUrl)return;
 const root=document.createElement('div'),ui=root.attachShadow({mode:'open'});
 root.style.cssText='position:fixed;inset:0;pointer-events:none;z-index:2147483645';
 const style=document.createElement('style');style.textContent=`
 *{box-sizing:border-box;font:500 14px "Segoe UI",sans-serif;color:#f8f6f1}
 aside{position:absolute;top:clamp(12px,8vh,76px);right:16px;width:min(320px,calc(100vw - 32px));max-height:80vh;overflow:auto;background:linear-gradient(147deg,#242732ed,#090b10f7 67%);border:1px solid #ffffff29;box-shadow:0 12px 52px #0007,inset 0 1px #ffffff18;backdrop-filter:blur(19px);border-radius:20px;padding:17px;pointer-events:auto}
 header,section{display:flex;align-items:center;gap:7px;margin-bottom:8px}header{justify-content:space-between}
 b{font-size:17px;font-weight:650}small{color:#eac18a;font-size:10px;font-weight:bold;letter-spacing:2px;display:block;margin-bottom:3px}
 button,input{border-radius:10px;background:#ffffff0b;border:1px solid #ffffff22;padding:9px;min-width:0;width:100%;margin:3px 0}
 input{appearance:textfield}button{cursor:pointer}button:hover{border-color:#e8c59088;background:#ffffff18}
 button:focus-visible,input:focus-visible{outline:2px solid #ffdc97}
 button[aria-pressed=true],.gold{color:#161209;background:#efd09d}
 header button{width:auto}p{color:#c4c6cf;font-size:12px;line-height:1.55;margin:9px 0}
 hr{border:0;border-top:1px solid #ffffff20;margin:14px 0}
 .tag{position:absolute;transform:translate(-50%,-100%);color:white;background:#09121fea;border:1px solid #ffcf82;padding:2px 6px;border-radius:6px;max-width:180px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-size:12px;font-weight:650;box-shadow:0 2px 6px #0007}
 .tag:after{content:'';position:absolute;bottom:0;background:#ffcf82}
 `;
 const panel=document.createElement('aside'),tags=document.createElement('div');
 ui.append(style,tags,panel);
 const token=()=>localStorage.getItem('orbiz.session');
 const verified=async()=>{
  const t=token(),key=cfg.supabaseAnonKey;
  if(!t)return false;
  const res=await fetch(cfg.supabaseUrl.replace(/\/$/,'')+'/rest/v1/rpc/me',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json'},body:JSON.stringify({p_token:t}),signal:AbortSignal.timeout(6000)});
  return res.ok&&(await res.json()).user?.role==='admin'&&t===token()
 };
 const authorized=()=>verified().catch(()=>false);
 let session,epoch=0;
 function stop(){
  epoch++;
  const s=session;session=null;
  if(s){cancelAnimationFrame(s.frame);clearInterval(s.auth);s.restore();s.port?.postMessage({adminVision:false})}
  root.remove();panel.replaceChildren();tags.replaceChildren()
 }
 window.addEventListener('pagehide',stop);
 window.addEventListener('storage',e=>{if(!e.key||e.key==='orbiz.session')stop()});
 function el(tag,text,parent=panel){
  const n=document.createElement(tag);n.textContent=text;parent.append(n);return n
 }
 function show(s){
  if(document.pointerLockElement)document.exitPointerLock();
  const host=s.dialog||document.fullscreenElement||document.body;
  if(root.parentNode!==host)host.append(root);
  panel.hidden=false
 }
 document.addEventListener('fullscreenchange',()=>{if(session)(session.dialog||document.fullscreenElement||document.body).append(root)});
 function controls(s){
  const {w,g,port}=s,body=w?.player?.body,flow=w?.flow,district=window.orbizDistrict?.();
  function btn(label,fn,parent){
   const b=el('button',label,parent);
   b.onclick=async()=>{
    b.disabled=true;const ok=await authorized();b.disabled=false;
    if(s!==session)return;
    if(!ok)return stop();
    fn(b)
   };return b
  }
  function toggle(key,label,fn){
   const b=btn(label,()=>{s[key]=!s[key];b.setAttribute('aria-pressed',String(s[key]));fn?.(s[key])});
   b.setAttribute('aria-pressed','false')
  }
  const header=el('header',''),title=el('div','',header);
  el('small','ORBIZ   /   F5',title);el('b','Администратор',title);
  const hide=el('button','Свернуть',header);hide.onclick=()=>{panel.hidden=true; s.dialog?.querySelector('iframe')?.focus()};
  if(!window.orbizPeak&&(!g||!g.credit)){
   toggle('vision','Видеть игроков и имена',on=>{if(g)g.adminVision=on;if(!on){tags.replaceChildren();s.restore()}port?.postMessage({adminVision:on})});
  }
  if(body){toggle('fly','Свободный полёт');el('p','WASD — движение · Пробел — вверх · Shift — вниз. Сверните панель для игры.')}
  if(port)btn('Восстановить здоровье и сытость',()=>port.postMessage({adminHeal:true}));
  if(window.orbizPeak)btn('Восстановить здоровье',()=>{const a=window.orbizPeak();if(a)a.hp=a.max});
  const bank=window.orbizArcade?.(),water=flow?.net?.s;
  if(Number.isFinite(water?.money)||g?.credit||bank){
   const balance=()=>water?water.money/10:bank?bank.data.coins:g.s.balance;
   el('hr','');el('small',g?.credit?'ПЕЧЕНЬЕ':'БАЛАНС');
   const total=el('b',''),row=el('section','');
   const amount=el('input','',row);
   Object.assign(amount,{type:'number',min:1,max:1000000,step:1,value:10000});
   amount.setAttribute('aria-label','Сумма начисления');
   btn('Начислить',()=>{
    if(!amount.value||!amount.reportValidity())return;
    const n=amount.valueAsNumber;
    if(water){water.money+=n*10;flow.save?.()}
    else if(bank)bank.credit(n);
    else{g.credit(n);g.save()}
    update()
   },row).className='gold';
   const quick=el('section','');
   for(const n of [100,1000,10000,100000])el('button',n.toLocaleString('ru'),quick).onclick=()=>amount.value=n;
   function update(){total.textContent=balance().toLocaleString('ru',{maximumFractionDigits:1})}
   s.update=update;update()
  }
  el('hr','');s.status=el('p','');
  el('button','Отключить всё и закрыть').onclick=stop;
  panel.onkeydown=e=>{if(e.key==='Escape')panel.hidden=true;e.stopPropagation()};
  panel.onpointerdown=e=>e.stopPropagation();
  const originals=new Map();
  function undo(obj,m){
    obj.material.dispose();obj.material=m.material;obj.renderOrder=m.order;originals.delete(obj)
  }
  s.restore=()=>{originals.forEach((m,obj)=>undo(obj,m));if(g)g.adminVision=false};
  function through(group,seen){
   group.traverse(o=>{
    if(!o.material||Array.isArray(o.material))return;
    seen.add(o);if(originals.has(o))return;
    originals.set(o,{material:o.material,order:o.renderOrder});
    o.material=o.material.clone();o.material.depthTest=false;o.material.depthWrite=false;
    o.material.transparent=true;o.renderOrder=o.isSprite?11002:11001;
    if(!o.isSprite&&o.material.emissive)o.material.emissive.setHex(0x684416)
   })
  }
  function markers(){
    const seen=new Set(),actors=[],peers=flow?.roster;
    function locate(root,name,lift){
      const v=root.getWorldPosition(root.position.clone());v.y+=lift;
      const camera=(w||district).camera,d=Math.round(v.distanceTo(camera.position));
      v.project(camera);
      if(Math.abs(v.z)<=1&&Number.isFinite(v.x+v.y))actors.push([name+' · '+d+' м',(1+v.x)/2,(1-v.y)/2])
    }
    if(district)for(const [i,p] of district.residents.entries()){
      through(p.root,seen);locate(p.root,p.name||'Житель '+(i+1),1.25)
    }
    if(peers)for(const peer of peers.values()){
      through(peer.o,seen);
      if(peer.nick)locate(peer.o,peer.nick,2.4)
    }
    if(w)for(const n of w.nodes.values()){
      if(n===w.player||!n.root.visible||!(n.player||n.config.role==='resident'||n.config.role==='pilot'))continue;
      through(n.root,seen);
      locate(n.root,n.a.name,Math.max(1,n.root.scale.y*.64))
    }
    originals.forEach((m,obj)=>{if(!seen.has(obj))undo(obj,m)});
    if(!w&&!port&&typeof runtime!=='undefined'){
     if(!g)for(const a of runtime.actors)if(a.visible)actors.push([a.name,(240+a.x)/480,(111-a.y)/270])
    }
    const rect=(w?.canvas||district?.canvas||document.getElementById('stage'))?.getBoundingClientRect();
    let i=0;
    for(const [name,x,y] of actors){
      if(!rect||!Number.isFinite(x+y))continue;
      const t=tags.children[i++]||el('span','',tags);
      t.className='tag';const label=(x<0?'‹ ':'')+name+(x>1?' ›':'');
      if(t.textContent!==label)t.textContent=label;
      t.style.left=rect.left+Math.min(rect.width-90,Math.max(90,x*rect.width))+'px';
      t.style.top=rect.top+Math.min(rect.height-6,Math.max(26,y*rect.height))+'px'
    }
    while(tags.children.length>i)tags.lastChild.remove()
  }
  let next=0;
  function tick(t){
   if(s!==session)return;
   if(s.dialog?!s.dialog.open:w?!w.playing||w.player?.body!==body:typeof runtime!=='undefined'&&(!runtime.active||runtime.deep!==g))return stop();
   if(s.fly&&!runtime.paused&&body?.isValid()){
    const v=body.linvel();
    body.setLinvel({x:v.x,y:w.keys.has('Space')?7:w.keys.has('ShiftLeft')?-7:.16,z:v.z},true)
   }
   if(s.vision)markers();
   if(t>next){next=t+500;s.update?.();s.status.textContent=s.vision?'Подсветка включена · F5 открывает меню':'F5 — открыть или свернуть меню'}
   s.frame=requestAnimationFrame(tick)
  }
  s.frame=requestAnimationFrame(tick)
 }
 async function toggle(){
  if(session){if(panel.hidden)show(session);else{panel.hidden=true;session.dialog?.querySelector('iframe')?.focus()};return}
  const id=++epoch;
  if(!await authorized()||epoch!==id)return;
  const dialog=document.querySelector('dialog.vehicle-preview[open]');
  if(!dialog&&typeof runtime!=='undefined'&&!runtime.active)return;
  const s=session={dialog,port:dialog?.adminPort,w:typeof worldView!=='undefined'&&worldView?.playing?worldView:null,g:typeof runtime==='undefined'?null:runtime.deep,restore(){}};
  show(s);controls(s);
  s.auth=setInterval(async()=>{if(!await authorized()&&session===s)stop()},25000)
 }
 let readyToken='';
 async function checkRole(){
  const t=token();
  readyToken=t&&await authorized()?t:'';
  document.querySelector('dialog.vehicle-preview[open]')?.adminPort?.postMessage({adminKey:!!readyToken})
 }
 window.orbizAdminMenu=toggle;
 window.orbizAdminReady=()=>!!readyToken&&readyToken===token();
 window.addEventListener('storage',checkRole);
 checkRole();
 window.addEventListener('keydown',e=>{
   if(e.key!=='F5'||e.ctrlKey||e.shiftKey||!window.orbizAdminReady())return;
   e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)toggle()
 },true)
})();