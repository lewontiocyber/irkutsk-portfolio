import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import * as T from 'three'
import {routing} from './routing.mjs'
import {hydraulics} from './hydraulics.mjs'
const [items]=JSON.parse(readFileSync(new URL('./store.json',import.meta.url)))
items.bottling_line.cap=120
const near=(x,y)=>assert(Math.abs(x-y)<1e-6,x+' != '+y)
const unit=(kind,sku,x,z=0)=>({kind,sku,x,y:0,z,r:0,litres:0,value:0})
const tank=(x,z=.25)=>unit('tank','tank_drum',x,z)
const pipe=(x,z=0,r=1)=>({x,y:0,z,r,id:'pipe'})
function rig(units,conduits){
 globalThis.window=new EventTarget()
 const pump=unit('motor','auto_pump',.25)
 const s={level:[0,100],volume:{manual:0,electric:0,clean:0},conduits,halfGrid:true,sold:0,money:0,elapsed:0}
 const g={s,units:[pump,unit('gen','wind_turbine_big',.25,-.75),...units],range:{reach:3},height:-.1,waterDistance:()=>1,sell(){},price:1,factor:2}
 g.units.forEach((u,i)=>u.id=i+1)
 const f={net:g,w:{canvas:new EventTarget()},root:new T.Group(),events:new AbortController(),tankRate:20,shore:u=>({x:u.x,z:1})}
 const network=new Map(),flow=new Set()
 const line=f.line=routing(f,items,{},null,network,flow)
 hydraulics(f,items,network,flow)
 line.rebuild()
 return {s,g,line,pump,tick:dt=>g.tick(dt)}
}
for(const reverse of [false,true]){
 const a=tank(2.25,1.25),b=tank(2.25,-1.25)
 a.litres=799.99
 const cells=[pipe(1),pipe(1.5),pipe(2),pipe(2,.5,2),pipe(2,-.5,0)]
 const {s,tick,line}=rig([a,b],reverse?[...cells].reverse():cells)
 tick(.1)
 near(a.litres,800);near(b.litres,.29);near(s.level[1],99.7)
 near(line.rates.get(cells[0]),3)
 cells[1].closed=true;line.rebuild();tick(.1)
 near(s.level[1],99.7);near(s.spilled||0,0)
 cells[1].closed=false;line.rebuild();tick(.1)
 near(b.litres,.59);near(s.level[1],99.4)
}
console.log('PASS branch limits, rates, shut/reopen and reverse placement order')
for(const fps of [30,60,144])for(const reverse of [false,true]){
 const a=tank(3.25)
 const filter=unit('filter','filter_primitive',1.75,.25)
 const {s,tick,line}=rig([filter,a],reverse?[pipe(2.5,0,3),pipe(1)]:[pipe(1),pipe(2.5)])
 for(let i=0;i<fps;i++)tick(1/fps)
 near(a.litres,2);near(s.level[1],98);near(s.volume.clean,2);assert(a.clean)
 near(line.rates.get(s.conduits[reverse?0:1]),2)
}
console.log('PASS filtered water balance at 30, 60 and 144 steps per second')
{
 const a=unit('tank','bottling_line',3.75,.25)
 const {s,tick}=rig([unit('filter','filter_primitive',1.75,.25),a],[pipe(1),pipe(2.5)])
 tick(.25);near(a.litres,.5);assert(a.clean);near(s.level[1],99.5)
}
{
 const a=unit('tank','bottling_line',2.25,.25)
 const {s,tick}=rig([a],[pipe(1)])
 tick(.25);near(a.litres,0);near(s.level[1],100)
}
{
 const {s,tick,line}=rig([],[pipe(1),pipe(1.5)])
 tick(.25);near(s.spilled,.75);near(s.level[1],99.25)
 near(line.rates.get(s.conduits[1]),3)
}
console.log('PASS clean input at bottler, raw water rejected, open outlet accounted for')

for(const mineral of ['cart_cloth','cart_lab_perm']){
 const a=tank(3.25),filter=unit('filter','filter_primitive',1.75,.25)
 filter.mineral=mineral;filter.life=.25
 const {tick}=rig([filter,a],[pipe(1),pipe(2.5)])
 tick(.125);tick(.25)
 assert.equal(filter.mineral,mineral==='cart_cloth'?undefined:mineral)
}
console.log('PASS cartridge wear and permanent cartridge')

import {expand} from './expansion.mjs'
import {box,adjacent,cell} from './grid.mjs'
import {equipment} from './equipment.mjs'
expand(items)
let lastHeight=0
for(const sku of ['wind_turbine','wind_turbine_big','wind_farm0','wind_farm1','wind_farm2']){
 const model=equipment(sku)
 const height=new T.Box3().setFromObject(model).max.y
 assert(height>lastHeight);lastHeight=height
 const u=unit('gen',sku,0)
 assert(adjacent(u,pipe(box(u).x+.25),box(u),cell))
 assert(adjacent(u,pipe(.75),box(u),cell))
}
console.log('PASS rising turbine height and legacy power contacts')
{
 const big=unit('tank','silo3',4.75,.25)
 const {line}=rig([big],[pipe(1)])
 const tube=line.layer.children.find(m=>m.isInstancedMesh&&m.material.color.getHex()===0x285b78)
 const mat=new T.Matrix4(),scale=new T.Vector3()
 tube.getMatrixAt(0,mat);scale.setFromMatrixScale(mat)
 near(scale.x,3.5);near(scale.z,3.5)
 console.log('PASS industrial outlet diameter')
}
