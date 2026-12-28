import * as T from 'three'
import {group,kit} from './props.mjs'
const tau=2*Math.PI,iron=0x203042,green=0x536d61,amber=0xfca631,skin=0xe6a16c
const ease=T.MathUtils.smoothstep,rand=n=>Math.abs(Math.sin(n*14.234+4.49)*7142)%1
function helicopter(scene){
 const hull=group(scene),body=kit(hull),{box,ball,tube}=body
 ball(green,0,0,0,3.3,1.35,1.49)
 ball(0x1d394d,1.64,.18,0,1.92,1.08,1.34)
 box(iron,0,-1.03,0,4,.65,2.1)
 box(green,-4.88,.28,0,5.63,.65,.68,0,0,-.116)
 box(green,-7.42,1.37,0,.81,2.28,.26,0,0,.23)
 box(amber,-7.6,2.36,0,.85,.25,.3)
 tube(iron,-.27,1.53,0,.24,.89)
 for(const a of [-1,1]){
  box(iron,-.24,.05,1.43*a,2.42,2.03,.12)
  box(amber,-.24,-.93,1.51*a,2.62,.105,.1)
  tube(iron,.06,-1.77,1.42*a,.11,5.6,0,0,Math.PI/2)
  for(const x of [-1.4,1.28])box(iron,x,-1.35,1.22*a,.18,.96,.16,-.45*a)
  ball(amber,2.74,-.49,.62*a,.29,.21,.23)
  tube(iron,-1,1.08,.64*a,.37,2,0,0,Math.PI/2)
  for(let i=0;i<5;i++)box(0x82958c,-1.63+i*.23,1.27,.91*a,.11,.29,.14)
 }
 body.finish()
 const rotor=group(hull,-.27,1.94),tail=group(hull,-7.4,1.38,.36)
 for(const [g,r] of [[rotor,7.3],[tail,1.14]]){
  const blades=kit(g)
  for(let i=0;i<4;i++){
   const a=tau*i/4
   for(const [c,x,l] of [[iron,.46,.91],[amber,.954,.09]])blades.box(c,Math.cos(a)*r*x,0,-Math.sin(a)*r*x,l*r,.066,r*.052,0,a)
  }
  blades.finish()
 }
 tail.rotation.x=Math.PI/2
 const crew=group(hull,-.36,-.05,1.68),k=kit(crew)
 k.ball(0x315066,0,-.26,0,.54,.67,.39)
 k.box(amber,0,-.29,.34,.68,.58,.13)
 for(const side of [-1,1]){
  k.box(iron,.21*side,-.26,.42,.09,.66,.05)
  k.ball(0x36485b,.29*side,-.87,.2,.205,.41,.3)
  k.ball(iron,.29*side,-1.17,.29,.21,.145,.32)
 }
 k.ball(skin,0,.57,.07,.421,.457,.38)
 k.ball(0x344c50,0,.845,.035,.462,.33,.417)
 k.box(0x192738,0,.8,.36,.91,.095,.34)
 for(const s of [-1,1]){
  k.ball(iron,.416*s,.603,.054,.096,.2,.16)
  k.ball(0x201c24,.165*s,.604,.426,.04,.055,.026)
  k.box(0x352520,.165*s,.695,.42,.147,.032,.025,0,0,s*.23)
 }
 for(let j=0;j<=10;j++){
  const u=j/10-.5
  k.ball(0x572e23,u*.35,.39+.205*u*u+.058*u,.414-.154*u*u,.028,.022,.021)
 }
 k.box(0x37545d,-.58,-.16,.06,.26,.81,.28,0,0,-.4)
 k.ball(skin,-.76,-.55,.1,.152,.172,.143)
 k.finish()
 const hand=group(crew,.435,.01,.04),glove=kit(hand)
 glove.box(0x36536b,0,.305,0,.226,.64,.26);glove.ball(skin,0,.725,.01,.159,.184,.109)
 for(let i=-1;i<=2;i++)glove.box(skin,i*.067-.03,.9-Math.abs(i)*.017,0,.053,.19,.075,0,0,-i*.082)
 glove.finish()
 const charge=group(scene),c=kit(charge)
 c.ball(0x424e47,0,0,0,.54,1.11,.54)
 c.tube(amber,0,-.19,0,.545,.19)
 for(const r of [0,Math.PI/2])c.box(iron,0,.78,0,1.52,.62,.09,0,r)
 c.finish()
 return {hull,charge,move(t){
  hull.position.set(-14+t*2.35+Math.max(0,t-6)**2,19+.17*Math.sin(3*t),0)
  rotor.rotation.y=t*27;tail.rotation.y=t*49
  hand.rotation.z=-.42+.5*Math.sin(8*t)*ease(t,2.6,3.9)
  const d=Math.max(0,t-2.6)
  charge.position.set(-7.89+Math.min(3.43,d)*2.3,16-2.34*d*d,0)
  charge.rotation.z=-.28*Math.cos(t*2.1)
  charge.visible=d<3.43
 }}
}
export function eventScene(root,cam){
 const fx=group(root),fall=group(fx),air=group(fx)
 const rotor=helicopter(air)
 const stone=new T.Mesh(new T.IcosahedronGeometry(3.4,2),new T.MeshStandardMaterial({color:0x502418,emissive:0xcb3810,flatShading:true}))
 const geo=stone.geometry.attributes.position
 for(let i=0;i<geo.count;i++)geo.setY(i,geo.getY(i)*(1+.18*Math.sin(geo.getX(i)*8+geo.getZ(i)*3)))
 stone.geometry.computeVertexNormals();fall.add(stone)
 const glow=new T.PointLight(0xff862e,0,118);fx.add(glow)
 const ring=new T.Mesh(new T.RingGeometry(.9,1,80),new T.MeshBasicMaterial({transparent:true,side:T.DoubleSide,depthWrite:false,color:0xbbf8ff}))
 ring.rotation.x=-Math.PI/2;fx.add(ring)
 const temp=new T.Object3D()
 function swarm(geometry,color,n){
  const mesh=new T.InstancedMesh(geometry,new T.MeshStandardMaterial({color,flatShading:true,roughness:.5,emissive:color,emissiveIntensity:color===0xff7025?.9:color===0xffe399?1.2:.11}),n)
  mesh.frustumCulled=false;fx.add(mesh)
  return (fn)=>{
   let count=0
   for(let i=0;i<n;i++)if(fn(i)){temp.updateMatrix();mesh.setMatrixAt(count++,temp.matrix)}
   mesh.count=count;mesh.visible=count>0;mesh.instanceMatrix.needsUpdate=true
  }
 }
 const sparks=swarm(new T.IcosahedronGeometry(1,1),0xff7025,105)
 const white=swarm(new T.IcosahedronGeometry(1,0),0xffe399,84)
 const debris=swarm(new T.DodecahedronGeometry(1),0x55403a,146)
 const jet=swarm(new T.IcosahedronGeometry(1),0x29bada,370)
 const spray=swarm(new T.IcosahedronGeometry(1),0xe2fcff,465)
 const smoke=swarm(new T.IcosahedronGeometry(1,1),0x534b47,60)
 const blaze=new T.Mesh(new T.SphereGeometry(1,32,20),new T.MeshBasicMaterial({color:0xffae51,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
 fx.add(blaze)
 const waves=Array.from({length:4},()=>{const r=ring.clone();r.material=ring.material.clone();fx.add(r);return r})
 const embers=swarm(new T.IcosahedronGeometry(1,0),0xffe399,176)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 fx.visible=false
 return function animate(mode,t,water,view,text){
  fx.visible=!!mode
  if(!mode)return
  const city=mode==='strike',hit=city?6.03:3.85,h=t-hit
  air.visible=city;fall.visible=!city&&h<0
  rotor.move(t)
  stone.position.set(13*h,-10-17*h,-6*h);stone.rotation.set(t*1.7,t,0)
  const shake=motion.matches?0:h>=0?.74*Math.exp(-h*1.1):0
  const camera=(a,b)=>{view(a,b);cam.position.x+=shake*Math.sin(t*84);cam.position.y+=shake*Math.cos(t*71)}
  glow.position.set(0,4,0)
  if(h<0){
   if(city)glow.position.copy(rotor.hull.position).add(new T.Vector3(1,2.2,4))
   else glow.position.copy(stone.position)
  }
  glow.intensity=h<0?(city?24:1100):28000*Math.exp(-2.2*h)
  ring.visible=h>=0&&h<2.1;ring.position.y=Math.max(.4,water+.6)
  ring.scale.setScalar(1+24*Math.max(0,h));ring.material.opacity=1-ease(h,0,2.1)
  blaze.visible=h>0&&h<1.6
  blaze.scale.setScalar(1+19*ease(h,0,1.58));blaze.material.opacity=(motion.matches?.21:.83)*(1-ease(h,.13,1.6))
  waves.forEach((r,i)=>{
   const u=h-.45-i*.58
   r.visible=u>0&&u<3.6;r.position.y=Math.max(.2,water+.33)
   r.scale.setScalar(2+u*14);r.material.opacity=.68*(1-ease(u,0,3.6))
  })
  embers(i=>{
   const u=h-rand(i)*.68
   if(u<0||u>3.1)return false
   const a=i*2.4,v=10+rand(i+61)*18
   temp.position.set(u*v*Math.cos(a),u*(38+rand(i+10)*22)-18*u*u,u*v*Math.sin(a))
   temp.rotation.set(.5,a,u*3);temp.scale.set(.055,.71,.055);return true
  })
  function fire(i,core){
   const u=rand(i+41),a=i*2.4,r=rand(i+8)
   temp.rotation.set(i,a,t);
   if(h<0){
    if(city)return false
    const age=(u+t*.91)%1,l=age*(core?23:34)
    temp.position.copy(stone.position);temp.position.x-=l*.68;temp.position.y+=l;temp.position.z+=l*.35
    temp.position.x+=Math.cos(a)*(2+age*3);temp.position.z+=Math.sin(a)*(2+age*3)
    temp.scale.setScalar((1-age)*(.7+r*1.57));return true
   }
   if(h>2.42)return false
   const age=h/(core?1.38:2.4)
   if(age>1)return false
   const radius=(core?12:19)*Math.sqrt(age)*r
   temp.position.set(Math.sin(a)*radius,-6+age*(9+25*u),Math.cos(a)*radius)
   temp.scale.setScalar((1-age)*(2+r*6)*ease(h,0,.25));return true
  }
  sparks(i=>fire(i,false));white(i=>fire(i+100,true))
  smoke(i=>{
   if(h<.2||h>5.5)return false
   temp.position.set(Math.sin(i)*h*4,h*(3+rand(i)*6),Math.cos(i)*h*5)
   temp.scale.setScalar(Math.sin(Math.PI*h/5.5)*(1+rand(45+i)*4));return true
  })
  debris(i=>{
   if(h<0)return false
   const y=-8+h*(19+rand(i)*32)-9*h*h
   if(y<water-1)return false
   temp.position.set(Math.sin(i)*h*(4+rand(i+6)*15),y,h*Math.cos(i)*(4+rand(i+6)*15))
   temp.rotation.set(i+h,i-h*3,h*4);temp.scale.setScalar(.24+rand(i+21)*1.13);return true
  })
  function drops(i,foam){
   const age=h-.32-rand(i+85)*4.9
   if(age<0||age>3)return false
   const a=i*2.4,r=age*(2+rand(i+71)*13),y=-10+age*(27+rand(i)*34)-18*age*age
   if(y<water-1)return false
   temp.position.set(r*Math.cos(a),y,r*Math.sin(a))
   const k=(foam?.35:1.75)*(1-age/3)
   temp.rotation.set(0,-a,age*.31);temp.scale.set(k,k*2.3,k);return true
  }
  jet(i=>drops(i,false));spray(i=>drops(i+400,true))
  if(h>=0){
    const p=ease(h,0,7.5)
    camera([42*Math.sin(.53+p*2.32),12+29*p,42*Math.cos(.53+p*2.32)],[0,5+11*Math.sin(p*3.14),0])
    if(h<3)text(city?'СМЕНА II   /   УДАР':'СМЕНА I   /   МЕТЕОРИТ',city?'Город в огне':'Подземный разлом','Из скважины вырывается вода.',h)
    else text(city?'СМЕНА III   /   ЭВАКУАЦИЯ':'СМЕНА II   /   ПАВОДОК',city?'Квартал 07':'Долина затоплена',city?'N · Гараж и цистерны. Воды стало в 100 раз больше.':'Воды в 100 раз больше. Техника осталась на месте.',h-3)
  }else if(!city){
    camera([28,12+18*(1-ease(t,0,3.8)),39],stone.position.toArray())
    text('ПОСЛЕ ЗАПУСКА МАЯКА','Огненный след','Над котлованом падает метеорит.',t)
  }else{
    const x=rotor.hull.position.x
    if(t<2.9){camera([x+10,15,18-t*2],[x,18,0]);text('НЕИЗВЕСТНЫЙ БОРТ','Над плотиной','Сигнал связи потерян.',t)}
    else if(t<5.13){
      camera([x+.12,19.26,5.24-(t-3)*.51],[x-.2,19.26,1.8])
      text('БОРТ 07','Последний взмах','',t-2.9)
    }else camera([8,6,16],rotor.charge.position.toArray())
  }
 }
}
