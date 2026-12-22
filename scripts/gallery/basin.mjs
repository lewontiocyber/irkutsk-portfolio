import * as T from 'three'
import {V,C,cluster,batch,random,island,pine,TAU,lamp} from './shapes.mjs'

export function basin(root){
 const rand=random(104),navy=0x143352,steel=0x7d9ca9,white=0xe6eee4,yellow=0xffaa24,slate=0x345774,red=0xe64225
 const b=island(root,{width:5.2,depth:3.26,side:3.2,segments:78,crown:0x168ead,palette:[0x0e627d,0x184463,0x1e2844],rand})
 // Reservoir cutaway with a curved green bank, buttresses and three spillways.
 for(let i=0;i<57;i++){
  const a=i/56*Math.PI,x=4.47*Math.cos(a),z=-2.56*Math.sin(a),s=.45+rand()*.36
  b.rock(0x447185,x,.028,z,s,.65,s*.89,a)
  b.rock(0x4f9764,x,.387,z,s*.873,.415,s*.84,a)
  if(i%2===0)pine(b,x,.592,z,.58+rand()*1.073,false)
 }
 for(let i=-4;i<=4;i++){
  const h=1.96-.015*i*i
  b.box(steel,i*.727,h/2,-1,.726,h,.509)
  b.box(slate,i*.727-.325,h/2,-.714,.123,h+.01,.184)
  b.box(0x95afb9,i*.727-.325,.81,-.576,.121,1.79,.215,.217)
  if(i>=-2&&i<=0){
   b.box(0x15344a,i*.727,.883,-.741,.502,.935,.123)
   b.box(0x48d7ef,i*.727,.609,-.361,.479,1.371,.144,.575)
   b.box(white,i*.727,1.19,-.726,.476,.089,.092)
   for(let j=0;j<20;j++)b.rock(0xc8f8ff,i*.727+rand()*.46-.23,.077,rand()*.459-.154,.112,.117*rand(),.183,rand())
  }else{
   b.box(slate,i*.727,1.26,-.723,.433,.34,.068)
   for(let j=0;j<4;j++)b.box(steel,i*.727,1.14+j*.077,-.679,.443,.026,.043)
  }
 }
 b.box(0xa6c8cb,0,1.941,-1,6.65,.177,.704)
 for(let i=-14;i<=14;i++)b.tube(yellow,i*.231,2.127,-.677,.016,.196)
 b.box(yellow,0,2.22,-.677,6.577,.028,.023)
 for(const x of [-3.11,3.11]){
  b.box(0x60879b,x,1.253,-.919,.651,2.42,.817)
  b.box(navy,x,2.53,-.919,.737,.364,.857)
  b.box(white,x,2.782,-.919,.794,.137,.909)
  for(const s of [-1,0,1])b.box(0xd0f7ff,x+s*.205,2.535,-.48,.142,.206,.025)
 }
 // Beacon on the near rocky spur.
 for(let i=0;i<14;i++){
  const a=i/14*TAU
  b.rock(0x485c71,2.283+Math.cos(a)*1.02,.089,1.357+Math.sin(a)*.954,.511,.428,.442,a)
 }
 const x=2.283,z=1.357
 b.tube(navy,x,.31,z,1.196,.244,1.12,18)
 for(let i=0;i<5;i++){
  const r=.668-i*.048;b.tube(i%2?red:white,x,.747+i*.61,z,r,.61,r-.048,20)
 }
 b.box(navy,x,.772,z+.635,.309,.67,.087)
 for(let j=0;j<3;j++)b.box(navy,x-.023,1.443+j*.686,z+.585-j*.052,.113,.232,.054)
 b.tube(navy,x,3.537,z,.694,.129,.69,24)
 b.tube(0xffc94a,x,3.884,z,.327,.61,.318,16)
 for(let i=0;i<12;i++){
  const a=TAU*i/12
  b.tube(navy,x+.605*Math.sin(a),3.709,z+.605*Math.cos(a),.018,.253)
  if(i%2)b.tube(navy,x+.333*Math.sin(a),3.89,z+.333*Math.cos(a),.029,.578)
 }
 b.shape(new T.TorusGeometry(.608,.021,7,24),navy,x,3.839,z,Math.PI/2)
 b.tube(red,x,4.271,z,.553,.286,.135,16)
 b.tube(navy,x,4.522,z,.045,.268)
 const glow=lamp(root,0xffcb5a,x,3.846,z+.36,1.794)
 // Pump island, suction pipe, pier and service wheel.
 b.box(navy,-2.52,.23,1.648,2.472,.44,1.243)
 b.box(steel,-2.52,.476,1.648,2.532,.067,1.3)
 for(let i=-5;i<=5;i++)b.box(yellow,-2.5+i*.218,.391,2.272,.1,.132,.021,0,0,-.34)
 for(const xx of [-3.177,-2.437]){
  b.tube(0x0f9776,xx,1.273,1.486,.336,1.571)
  for(let i=0;i<5;i++)b.tube(i%4===0?navy:white,xx,.576+i*.358,1.486,.356,.049)
 }
 b.tube(yellow,-1.92,.887,1.694,.159,1.904,.159,12,0,0,Math.PI/2)
 b.tube(slate,-.954,.462,1.694,.16,.932)
 b.rock(yellow,-.948,.887,1.694,.211,.215,.218,0)
 b.tube(navy,-1.82,.972,1.749,.418,.659,.418,20,Math.PI/2)
 const wheel=cluster(root,-1.82,.972,2.106),w=batch(wheel)
 w.shape(new T.TorusGeometry(.35,.051,7,22),yellow,0,0,0)
 for(let i=0;i<4;i++)w.box(yellow,0,0,0,.662,.043,.039,0,0,i*Math.PI/4)
 w.tube(steel,0,0,0,.122,.14,.123,14,Math.PI/2);w.bake()
 b.bake()
 const waves=cluster(root),froth=batch(waves)
 for(let i=0;i<107;i++){
  const x=rand()*8-4,z=rand()*3.04-.29
  froth.box(i%3?0x55cdd5:0xb8fbf5,x,.058,z,.09+rand()*.27,.018,.02+rand()*.044)
 }
 froth.bake().castShadow=false
 const windmills=[]
 for(const x of [-1.99,.64]){
  const y=x>0?3.89:3.28,z=-1.87
  b.tube(white,x,(y+.45)/2,z,.113,y-.45,.055,12);b.box(slate,x,y,z,.221,.191,.439)
  const rotor=cluster(root,x,y,z+.25),q=batch(rotor)
  for(let i=0;i<3;i++){
   const a=TAU*i/3
   q.box(white,-Math.sin(a)*.505,Math.cos(a)*.505,0,.103,1.031,.066,0,0,a)
   q.box(red,-Math.sin(a)*.961,Math.cos(a)*.961,0,.11,.094,.069,0,0,a)
  }
  q.tube(navy,0,0,.063,.133,.137,.115,16,Math.PI/2);q.bake();windmills.push(rotor)
 }
 b.bake()
 return {center:1.617,span:7.6,pitch:.328,yaw:-.31,rim:0x88fcff,sun:0xffe6c1,tick(t){
  windmills.forEach((v,i)=>v.rotation.z=.84*i+t*(1+i*.36))
  wheel.rotation.z=-t*1.1;waves.position.x=.137*Math.cos(t*1.3);waves.position.z=.103*Math.cos(t*1.73)
  glow.material.opacity=.58+.4*Math.cos(t*2.83)
 }}
}
