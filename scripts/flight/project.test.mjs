import {readFile} from 'node:fs/promises'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
import {configure,ready,options,bindings,packs,flightSpeed,fleet,rankOf,mods,prefabs} from './program.mjs'
import {wallet} from './progress.mjs'
import {flight} from './motion.mjs'
const read=n=>readFile(new URL('../../orbiz/engine/'+n,import.meta.url),'utf8')
const ctx={AbortController,DOMException,performance,setTimeout,clearTimeout,structuredClone,crypto}
ctx.window=ctx
const code=(await read('arcade.js')).replaceAll('\r','')
runInNewContext(code.slice(7,code.lastIndexOf('\n;(()=>{')),ctx)
const {Runtime,validated}=runInNewContext('({Runtime,validated})',ctx)
const raw=JSON.parse(await read('../examples/district.orbiz'))
const p=validated(JSON.parse(JSON.stringify(validated(raw))))
assert.deepEqual(JSON.parse(JSON.stringify(p.sprites.map(a=>a.scripts))),raw.sprites.map(a=>a.scripts))
let building=true,eligible=false,actions=[]
const vm=new Runtime(()=>{},()=>{},{worldCommand(type,params,actor,body){
 if(building)return configure(type,params,actor)
 if(type==='scored3')return body()
 if(type==='enough3')return eligible?body():null
 actions.push(type)
},error:msg=>assert.fail(msg)})
vm.reset(p);vm.active=true
await Promise.all(vm.trigger('sceneReady3'));ready();building=false
assert.equal(fleet.length,8);assert.equal(bindings.size,10);assert.equal(options.speed,14)
assert.equal(packs.size,3);assert.equal(prefabs.size,47)
const mem=new Map(),storage={getItem:k=>mem.get(k)||null,setItem:(k,v)=>mem.set(k,v)}
let c=wallet(storage,'test')
assert.equal(c.reward('Дом 1'),0);assert.equal(c.reward('Скамья'),14)
assert(c.order('fleet',0));c.spend();c.pay(14);assert.equal(wallet(storage,'test').data.coins,19)
for(const [i,n] of ['Скамья','Фонарь','Авто','Контейнер','Ангар','Дом','Башня','Танк'].entries()){
 assert.equal(rankOf(n),i+1)
 assert.equal(flightSpeed(options.speed,i,0),[14,15,17,20,23,27,31,36][i])
}
assert.equal(mods[2].step,8)
for(const [key,expected] of [['KeyE','switch3'],['KeyV','lens3'],['KeyO','restore3'],['KeyU','shop3'],['KeyK','wobble3']]){
 actions=[];await Promise.all(vm.trigger('key',key));assert.deepEqual(actions,[expected])
}
for(eligible of [false,true]){
 actions=[];await Promise.all(vm.trigger('impact3'))
 assert.deepEqual(actions,['spend3','flash3',...(eligible?['pay3','break3']:[]),'home3'])
}
const f=flight({},{x:0,y:8,z:0},[],options.speed,options)
f.key('KeyE');f.tick(.03,{[bindings.get('KeyW')]:true});assert(f.drone.z<0)
console.log('OK: .orbiz roundtrip, event stacks, vehicle, shop and rewards',p.sprites.flatMap(s=>s.scripts).length)

import {start,course,gates,heat,crosses} from './circuit.mjs'
const lap=heat(storage,'lap')
let at=start
lap.update(1,start)
assert.equal(lap.state.started,false)
assert(!crosses(gates[0],start.clone().setX(10),course[0].clone().setX(10)))
for(const [i,point] of course.entries()){
 const step=point.clone().sub(at).normalize().multiplyScalar(.1)
 for(let j=1;j<=16;j++)lap.update(.1,at.clone().lerp(point,j/16))
 lap.update(.1,point.clone().add(step));assert.equal(lap.state.progress,i+1)
 at=point
}
assert(lap.state.finished&&lap.state.record)
const retry=heat(storage,'lap')
assert(retry.best&&retry.ghost(start.clone()))
retry.update(.12,start.clone().setZ(5));retry.reset();assert.equal(retry.state.time,0)
assert.equal(retry.state.progress,0)
console.log('OK: 14 gates, off-centre miss, best lap replay, reset')

