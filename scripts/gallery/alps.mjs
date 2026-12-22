import * as T from 'three'
import {V,C,cluster,random,batch,pine,island,lamp,TAU} from './shapes.mjs'

export function alps(root){
 const rand=random(72),snow=0xe0f3ff,amber=0xff9941,steel=0x20385a
 // Strong offset pyramidal ridges, several spurs and an eroded glacial valley.
 const peaks=[[.16,-.71,4.52,1.31,1.92],[-2.35,-.84,2.7,1.2,1.67],[2.5,-1.23,2.47,1.14,1.49],
  [1.71,-.04,1.71,1.61,1.44],[-1.28,-1.56,2.43,1.04,2.1],[-3.72,.1,1.13,1.1,1.1]]
 function height(x,z){
  const u=x+.19*Math.sin(2.42*z+1.6*x),v=z+.16*Math.cos(3.2*x-1.4*z)
  let y=.05+.055*Math.sin(x*2+z)*Math.cos(.65*x+1.1*z)+.045*Math.sin(x*4-z*3)
  for(const [a,b,h,s,l] of peaks){
   const dx=(u-a)*s,dz=(v-b)*l,t=Math.atan2(dz,dx)
   const dr=Math.hypot(dx,dz)*(.987+.067*Math.cos(t*5)+.055*Math.cos(t*8))
   const h1=h-dr+.095*Math.sin(13*u+5*v)+.06*Math.sin(17*v)
   y=Math.max(y,h1)
  }
  return y
 }
 const b=island(root,{width:5.48,depth:3.26,h:height,segments:132,side:2.08,rand,
  palette:[0x384766,0x243553,0x1e2844],
  crown:(x,y,z,n)=>{
   const s=Math.abs(n.y)
   const drift=.53+.12*Math.sin(7*x+y*1.41)+.054*Math.sin(z*12)
   const cap=y>3.32+Math.sin(5*x)*.3||s>drift||y<.31
   const c=cap?(y>2.65?0xfffcfb:s>.65?0xd4e8ff:0x9fbee4):y<1?0x465983:s<.24?0x253454:0x51639a
   return C(c).multiplyScalar(.82+.21*rand())
  }})
 // Clumps on the snow line, leaving a clear cableway and hut terrace.
 for(let i=0;i<155;i++){
  const x=(rand()-.5)*10.61,z=(rand()-.5)*5.82,y=height(x,z)
  if((x/5.24)**2+(z/3.08)**2>.91||y>.83||Math.hypot(x-1.3,z-2.27)<1.17||Math.abs(x)<.7||z>2.2&&x<0)continue
  pine(b,x,y-.05,z,.23+rand()**1.5*.63,true,rand)
 }
 for(let i=0;i<94;i++){
  const x=(rand()-.5)*10.2,z=(rand()-.5)*5.52,y=height(x,z)
  if((x/5.36)**2+(z/3.1)**2>.96||y>.44||Math.hypot(x-1.3,z-2.27)<1.22)continue
  const r=.045+rand()*.19
  b.rock(steel,x,y-.01,z,r,r*.75,r*.72,rand());b.rock(snow,x,y+r*.38,z,r*.9,r*.49,r*.68,rand())
 }
 const x=1.38,z=2.14,h=height(x,z)+.1
 b.box(steel,x,h-.14,z,1.73,.34,.968)
 b.box(0x9c4337,x,h+.334,z,1.41,.664,.779)
 b.box(0x351e2b,x,h+.673,z,1.45,.077,.805)
 b.box(0x60303a,x,h+.797,z,1.4,.222,.45)
 for(const i of [-1,1]){
  b.box(0x2b2c4c,x,h+.814,z+i*.27,1.666,.126,.726,i*.56)
  b.box(snow,x,h+.88,z+i*.27,1.71,.075,.697,i*.56)
 }
 b.box(steel,x-.45,h+.99,z-.196,.124,.501,.13)
 b.box(0x704132,x,h+.531,z+.409,1.4,.043,.039)
 b.box(steel,x+.42,h+.24,z+.4,.225,.48,.045)
 for(let i=0;i<4;i++){
  const xx=x-.524+.25*i,yy=h+.31
  b.box(0x512836,xx,yy,z+.406,.177,.247,.037)
  b.box(0xffc460,xx,yy,z+.429,.138,.201,.023)
  b.box(0x6a3441,xx,yy,z+.451,.014,.206,.014)
  lamp(root,0xff9f3d,xx,yy,z+.487,.47,true)
 }
 for(const i of [-1,1])b.box(amber,x+.722,h+.33,z+.193*i,.023,.228,.177)
 for(let i=0;i<7;i++)b.box(steel,x-.784+i*.24,h+.124,z+.48,.027,.23,.03)
 b.box(steel,x,h+.238,z+.48,1.671,.033,.027)
 for(const [x,z] of [[-.25,2.16],[2.51,1.41],[2.78,1.52],[2.93,1.25]])pine(b,x,height(x,z)-.07,z,.64+rand()*.59,true,rand)
 // The summit pennant is sewn from two layers so it's readable from both sides.
 let peak=V(0,0,0)
 for(let i=-16;i<=16;i++)for(let j=-16;j<=16;j++){
  const x=i*.035,z=j*.035-.7,y=height(x,z)
  if(peak.y<y)peak.set(x,y,z)
 }
 const flag=cluster(root,peak.x,peak.y-.24,peak.z)
 b.bar(steel,V(peak.x,peak.y-.49,peak.z),V(peak.x,peak.y+.486,peak.z),.018)
 const cloth=new T.Mesh(new T.PlaneGeometry(.61,.312,10,3).translate(.305,.528,0),new T.MeshStandardMaterial({color:0xf94d34,emissive:0x510c06,side:T.DoubleSide}))
 flag.add(cloth)
 // Curved lift cables with timber supports.
 const endA=V(-4.33,1.16,.986),endB=V(-1.63,2.87,.222)
 for(const pt of [endA,endB]){
  for(const s of [-1,1])b.bar(steel,pt.clone().add(V(.19*s,-1.53,0)),pt.clone().add(V(.046*s,0,0)),.033)
  b.box(steel,pt.x,pt.y,pt.z,.264,.09,.46)
 }
 const cable=t=>endA.clone().lerp(endB,t).add(V(0,-.17*Math.sin(Math.PI*t),0))
 for(const s of [-1,1])b.rope(0x0c142b,Array.from({length:11},(_,i)=>cable(i*.1).add(V(0,0,.151*s))),.011)
 const gondola=cluster(root),tram=batch(gondola)
 tram.tube(steel,0,-.082,0,.019,.184)
 tram.box(0xe74421,0,-.359,0,.422,.39,.327)
 tram.box(0x173052,0,-.312,0,.437,.181,.341)
 tram.box(0xff9931,0,-.189,0,.451,.055,.363)
 tram.box(0xf86a17,0,-.312,.174,.022,.19,.014)
 tram.bake()
 b.bake()
 // A few hundred depth-sorted points, no transparent mountain textures.
 const flakes=new Float32Array(240*3)
 for(let j=0;j<flakes.length;j+=3){flakes[j]=rand()*11-5.5;flakes[j+1]=rand()*5;flakes[j+2]=rand()*4-1.45}
 const particle=new T.BufferGeometry();particle.setAttribute('position',new T.BufferAttribute(flakes,3))
 const snowfield=new T.Points(particle,new T.PointsMaterial({color:0xd9efff,size:.023,opacity:.66,transparent:true,depthWrite:false}))
 root.add(snowfield)
 return {center:1.55,span:7.46,pitch:.286,yaw:.25,tick(t){
  gondola.position.copy(cable(.49-.36*Math.cos(t*.42)));gondola.position.z+=.15
  gondola.rotation.z=.038*Math.sin(t*1.85)
  const p=cloth.geometry.attributes.position
  for(let i=0;i<p.count;i++)p.setZ(i,p.getX(i)*.146*Math.sin(t*4.4-8*p.getX(i)+p.getY(i)))
  p.needsUpdate=true
  snowfield.position.y=1-t*.27%5
  const attr=particle.attributes.position
  for(let j=0;j<attr.count;j++){
   const n=attr.getY(j)+snowfield.position.y
   if(n<-.18)attr.setY(j,attr.getY(j)+5)
   else if(n>4.82)attr.setY(j,attr.getY(j)-5)
  }
  attr.needsUpdate=true
 }}
}
