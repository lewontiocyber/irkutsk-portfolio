import assert from 'node:assert/strict'
import {freight,plan} from './freight.mjs'
import {atInlet} from './grid.mjs'

const belt=(z,x=-5.5)=>({sku:'conveyor',kind:'sale',x,z,y:0,r:Math.PI/2})
const load=(value=110)=>({litres:120,value,time:0})
function rig(units){
 const s={money:0,sold:0}
 const g={units,s,tick(){},status(){}}
 let held,target
 const inv={slot:()=>held,hammer:()=>false,consume(){held=null},put(){return false}}
 const f={net:g,line:{selected:()=>false},refresh(){},closest:()=>target,msg(){},save(){},plantPower:new Set(),sim:{fraction:()=>1}}
 freight(f,{},inv)
 const run=(n=240)=>{for(let i=0;i<n;i++)g.tick(1/60)}
 return {g,f,s,run,send(u){target=u;held={id:'ice_block',litres:320,value:190};f.use(3);return held}}
}
assert(atInlet(belt(46.25)))
assert(!atInlet(belt(45.75)))
assert(!atInlet(belt(46.25,-7)))
for(const reversed of [true,false]){
 const [end,mid,first]=[46.25,45.25,44.25].map(z=>belt(z))
 const line={sku:'bottling_line',x:-5.25,y:0,z:43.25,tray:{count:12,value:220,progress:0}}
 const ice={sku:'ice_station',x:-4.25,y:0,z:45.5,clean:true,value:100,litres:320}
 const units=[end,mid,first,line,ice]
 const {run,f,s}=rig(reversed?units.reverse():units)
 f.plantPower.add(ice)
 run(720)
 assert.equal(s.sold,440);assert.equal(s.money,470)
 assert.equal(line.tray.count,0);assert.equal(ice.litres,0)
 run();assert.equal(s.sold,440)
}
{
 const a=belt(46.25),b=belt(45.25),c=belt(44.25)
 const {f,g,run,s,send}=rig([a,c])
 assert(send(c));assert(!c.cargo)
 g.units.push(b);f.refresh()
 assert.equal(send(c),null);run(12)
 const t=c.cargo.time;assert(t>0)
 g.units.pop();f.refresh();run()
 assert.equal(c.cargo.time,t);assert.equal(s.sold,0)
 g.units.push(b);f.refresh();run()
 assert.equal(s.sold,320);assert.equal(s.money,190)
}
{
 const end=belt(46.25),join=belt(45.25),a=belt(44.25),b=belt(45.25,-6)
 b.cargo=load(210);a.cargo=load()
 const list=[a,b,join,end]
 assert.equal(plan(list).get(b),join)
 const {f,run,s}=rig(list)
 f.guest=true;run();assert.equal(s.money,0);assert.equal(a.cargo.time,0)
 f.guest=false;run(12)
 assert.equal([a,b].filter(u=>u.cargo.time>0).length,1)
 run();assert.equal(s.money,320);assert.equal(s.sold,240)
}
console.log('PASS intake, automatic shipments, manual load, reconnect, merge queue and single host payout')
