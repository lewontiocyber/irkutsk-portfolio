import {expedition,forecast} from './expedition.mjs'
import {route} from './route.mjs'
import {readFileSync} from 'node:fs'
import assert from 'node:assert/strict'
const project=JSON.parse(readFileSync(new URL('../../orbiz/engine/alpine/matterhorn.orbiz',import.meta.url)))
const go=(s,k,t,yaw=0)=>{for(let i=0;i<Math.round(t*120);i++)s.step(1/120,k,yaw)}
const w={KeyW:true}, walk={...w,ShiftLeft:true}
function foot(){
 const s=route(project)
 go(s,w,8);assert(s.atFoot)
 return s
}
const a=foot()
a.hit(0);go(a,w,.52)
const remaining=a.reach
for(let i=0;i<40;i++)a.hit(i%2)
assert.equal(a.reach,remaining)
go(a,w,.6)
const d=a.d
for(let i=0;i<50;i++){a.hit(0);go(a,w,.01)}
assert(Math.abs(a.d-d)<.01)
const b=foot()
go(b,{KeyE:true},2);assert.equal(b.free,9)
go(b,{},.1);b.hit(0);go(b,w,1);b.release();go(b,{},1.8)
assert(b.falls===1&&b.safe&&b.d<11)
go(b,{KeyE:true},1);assert.equal(b.free,10)
for(let side of [-1,1]){
 const c=foot()
 while(!c.edge&&c.time<16)go(c,{[side===1?'KeyD':'KeyA']:true},.05)
 assert(c.edge);go(c,{},.23);c.hit(+(side<0))
 go(c,{[side===1?'KeyA':'KeyD']:true},1.06)
 assert(!c.edge&&c.falls===0)
}
const s=route(project)
const saved=new Map(),storage={getItem:k=>saved.get(k),setItem:(k,v)=>saved.set(k,v)}
const log=expedition(s,project,storage)
assert.deepEqual(forecast(s.scene.weather,2),{active:false,left:70})
assert.deepEqual(forecast(s.scene.weather,78),{active:true,left:53})
assert.deepEqual(forecast(s.scene.weather,311),{active:true,left:58})
assert.equal(forecast(false,10),null)
let last=-1,steps=0
while(!s.done&&s.time<2800){
 const yaw=s.down?Math.PI:0
 if(s.down&&s.d<.38){go(s,{KeyD:true},.04,yaw);continue}
 if(!s.down&&(s.atFoot||s.surface.face)&&s.reach<.04&&!s.strike){s.hit(1-s.hand);steps++}
 if(s.down&&s.surface.face&&!s.pausedOnce){
  const pos=s.d
  go(s,{},3,yaw)
  assert.equal(pos,s.d);assert(!s.sliding)
  go(s,{KeyE:true},2,yaw)
  assert(s.safe&&s.caught)
  s.pausedOnce=true
 }
 go(s,s.down?w:walk,.05,yaw);log.step()
 if(s.falls||s.time-last>35&&Math.abs(s.d-(s.lastD||0))<.2)break
 if(s.time-last>35){last=s.time;s.lastD=s.d}
}
log.step()
assert.equal(log.times.length,4)
assert(log.record&&log.times.every((t,i)=>!i||t>log.times[i-1]))
assert.equal(expedition(route(project),project,storage).best.total,s.time)
const slow=expedition(s,project,storage)
slow.step();assert(!slow.record)
console.log('Route profile, storm window, four splits, best time OK')
console.log({d:s.d,x:s.x,down:s.down,done:s.done,falls:s.falls,time:s.time,steps,hp:s.hp,msg:s.message})
assert(s.done&&!s.falls)


const gear=route(project)
go(gear,{KeyS:true},2.4)
go(gear,{},.6)
for(let i=0;i<10;i++){
 go(gear,{KeyE:true},3.8)
 assert.equal(gear.free,9-i)
 go(gear,walk,1.31)
 go(gear,{},.45)
}
go(gear,{KeyE:true},2)
assert.equal(gear.anchors.length,10)
assert.equal(gear.free,0)
go(gear,{ShiftLeft:true,KeyS:true},1.31)
go(gear,{},.5)
assert(gear.near)
go(gear,{KeyE:true},.28)
go(gear,{},.1)
assert.equal(gear.free,0)
go(gear,{KeyE:true},3.3)
assert.equal(gear.free,1)
assert.equal(gear.anchors.length,9)
const miss=foot()
while(!miss.edge&&miss.time<14)go(miss,{KeyD:true},.05)
go(miss,{},.24);miss.hit(1);miss.hit(0)
go(miss,{},1.8);assert.equal(miss.falls,1)
console.log('Clip limit, cancellation, recovery and missed catch OK')
for(const delay of [1.1,2.25]){
 const wall=foot()
 wall.hit(0);go(wall,w,delay)
 const at=wall.d
 assert(wall.surface.face&&wall.plant>0)
 go(wall,{KeyE:true,KeyW:true},3.5)
 assert.equal(wall.free,9)
 assert(wall.safe&&wall.caught&&wall.d===at&&!wall.falls)
 go(wall,{},.1)
 wall.hit(1);go(wall,w,.7)
 assert(wall.d>at+.4)
 wall.release();go(wall,{},1.8)
 assert(wall.caught&&wall.falls===1&&wall.d===at)
}
const cancelled=foot()
cancelled.hit(0);go(cancelled,w,1.1)
const gripTime=cancelled.plant,energy=cancelled.hp
go(cancelled,{KeyE:true},1.6);go(cancelled,{},.1)
assert(cancelled.free===10&&!cancelled.safe&&!cancelled.drill&&cancelled.plant<gripTime&&cancelled.hp<energy)
console.log('First wall: late clip, holding W+E, next grip, protected slip, cancellation OK')
