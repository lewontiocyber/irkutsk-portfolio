const network={ready:false,started:false,session:null,host:false,peers:[],pending:[],acks:{},seq:0,cursor:0,log:[],after:0}
const changes=new Map(),requests=new Map()
const $el=id=>document.getElementById(id)
const worldStorage={
 getItem:k=>data[k]??null,
 setItem(k,v){if(data[k]===v)return;data[k]=v;bridge('save',{key:k,value:v})},
 removeItem(k){delete data[k];bridge('save',{key:k,value:null})}
}
addEventListener('keydown',e=>{if(e.code==='F8'&&!e.repeat){e.preventDefault();e.stopImmediatePropagation();bridge('diagnostics')}},true)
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
// The leader serializes mutations. A guest repeats unacknowledged jobs, never a whole world.
const leases=new Map()
function enqueue(row){network.pending.push([++network.seq,row]);return network.seq}
function journal(row){if(network.session){if(network.host)network.log.push(row);else enqueue(row)}}
function nearestHero(e){
 let best=player,dist=player.dead?Infinity:Math.hypot(player.x-e.x,player.y-e.y)
 if(network.host)for(const p of network.peers){
  const d=Math.hypot(p.x-e.x,p.y-e.y)
  if(!p.dead&&d<dist){best=p;dist=d}
 }
 return best
}
function actorFrame(list){
 return list.filter(a=>!a.dead).map(a=>[a.netId??=++network.seq,a.type,Math.round(a.x*4)/4,Math.round(a.y*4)/4,a.hp,a.facing||a.dir,a.vx,a.vy,a.onGround,a.angry,a.name,a.job,a.color,a.grazing])
}
function receiveActors(list,rows,Actor){
 const old=new Map(list.map(a=>[a.netId,a])),next=[]
 for(const [id,type,x,y,hp,face,vx,vy,floor,angry,name,job,color,grazing] of rows){
  if(hp<=0||typeof type!=='string'||!/^[A-Za-z0-9_]{1,42}$/.test(type)||![x,y,hp,id].every(Number.isFinite))continue
  const a=old.get(id)||new Actor(x,y,type)
  if(hp<a.hp){a.hurtTimer=.16;addDamageNumber(a.x,a.y,Math.round(a.hp-hp),'#ffd480')}
  if(Math.hypot(a.x-x,a.y-y)>240){a.x=x;a.y=y}
  Object.assign(a,{netId:id,goalX:x,goalY:y,hp,dead:false,facing:face,dir:face,vx,vy,onGround:floor,angry,grazing})
  if(Actor===NPC)Object.assign(a,{name,job,color})
  next.push(a);old.delete(id)
 }
 for(const a of old.values())if(a.netId&&Math.abs(player.x-a.x)<VW)addParticle(a.x,a.y,a.color||'#e4ae73',7)
 list.splice(0,list.length,...next)
}
function interpolateActor(a,dt){
 if(!Number.isFinite(a.goalX))return
 const t=1-Math.exp(-dt*17)
 a.x+=(a.goalX-a.x)*t;a.y+=(a.goalY-a.y)*t
 if(a.hurtTimer>0)a.hurtTimer-=dt
}
function awardLoot(loot,xp,boss){
 for(const [id,count] of loot){
  if(!Object.hasOwn(ITEMS,id)||!Number.isInteger(count)||count<=0)continue
  if(freeSpaceFor(id)>=count)addToInventory(id,count)
  else spawnDrop(id,count,player.x,player.y)
 }
 gainXP(xp);if(boss)unlock('boss_slayer')
 updateHotbar()
}
function strikeActor(p,row){
 let [,id,dmg,kind='enemy']=row
 const list=kind==='animal'?animals:kind==='npc'?npcs:enemies
 const e=list.find(a=>a.netId===id)
 if(!e||e.dead||!(dmg>0)||!Number.isFinite(dmg)||Math.hypot(e.x-p.x,e.y-p.y)>1200)return
 // Guests report their own hits: cap a single hit and refill about 30 hits per second.
 const now=performance.now(),budgets=network.hitBudgets??=new Map(),b=budgets.get(p.id)??{left:30,at:now}
 b.left=Math.min(30,b.left+(now-b.at)*.03);b.at=now;budgets.set(p.id,b)
 if(b.left<1)return
 b.left--;dmg=Math.min(600,dmg)
 if(list===enemies)return damageEnemy(e,dmg,p)
 if(list===npcs&&!['agarthan','villager'].includes(e.type))return
 e.hp-=dmg;e.flee=2.5;e.angry=true;e.hurtTimer=.27
 if(e.hp>0)return
 e.dead=true;e.claimed=true
 const deep=e.type==='agarthan'
 journal(['loot',p.id,list===animals?e.loot:deep?[['coin',8],['magicDust',1]]:[['coin',3]],list===animals?4:deep?24:8,false])
}
// Shared dropped items have one owner until the leader confirms pickup.
function tossStack(actor,item){
 if(!Object.hasOwn(ITEMS,item?.id)||!Number.isInteger(item.count)||item.count<1||item.count>(ITEMS[item.id].stack||1))return
 const d={id:item.id,count:item.count,x:actor.x+4+actor.facing*19,y:actor.y+17,vx:actor.facing*1.6,vy:-3.7,
  age:0,seed:0,w:16,h:16,sharedId:++network.seq}
 if(Number.isFinite(item.dura))d.dura=item.dura
 itemDrops.push(d)
}
function onJob(p,id,row){
 if(!Array.isArray(row))return
 const [op,x,y]=row,key=x*WORLD_H+y
 if(op==='toss'){
  const now=performance.now(),budgets=network.tossBudgets??=new Map(),b=budgets.get(p.id)??{left:12,at:now}
  b.left=Math.min(12,b.left+(now-b.at)*.002);b.at=now;budgets.set(p.id,b)
  if(b.left<1)return
  b.left--;return tossStack(p,x)
 }
 if(op==='pickup'){
  const i=itemDrops.findIndex(d=>d.sharedId===x&&d.age>=.45&&Math.hypot(d.x-p.x,d.y-p.y)<120)
  if(i>=0&&!p.dead){
   const [d]=itemDrops.splice(i,1)
   journal(['parcel',p.id,d.id,d.count,d.dura])
  }
  return
 }
 if(op==='hit')return strikeActor(p,row)
 if(op==='claim'){
  const ok=world[x]?.[y]===21&&!leases.has(key)&&!(openChestRef?.x===x&&openChestRef.y===y)
  if(ok)leases.set(key,p.id)
  const contents=ok?chests.find(c=>c.x===x&&c.y===y)?.items||[]:null
  journal(['grant',p.id,id,x,y,structuredClone(contents)])
  return
 }
 if(op==='box'||op==='store'){
  if(leases.get(key)!==p.id)return
  if(op==='box')leases.delete(key)
 }
 if(Number.isInteger(op)&&Math.hypot(op*TILE+16-p.x,x*TILE+16-p.y)>24*TILE)return
 if(Number.isInteger(op)&&world[op]?.[x]===21&&(leases.has(op*WORLD_H+x)||openChestRef?.x===op&&openChestRef.y===x)){
  journal([op,x,21]);return
 }
 if(applyCell(row))journal(row)
}
function consumeEvent(row){
 if(row[0]==='parcel'){
  const [,who,id,count,dura]=row
  if(who===network.session.id&&Object.hasOwn(ITEMS,id)){
   if(freeSpaceFor(id)>=count){addToInventory(id,count,dura??undefined);SFX.pickup()}
   else spawnDrop(id,count,player.x,player.y,dura??undefined)
  }
 }else if(row[0]==='wound'){
  if(row[1]===network.session.id&&Number.isFinite(row[2]))damagePlayer(row[2])
 }else if(row[0]==='loot'){
  if(row[1]===network.session.id)awardLoot(row[2],row[3],row[4])
 }else if(row[0]==='grant'){
  const [,who,id,x,y,items]=row
  if(who!==network.session.id||network.claim!==id)return
  network.claim=null
  if(!items)return showMsg('Сундук уже открыт другим игроком')
  applyCell(['box',x,y,items])
  const c=chests.find(c=>c.x===x&&c.y===y)
  if(!c||invOpen||settingsOpen||player.dead||benchOpen||shopOpen)return enqueue(['box',x,y,items])
  openChestUI(c,true)
 }else applyCell(row)
}
function sendWorld(n){
 // Separate catch-up slices so a slow participant never blocks a live one.
 const chunks={}
 for(const p of n.peers){
  const i=Math.min(p.cursor,n.log.length)
  if(i<n.log.length&&!chunks[i]){
   const rows=[]
   let size=0
   for(let j=i;j<Math.min(n.log.length,i+256);j++){
    const row=n.log[j]
    size+=JSON.stringify(row).length
    if(rows.length&&size>Math.max(2600,32000/n.peers.length))break
    rows.push(row)
   }
   chunks[i]=rows
  }
 }
 return {chunks,end:n.log.length,ack:n.acks,clock:gameTime,day:dayCount,weather,
  drops:itemDrops.filter(d=>d.sharedId).map(d=>[d.sharedId,d.id,d.count,d.x,d.y,d.age,d.dura]),
  shots:projectiles.filter(p=>p.owner==='enemy').map(p=>[p.x,p.y,p.vx,p.vy,p.type]),mobs:actorFrame(enemies),wild:actorFrame(animals),people:actorFrame(npcs)}
}
function readWorld(n,owner){
 if(!owner?.map||owner.serial<=n.lastSerial){
  if(Date.now()-n.last>90000)throw Error('Ведущий вышел')
  return
 }
 n.last=Date.now();n.lastSerial=owner.serial
 const map=owner.map
 gameTime=map.clock;dayCount=map.day;weather=map.weather
 const prevDrops=new Map()
 for(let i=itemDrops.length-1;i>=0;i--){
  const d=itemDrops[i];if(d.sharedId){prevDrops.set(d.sharedId,d);itemDrops.splice(i,1)}
 }
 for(const [sharedId,id,count,x,y,age,dura] of map.drops)if(Object.hasOwn(ITEMS,id)){
  const d=prevDrops.get(sharedId)||{sharedId,id,count,w:16,h:16,vx:0,vy:0,seed:0}
  Object.assign(d,{x,y,age,dura:dura??undefined});itemDrops.push(d)
 }
 for(let i=projectiles.length-1;i>=0;i--)if(projectiles[i].replica)projectiles.splice(i,1)
 for(const [x,y,vx,vy,type] of map.shots)projectiles.push({x,y,vx,vy,type,life:35,owner:'enemy',replica:true})
 receiveActors(enemies,map.mobs,Enemy);receiveActors(animals,map.wild,Animal);receiveActors(npcs,map.people,NPC)
 for(const row of map.chunks[n.cursor]||[]){consumeEvent(row);n.cursor++}
 if(n.catching){
  n.catching=n.cursor<map.end
  $el('exSync').hidden=!n.catching
  if(n.catching)$el('exSync').textContent='Загрузка мира · '+n.cursor+' / '+map.end
 }
 n.pending=n.pending.filter(([id])=>id>(map.ack[n.session.id]||0))
}
// A returning guest restores only the bag belonging to this room and nickname.
function pocket(){
 return 'rubup_party_'+network.session.room.replaceAll('-','')+'_'+Array.from(network.session.nick,c=>c.codePointAt(0).toString(16)).join('_')
}
function rememberBag(){
 if(!network.session||network.host||network.pending.length||dragItem||benchOpen)return
 const bag=JSON.stringify({inv:serializeInv(),pack:player.pack,equip:player.equipment,hotbar:player.hotbar,xp:player.xp,level:player.level})
 if(network.saved===bag)return
 network.saved=bag
 worldStorage.setItem(pocket(),JSON.stringify({bag,at:Date.now()}))
}
function restoreBag(){
 if(!network.session||network.host)return
 for(const key of Object.keys(data))if(key.startsWith('rubup_party_')){
  try{if(JSON.parse(data[key]).at<Date.now()-86400000)worldStorage.removeItem(key)}catch{}
 }
 try{
  const saved=JSON.parse(worldStorage.getItem(pocket()))
  if(!saved)return
  const p=JSON.parse(saved.bag)
  deserializeInv(p.inv);player.pack=p.pack;player.equipment=p.equip
  player.hotbar=p.hotbar;player.level=p.level;player.xp=p.xp;player.xpToNext=Math.floor(100*Math.pow(1.5,p.level-1))
 }catch{}
}
function recordCell(x,y){
 const row=[x,y,world[x][y]]
 changes.set(x*WORLD_H+y,row)
 mmChange(x,y)
 if(!network.session)return
 if(network.host)network.log.push(row)
 else network.pending.push([++network.seq,row])
}
function applyCell(row){
 if(row[0]==='door'){
  const [,x,y,on]=row
  if(!BLOCKS[world[x]?.[y]]?.door)return false
  if(on)doorOpen.add(x+','+y);else doorOpen.delete(x+','+y)
  return true
 }
 if(Array.isArray(row)&&(row[0]==='box'||row[0]==='store')){
  const [,x,y,items]=row
  if(world[x]?.[y]!==21||!Number.isInteger(x)||!Number.isInteger(y)||!Array.isArray(items)||items.length>64||items.some(s=>!s||!Object.hasOwn(ITEMS,s.id)||!Number.isInteger(s.count)||s.count<1||s.count>9999))return false
  let c=chests.find(c=>c.x===x&&c.y===y)
  if(!c){c={x,y};chests.push(c)}
  if(c===openChestRef)return false
  c.items=structuredClone(items);return true
 }
 if(!Array.isArray(row)||row.length!==3||!row.every(Number.isInteger))return false
 const [x,y,b]=row
 if(x<0||x>=WORLD_W||y<0||y>=WORLD_H||b<0||b>255||b!==0&&!Object.hasOwn(BLOCKS,b))return false
 if(b!==21&&world[x][y]===21){
  const i=chests.findIndex(c=>c.x===x&&c.y===y)
  if(i>=0)chests.splice(i,1)
 }
 if(!BLOCKS[b]?.door)doorOpen.delete(x+','+y)
 world[x][y]=b;changes.set(x*WORLD_H+y,row);mmChange(x,y)
 wlz[x*WORLD_H+y]=b===19?8:0
 return true
}
function drawCrew(cameraX,cameraY){
 for(const p of network.peers){
  if(p.dead)continue
  const prev=network.smooth??=new Map()
  const t=performance.now(),last=prev.get(p.id)||{x:p.x,y:p.y,t}
  const blend=1-Math.exp(-Math.max(0,t-last.t)/65)
  last.x+=(p.x-last.x)*blend;last.y+=(p.y-last.y)*blend;last.t=t;prev.set(p.id,last)
  const px=last.x-cameraX,py=last.y-cameraY
  if(px<0||py<0||px>VW-24||py>VH-64){
   const angle=Math.atan2(py+32-VH/2,px+12-VW/2),dx=Math.cos(angle),dy=Math.sin(angle)
   const range=Math.min((VW/2-85)/Math.abs(dx),(VH/2-98)/Math.abs(dy))
   ctx.save();ctx.translate(VW/2+range*dx,VH/2+range*dy)
   ctx.fillStyle='#102536db';ctx.beginPath();ctx.roundRect(-62,-11,124,22,10);ctx.fill()
   ctx.textAlign='center';ctx.font='bold 12px system-ui';ctx.fillStyle='#9ff7da'
   ctx.fillText(p.nick+' · '+Math.round(Math.hypot(p.x-player.x,p.y-player.y)/TILE)+' бл.',0,4,112)
   ctx.rotate(angle);ctx.translate(66*Math.abs(dx)+14*Math.abs(dy),0);ctx.beginPath();ctx.moveTo(9,0);ctx.lineTo(0,-6);ctx.lineTo(0,6);ctx.fill();ctx.restore()
   continue
  }
  if(Math.abs(px)>VW+60||Math.abs(py)>VH+60)continue
  const keys=['inv','hotbar','attackCooldown','landAt','leanS','sprinting','mineTarget','swimPhase','x','y','vx','vy','facing','gait','onGround','dead','hurtCooldown','name','inWater','climbing','customize','equipment']
  const old=Object.fromEntries(keys.map(k=>[k,player[k]]))
  try{
   Object.assign(player,{x:last.x,y:last.y,inv:[Object.hasOwn(ITEMS,p.held)?{id:p.held,count:1}:null],hotbar:0,attackCooldown:0,landAt:0,leanS:0,mineTarget:null,sprinting:false,swimPhase:t*.008,vx:p.vx,vy:p.vy,facing:p.facing,gait:Math.abs(p.vx)>.25?performance.now()*.012:0,onGround:p.floor,dead:false,hurtCooldown:0,name:p.nick,inWater:p.swim,climbing:p.ladder,customize:Object.fromEntries(Object.entries(old.customize).map(([k,v])=>[k,Number.isInteger(p.look?.[k])&&p.look[k]>=0?p.look[k]:v])),equipment:{}})
   drawPlayer(px,py);if(player.inv[0])drawHeldItem(player.inv[0],px,py)
  }finally{Object.assign(player,old)}
  ctx.save();ctx.font='bold 14px system-ui';ctx.textAlign='center'
  const w=ctx.measureText(p.nick).width+18
  ctx.fillStyle='#102234eb';ctx.fillRect(px+12-w/2,py-29,w,22)
  ctx.fillStyle='#6adeac';ctx.fillRect(px+12-w/2,py-8,w*Math.max(0,Math.min(1,p.hp/p.maxHp)),2)
  ctx.fillStyle='#afffd9';ctx.fillText(p.nick,px+12,py-13);ctx.restore()
 }
}
function message(text){
 const log=$el('exLog'),line=document.createElement('div')
 line.textContent=text;log.append(line)
 while(log.children.length>100)log.firstElementChild.remove()
 log.style.cssText='max-height:26vh;overflow-y:auto;overscroll-behavior:contain'
 if($el('exChat').hidden||log.scrollHeight-log.scrollTop-log.clientHeight<65)log.scrollTop=log.scrollHeight
 clearTimeout(message.hide);message.hide=setTimeout(()=>{if($el('exChat').hidden)log.style.display='none'},9000)
}
async function syncCrew(){
 const n=network
 const packet={serial:(n.serial=(n.serial||0)+1),game:'exile2',dead:player.dead,hp:Math.ceil(player.hp),maxHp:player.maxHp,look:player.customize,held:player.inv[player.hotbar]?.id,swim:player.inWater,ladder:player.climbing,box:openChestRef?openChestRef.x*WORLD_H+openChestRef.y:null,x:player.x,y:player.y,vx:player.vx,vy:player.vy,facing:player.facing,floor:player.onGround,skin:player.customize.skin,cursor:n.cursor,edits:n.pending.slice(0,40)}
 if(n.host)packet.map=sendWorld(n)
 const result=await social('sync',{...n.session,packet,after:n.after})
 n.fast=result.fast;n.ping=result.ping
 const peers=result.players.filter(p=>p.game==='exile2'&&[p.x,p.y,p.vx,p.vy].every(Number.isFinite)&&Number.isSafeInteger(p.cursor)&&p.cursor>=0)
 n.peers=peers.map(p=>({...p,skin:Number.isInteger(p.skin)&&p.skin>=0?p.skin:0,facing:p.facing===-1?-1:1}))
 if(n.host){
  for(const p of peers)for(const job of Array.isArray(p.edits)?p.edits.slice(0,40):[]){
   if(!Array.isArray(job))continue
   const [id,row]=job
   if(Number.isSafeInteger(id)&&id>(n.acks[p.id]||0)){
    onJob(p,id,row)
    n.acks[p.id]=id
   }
  }
  for(const [k,id] of leases)if(!peers.some(p=>p.id===id))leases.delete(k)
 }else{
  const owner=result.players.find(p=>p.host)
  if(owner&&owner.game!=='exile2')throw Error('Обновите игру у обоих игроков')
  readWorld(n,owner)
 }
 for(const id of n.smooth?.keys()||[])if(!peers.some(p=>p.id===id))n.smooth.delete(id)
 for(const [id,nick,text] of result.chat){n.after=id;message(nick+' · '+text)}
 $el('exList').textContent=['ЭКСПЕДИЦИЯ   /   '+(peers.length+1),n.session.nick+' · ты · '+n.ping+' мс · F8 сеть',...peers.map(p=>p.nick+(p.host?' ★':'')+'   ·   '+(p.dead?'возрождается':p.hp+' HP')+'   ·   '+(p.ping==null?'…':p.ping+' мс'))].join('\n')
 $el('exStatus').textContent='Код '+n.session.code+'   ·   '+(peers.length+1)+' в сети   ·   '+(result.fast?'LAN':result.local?'Сервер · поиск LAN':'Интернет')+'   ·   '+n.ping+' мс'
}
async function poll(){
 const now=performance.now()
 if(network.ready&&network.host&&document.hidden){
  let dt=Math.min(.65,(now-lastTime)/1000)
  lastTime=now
  while(dt>0){const step=Math.min(.05,dt);update(step);dt-=step}
 }
 if(network.ready){
  try{await syncCrew();rememberBag();network.failed=0}
  catch(e){
   if(!e.transient&&!['TypeError','NetworkError','TimeoutError','AbortError'].includes(e.name)){
    $el('exStatus').textContent=e.message;network.peers=[];network.catching=true
    const box=$el('exSync');box.hidden=false;box.textContent=e.message+' '
    const retry=document.createElement('button');retry.textContent='В меню';retry.onclick=()=>bridge('restart');box.append(retry);return
   }
   network.failed=(network.failed||0)+1
   $el('exStatus').textContent='Восстанавливаем связь…'
  }
 }
 const id=++network.seq
 requests.set(id,{resolve:poll})
 bridge('delay',{id,value:network.failed?Math.min(network.failed*400,4000):Math.max(20,(network.fast?50:150)-(performance.now()-now))})
}
function lobby(){
 $el('ui').append($el('exStatus'))
 const guide=document.createElement('span');guide.id='exGuide';guide.textContent='H  ·  Управление';document.body.append(guide)
 port.addEventListener('message',e=>{
  if(e.data?.kind==='quit'){
   if(network.ready&&network.session){if(chestOpen)closeChest();rememberBag()}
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
   network.catching=!host;$el('exSync').hidden=host
   nickname=room.nick;front.remove();$el('menu').style.display='none'
   poll()
   await beginGame({id:'coop'+room.room,name:'Экспедиция',hero:nickname,seed,diff:'normal',gen:2},true)
  }catch(e){network.busy=false;status.textContent=e.message}
 }
 $el('exHost').onclick=()=>enter(true);$el('exJoin').onclick=()=>enter(false)
 window.addEventListener('wheel',e=>{if(!chat.hidden){e.preventDefault();e.stopImmediatePropagation();$el('exLog').scrollTop+=e.deltaY}},{capture:true,passive:false})
 entry.onkeydown=e=>{if(e.key==='Enter')enter(false)}
 addEventListener('keydown',e=>{
  if(!network.session||!network.ready)return
  if(!chat.hidden){
   e.stopImmediatePropagation()
   if(e.key==='Escape'||e.key==='Enter'){
    e.preventDefault()
    const text=chat.value.trim();chat.value='';chat.hidden=true;chat.blur();$el('exLog').style.display='none'
    if(text&&e.key==='Enter')social('chat',{...network.session,text}).catch(err=>message(err.message))
   }
  }else if(!settingsOpen&&!creatorOpen&&!e.target.closest?.('input,textarea')){
   if(e.code==='KeyT'&&!chestOpen&&!invOpen&&!shopOpen&&!benchOpen){e.preventDefault();e.stopImmediatePropagation();releaseControls();chat.hidden=false;chat.focus();const log=$el('exLog');log.style.display='block';log.scrollTop=log.scrollHeight}
   if(e.key==='Tab'){e.preventDefault();e.stopImmediatePropagation();$el('exList').hidden=false}
  }
 },true)
 addEventListener('keyup',e=>{if(e.key==='Tab')$el('exList').hidden=true})
 addEventListener('blur',()=>{$el('exList').hidden=true})
}

