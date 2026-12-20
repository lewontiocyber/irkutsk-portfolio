const network={ready:false,started:false,session:null,host:false,peers:[],pending:[],acks:{},seq:0,cursor:0,log:[],after:0}
const changes=new Map(),requests=new Map()
const $el=id=>document.getElementById(id)
const worldStorage={
 getItem:k=>data[k]??null,
 setItem(k,v){if(data[k]===v)return;data[k]=v;bridge('save',{key:k,value:v})},
 removeItem(k){delete data[k];bridge('save',{key:k,value:null})}
}
function bridge(kind,fields={}){port.postMessage({kind,...fields})}
port.onmessage=({data:{id,result,error,warning,transient}})=>{
 if(warning)return showMsg(warning)
 const reply=requests.get(id);if(!reply)return
 requests.delete(id);error?reply.reject(Object.assign(Error(error),{transient})):reply.resolve(result)
}
function social(action,args={}){
 const id=++network.seq
 return new Promise((resolve,reject)=>{requests.set(id,{resolve,reject});bridge('rpc',{action,args,id})})
}
function escapeLabel(v){const node=document.createElement('span');node.textContent=v;return node.innerHTML}
function seededWorld(seed,fn){
 const random=Math.random
 let state=seed>>>0
 Math.random=()=>((state=(Math.imul(state,1664525)+1013904223)>>>0)/4294967296)
 try{fn()}finally{Math.random=random}
}
function recordCell(x,y){
 const row=[x,y,world[x][y]]
 changes.set(x*WORLD_H+y,row)
 if(!network.session)return
 if(network.host)network.log.push(row)
 else network.pending.push([++network.seq,row])
}
function applyCell(row){
 if(Array.isArray(row)&&row[0]==='box'){
  const [,x,y,items]=row
  if(!Number.isInteger(x)||!Number.isInteger(y)||!Array.isArray(items)||items.length>64||items.some(s=>!s||!Object.hasOwn(ITEMS,s.id)||!Number.isInteger(s.count)||s.count<1||s.count>9999))return false
  let c=chests.find(c=>c.x===x&&c.y===y)
  if(!c){c={x,y};chests.push(c)}
  if(c===openChestRef)return false
  c.items=structuredClone(items);return true
 }
 if(!Array.isArray(row)||row.length!==3||!row.every(Number.isInteger))return false
 const [x,y,b]=row
 if(x<0||x>=WORLD_W||y<0||y>=WORLD_H||b<0||b>255||b!==0&&!Object.hasOwn(BLOCKS,b))return false
 world[x][y]=b;changes.set(x*WORLD_H+y,row);mmBaseDirty=true
 wlz[x*WORLD_H+y]=b===19?8:0
 return true
}
function drawCrew(){
 for(const p of network.peers){
  const prev=network.smooth??=new Map()
  const t=performance.now(),last=prev.get(p.id)||{x:p.x,y:p.y,t}
  const blend=1-Math.exp(-Math.max(0,t-last.t)/65)
  last.x+=(p.x-last.x)*blend;last.y+=(p.y-last.y)*blend;last.t=t;prev.set(p.id,last)
  const px=Math.round(last.x-camX),py=Math.round(last.y-camY)
  if(Math.abs(px)>VW+60||Math.abs(py)>VH+60)continue
  const keys=['x','y','vx','vy','facing','gait','onGround','dead','hurtCooldown','name','inWater','climbing','customize','equipment']
  const old=Object.fromEntries(keys.map(k=>[k,player[k]]))
  try{
   Object.assign(player,{x:p.x,y:p.y,vx:p.vx,vy:p.vy,facing:p.facing,gait:Math.abs(p.vx)>.25?performance.now()*.012:0,onGround:p.floor,dead:false,hurtCooldown:0,name:p.nick,inWater:false,climbing:false,customize:{...old.customize,skin:p.skin},equipment:{}})
   drawPlayer(px,py)
  }finally{Object.assign(player,old)}
  ctx.save();ctx.font='bold 14px system-ui';ctx.textAlign='center'
  const w=ctx.measureText(p.nick).width+18
  ctx.fillStyle='#102234eb';ctx.fillRect(px+12-w/2,py-29,w,22)
  ctx.fillStyle='#afffd9';ctx.fillText(p.nick,px+12,py-13);ctx.restore()
 }
}
function message(text){
 const log=$el('exLog'),line=document.createElement('div')
 line.textContent=text;log.append(line)
 while(log.children.length>5)log.firstElementChild.remove()
 setTimeout(()=>line.remove(),9000)
}
async function syncCrew(){
 const n=network
 const packet={serial:(n.serial=(n.serial||0)+1),game:'exile1',box:openChestRef?openChestRef.x*WORLD_H+openChestRef.y:null,x:player.x,y:player.y,vx:player.vx,vy:player.vy,facing:player.facing,floor:player.onGround,skin:player.customize.skin,cursor:n.cursor,edits:n.pending.slice(0,40)}
 if(n.host){
  const begin=Math.min(n.log.length,...n.peers.map(p=>p.cursor))
  const mobs=enemies.filter(e=>!e.dead).slice(0,80).map(e=>[e.netId??=++n.seq,e.type,e.x,e.y,e.hp,e.facing])
  packet.map={mobs,begin,rows:n.log.slice(begin,begin+50),ack:n.acks,clock:gameTime}
 }
 const result=await social('sync',{...n.session,packet,after:n.after})
 n.fast=result.fast;n.ping=result.ping
 const peers=result.players.filter(p=>p.game==='exile1'&&[p.x,p.y,p.vx,p.vy].every(Number.isFinite)&&Number.isSafeInteger(p.cursor)&&p.cursor>=0)
 n.peers=peers.map(p=>({...p,skin:Number.isInteger(p.skin)&&p.skin>=0?p.skin:0,facing:p.facing===-1?-1:1}))
 if(n.host){
  for(const p of peers)for(const job of Array.isArray(p.edits)?p.edits.slice(0,40):[]){
   if(!Array.isArray(job))continue
   const [id,row]=job
   if(Number.isSafeInteger(id)&&id>(n.acks[p.id]||0)){
    if(Array.isArray(row)&&row[0]==='hit'){
     const enemy=enemies.find(e=>e.netId===row[1])
     if(enemy&&row[2]>0&&Number.isFinite(row[2])&&row[2]>0&&Math.hypot(enemy.x-p.x,enemy.y-p.y)<1200)damageEnemy(enemy,Math.min(5000,row[2]))
    }else if(applyCell(row))n.log.push(row)
    n.acks[p.id]=id
   }
  }
 }else{
  const owner=result.players.find(p=>p.host)
  if(owner&&owner.game!=='exile1')throw Error('Это комната другой игры')
  if(owner&&owner.serial<n.lastSerial)return
  if(owner)n.lastSerial=owner.serial
  const map=owner?.map
  if(!map){if(Date.now()-n.last>90000)throw Error('Ведущий вышел')}
  else{
   n.last=Date.now()
   if(Number.isFinite(map.clock))gameTime=map.clock
   const next=[]
   for(const [id,type,x,y,hp,face] of map.mobs){
    if(hp<=0||typeof type!=='string'||!/^[A-Za-z0-9_]{1,42}$/.test(type)||![x,y,hp,id].every(Number.isFinite))continue
    const e=enemies.find(m=>m.netId===id)||new Enemy(x,y,type)
    Object.assign(e,{netId:id,goalX:x,goalY:y,hp,dead:false,facing:face});next.push(e)
   }
   enemies.splice(0,enemies.length,...next)
   for(const [i,row] of map.rows.entries())if(map.begin+i===n.cursor){applyCell(row);n.cursor++}
   n.pending=n.pending.filter(([id])=>id>(map.ack[n.session.id]||0))
  }
 }
 for(const [id,nick,text] of result.chat){n.after=id;message(nick+' · '+text)}
 $el('exList').textContent=[n.session.nick+' · ты · '+n.ping+' мс',...peers.map(p=>p.nick+(p.host?' ★':''))].join('\n')
 $el('exStatus').textContent='Код '+n.session.code+'   ·   '+(peers.length+1)+' в сети   ·   '+(result.fast?'LAN':result.local?'Сервер · поиск LAN':'Лёгкий')
}
async function poll(){
 const now=performance.now()
 if(network.ready&&network.host&&document.hidden){
  let dt=Math.min(.65,(now-lastTime)/1000)
  lastTime=now
  while(dt>0){const step=Math.min(.05,dt);update(step);dt-=step}
 }
 if(network.ready){
  try{await syncCrew();network.failed=0}
  catch(e){
   if(!e.transient){$el('exStatus').textContent=e.message;network.peers=[];return}
   network.failed=(network.failed||0)+1
   $el('exStatus').textContent='Восстанавливаем связь…'
  }
 }
 const id=++network.seq
 requests.set(id,{resolve:poll})
 bridge('delay',{id,value:network.failed?Math.min(network.failed*400,4000):Math.max(20,(network.fast?50:150)-(performance.now()-now))})
}
function lobby(){
 port.addEventListener('message',e=>{
  if(e.data?.kind==='quit'){
   if(network.ready&&!network.session){syncChest();saveRun();saveSettings()}
   bridge('closed')
  }
 })
 const front=$el('exFront'),status=$el('exError'),entry=$el('exCode'),chat=$el('exChat')
 $el('exSolo').onclick=()=>{front.remove();$el('wNick').focus()}
 $el('exOnline').hidden=!options.online
 entry.value=invite||''
 $el('exAccess').checked=options.friendsOpen===true
 $el('exMode').value=options.mode==='lan'?'lan':'light'
 if(options.launch==='solo')setTimeout(()=>$el('exSolo')?.click(),0)
 else if(options.online&&(options.launch==='host'||invite))setTimeout(()=>enter(!invite),0)
 async function enter(host){
  if(network.busy)return
  network.busy=true;status.textContent='Подключение…'
  try{
   const room=host?await social('create',{mode:$el('exMode').value,friendsOpen:$el('exAccess').checked}):await social('join',await social('resolve',{code:entry.value.trim()}))
   const seed=parseInt(room.code,16)||1
   network.session=room;network.host=host;network.last=Date.now()
   nickname=room.nick;front.remove();$el('menu').style.display='none'
   poll()
   await beginGame({id:'coop'+room.room,name:'Экспедиция',hero:nickname,seed,diff:'normal'},true)
  }catch(e){network.busy=false;status.textContent=e.message}
 }
 $el('exHost').onclick=()=>enter(true);$el('exJoin').onclick=()=>enter(false)
 entry.onkeydown=e=>{if(e.key==='Enter')enter(false)}
 addEventListener('keydown',e=>{
  if(!network.session||!network.ready)return
  if(!chat.hidden){
   e.stopImmediatePropagation()
   if(e.key==='Escape'||e.key==='Enter'){
    e.preventDefault()
    const text=chat.value.trim();chat.value='';chat.hidden=true;chat.blur()
    if(text&&e.key==='Enter')social('chat',{...network.session,text}).catch(err=>message(err.message))
   }
  }else if(!settingsOpen&&!creatorOpen&&!e.target.closest?.('input,textarea')){
   if(e.key==='Enter'){e.preventDefault();e.stopImmediatePropagation();releaseControls();chat.hidden=false;chat.focus()}
   if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();$el('exList').hidden=false}
  }
 },true)
 addEventListener('keyup',e=>{if(e.key==='Tab')$el('exList').hidden=true})
 addEventListener('blur',()=>{$el('exList').hidden=true})
}

