import * as T from 'three'
import {V,C,cluster,batch,random,island,pine,TAU,lamp} from './shapes.mjs'

export function district(root){
 const rand=random(31),ink=0x152033,gray=0x344964,white=0xe6ecf2,yellow=0xff9322,led=0x50fce6
 const b=island(root,{width:5.15,depth:3.18,segments:64,side:4.7,crown:0x51637c,palette:[0x283c62,0x1d2e4a,0x101d36],rand})
 for(const x of [-4.33,-2.61,-.95,.86,2.55,4.23]){
  for(const z of [-1.84,.42,2.4]){
   if(z===2.4&&Math.abs(x)>4)continue
   b.box(0x9ca6bb,x,.043,z,1.42,.085,z>2?.76:1.55)
   let h=z<0?.94+rand()*1.75:z<1?.29+rand()*.65:.14+rand()*.25
   const color=[0x697ca0,0x4258a0,0x4d83a4,0xb05759,0x395575][Math.floor(rand()*5)]
   const windows=[0xffbb60,0xe2924b,0x638dba,0xffcf79,0x86f7ff]
   if(z===2.4||rand()<.13){
    for(let i=0;i<4;i++)pine(b,x-.47+.315*i,.075,z,.18+rand()*.47,false,rand)
    continue
   }
   b.box(color,x,.09+h/2,z,1.13,h,1.11)
   b.box(0x293950,x,h+.09,z,1.195,.078,1.18)
   b.box(0x94a9c1,x,h+.142,z,1.09,.053,1.085)
   b.box(ink,x-.234,h+.212,z,.3,.1,.32)
   if(z<0){
    b.tube(gray,x+.355,h+.36,z-.307,.024,.4)
    b.tube(0xff754f,x+.355,h+.556,z-.307,.039,.037)
   }
   for(let j=0;j<h-.18;j+=.309)for(let k=-2;k<=2;k++){
    const c=rand()>.42?ink:windows[Math.floor(rand()*windows.length)]
    b.box(c,x+k*.2,.265+j,z+.56,.12,.145,.02)
    b.box(c,x+.569,.265+j,z+k*.192,.023,.14,.12)
   }
  }
 }
 for(const z of [-.694,1.646])for(let i=-12;i<=12;i++)b.box(white,i*.389,.012,z,.145,.014,.026)
 for(let j=0;j<15;j++){
  const x=rand()*8-4,z=(j%2?-.83:1.49)
  b.box([yellow,0xde4236,white,led][j%4],x,.072,z,.32,.11,.152);b.box(ink,x+.01,.149,z,.175,.064,.148)
 }
 for(const x of [-2.7,2.7]){
  const y=1.5+Math.sign(x)*.25
  b.shape(new T.TorusGeometry(.716,.059,8,36),0x29304d,x,y,1.15)
  b.shape(new T.TorusGeometry(.716,.038,7,36),x>0?yellow:led,x,y,1.205)
  for(const a of [-1,1])b.box(white,x+.703*a,y,1.17,.19,.133,.16)
 }
 b.bake()
 const craft=cluster(root),q=batch(craft)
 const hubs=[]
 // An oversized racing quad cuts across the miniature roofscape.
 for(const side of [-1,1])for(const end of [-1,1]){
  const x=1.59*side,z=1.025*end
  q.bar(ink,V(0,-.116,0),V(x,-.116,z),.156,8)
  q.bar(yellow,V(x*.57,-.085,z*.57),V(x*.88,-.085,z*.88),.17,8)
  q.tube(ink,x,-.016,z,.252,.36)
  q.tube(yellow,x,.135,z,.264,.14)
  q.tube(0x263e57,x,.242,z,.18,.097)
  q.tube(0xd0cee2,x,.354,z,.089,.126,.055)
  const hub=cluster(craft,x,.305,z),rotor=batch(hub)
  for(let i=0;i<3;i++){
   const a=TAU*i/3
   rotor.box(0x233145,Math.sin(a)*.487,0,Math.cos(a)*.487,.157,.056,.78,.08,a)
   rotor.box(led,Math.sin(a)*.84,0,Math.cos(a)*.84,.168,.061,.084,.08,a)
  }
  rotor.bake();hubs.push(hub)
  const disc=new T.Mesh(new T.RingGeometry(.6,.9,34),new T.MeshBasicMaterial({color:0xc2ecff,side:T.DoubleSide,transparent:true,opacity:.115,depthWrite:false}))
  disc.rotation.x=-Math.PI*.5;disc.position.set(x,.299,z);craft.add(disc)
 }
 q.box(ink,0,-.082,0,1.089,.53,1.83);q.box(yellow,0,.138,0,1.2,.229,1.922)
 q.box(0x304163,0,.356,-.068,.915,.216,1.352)
 q.box(yellow,0,.493,-.068,.941,.064,1.382)
 for(const z of [-.418,.349])q.box(ink,0,.346,z,.962,.389,.15)
 for(const x of [-.47,.47]){
  q.bar(ink,V(x,.21,-.57),V(x*1.35,.93,-1.03),.029)
  q.bar(yellow,V(x*1.32,.81,-.96),V(x*1.39,1,-1.081),.049)
  q.box(led,x,-.015,.952,.183,.098,.058)
  q.box(ink,x,-.422,-.086,.096,.134,1.232)
 }
 q.box(ink,0,.015,.942,.728,.624,.307)
 for(const [z,r,c] of [[1.101,.287,0x7787a2],[1.158,.236,ink],[1.21,.189,0x168a9d],[1.252,.119,0x08203a]])q.tube(c,0,.038,z,r,.07,r,22,Math.PI*.5)
 q.tube(white,-.044,.098,1.291,.033,.015,.033,10,Math.PI*.5)
 q.bake().castShadow=false
 lamp(craft,0x38fffc,-.47,-.025,1.03,.583)
 lamp(craft,0x38fffc,.47,-.025,1.03,.583)
 return {center:1.53,span:7.45,pitch:.377,yaw:.375,rim:0xff9aab,sun:0xffdfb8,tick(t){
  craft.rotation.set(.16+.05*Math.sin(t*.7),-.098+.16*Math.cos(.92*t),-.21+.075*Math.cos(t*1.31))
  craft.position.set(.66*Math.sin(.63*t),3.29+.17*Math.sin(1.38*t),.78+.22*Math.cos(t*.77))
  hubs.forEach((v,i)=>{v.rotation.y=(i%2?1:-1)*t*11.4})
 }}
}
