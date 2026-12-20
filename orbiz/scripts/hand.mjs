import {bevel} from './finish.mjs'
import * as T from 'three'
const navy=0x143951,metal=0xa6b7c1,inside=0x384f5c
export function vessel(i){
 const group=new T.Group()
 function mesh(geo,color,x,y,z,opacity=1){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color,metalness:color===metal?.47:.05,roughness:.32,transparent:opacity<1,opacity,depthWrite:opacity===1}))
  m.position.set(x,y,z);group.add(m);return m
 }
 const cylinder=(top,bottom,h,y,c,opacity=1,x=0,z=0)=>mesh(new T.CylinderGeometry(top,bottom,h,28),c,x,y,z,opacity)
 const hoop=(r,y,d,c)=>{const a=mesh(new T.TorusGeometry(r,d,8,36),c,0,y,0);a.rotation.x=Math.PI/2}
 const radii=[.158,.115,.184,.241,.205],r=radii[i]??.205
 const water=cylinder(r*.946,r*.9,.001,.02,0x249dc6)
 water.visible=false
 if(i===0||i===3){
  const cup=i===0,c=cup?0xfffdf4:metal
  const body=mesh(new T.CylinderGeometry(r,r*.735,.36,36,1,true),c,0,.18,0);body.material.side=T.DoubleSide
  cylinder(.733*r,.733*r,.015,.006,cup?0xd4cac0:inside)
  hoop(r,.36,.009,c);hoop(r*.745,.01,.006,c)
  if(cup)cylinder(r*.913,r*.835,.105,.18,0x409dde)
  else{
   for(const a of [-1,1])mesh(bevel(.04,.04,.038),inside,r*a,.319,0)
   const arc=mesh(new T.TorusGeometry(r,.008,7,28,Math.PI),inside,0,.32,0);arc.rotation.x=-.76
   mesh(bevel(.123,.025,.03),navy,0,.493,-.166)
  }
 }else if(i===1){
  cylinder(r,r,.35,.175,0x78cad4,.34)
  cylinder(.043,r,.113,.405,0x78cad4,.42);cylinder(.044,.045,.054,.484,0x5ca4b9,.65)
  for(const y of [.015,.137,.157,.328])hoop(r,y,.006,0x4890a3)
  hoop(.046,.512,.006,navy);hoop(.045,.469,.006,0x3288c2)
 }else if(i===2){
  cylinder(r,r,.36,.18,metal);cylinder(.153,r,.055,.388,0xbcccd2)
  hoop(r,.017,.009,inside);hoop(r,.359,.009,inside)
  const neck=cylinder(.084,.085,.044,.426,metal,1,-.078,0)
  cylinder(.073,.073,.005,.449,inside,1,-.078,0)
  const handle=mesh(new T.TorusGeometry(.117,.022,10,26,Math.PI),metal,.161,.218,0);handle.rotation.z=-Math.PI/2
  for(const a of [-1,1])mesh(bevel(.08,.04,.05),navy,.173,.218+a*.115,0)
 }else{
  const coat=[0x2466a9,0x169b84,0xeb7632,0xa766c4,0xd64450,0x263646][i-4]
  if(i===6||i===9){
   mesh(bevel(.374,.397,.409),coat,0,.202,0)
   mesh(bevel(.33,.041,.356),navy,0,.421,0)
   for(const s of [-1,1]){
    mesh(bevel(.029,.421,.424),i===6?navy:0xffaf2c,s*.149,.218,0)
    if(i===9)mesh(bevel(.386,.03,.426),metal,0,.211+s*.122,0)
   }
  }else{
   cylinder(r,r,.397,.2,coat);cylinder(.177,r,.06,.428,coat)
   const bands=[[.018,.14,.29,.398],[.033,.352],[.15],[.026,.111,.202,.287,.385],[.019,.054,.336,.377]][i-4]
   for(const y of bands)hoop(r,y,.011,i===7?metal:navy)
  }
  if(i===5||i===8){
   for(const a of [-1,1])mesh(bevel(.065,.316,.044),navy,.201*a,.194,0)
   mesh(bevel(.076,.056,.065),0xffb33e,0,.477,-.048)
  }
  if(i>=6){
   for(const a of [-1,1])mesh(bevel(.025,.079,.023),navy,.089*a,.477,.03)
   mesh(bevel(.2,.028,.031),0xc0ccd6,0,.515,.03)
  }

  cylinder(.046,.046,.038,.458,navy,1,.083,-.03)
  cylinder(.034,.034,.039,.459,metal,1,-.074,.039)
 }
 // Raised seams and folded clips are visible from the first-person camera.
 if(i===0||i===3){
  hoop(r*.944,.277,.005,i?0xf9bd40:0x045a87)
  hoop(r*.809,.108,.005,i?navy:0x045a87)
  for(let j=0;j<6;j++){
   const y=.126+.024*j
   mesh(bevel(j%2?.023:.044,.004,.004),i?navy:0xffffff,-.022,y,r*(.735+.265*y/.36)-.0006)
  }
  if(i===3)for(const a of [-1,1])mesh(new T.CylinderGeometry(.017,.017,.031,12).rotateZ(Math.PI/2),metal,a*r,.318,0)
 }else if(i===1){
  for(let j=0;j<4;j++)hoop(.045,.469+j*.012,.004,0x00486b)
  cylinder(.116,.116,.103,.219,0x14749e)
  for(const y of [.174,.262])hoop(.116,y,.005,0xf2f9fa)
  mesh(bevel(.049,.049,.009),0xa2faf6,0,.22,.115).rotation.z=Math.PI/4
 }else if(i===2){
  for(const y of [.059,.294])hoop(r,y,.008,0xb36a24)
  for(let j=0;j<4;j++)hoop(.085,.415+j*.012,.003,navy)
 }else{
  const c=[0xff8f35,0xf6d265,0x214652,0xffd054,0xfafae8,0x4fe9ce][i-4]
  if(i===6||i===9){
   for(const a of [-1,1])for(let j=0;j<5;j++)mesh(bevel(.012,.036,.246),navy,a*.186,.11+j*.044,0)
  }else{
   for(let j=0;j<=i-4;j++)hoop(r,.071+j*.014,.004,c)
   if(i===7)for(let j=0;j<10;j++)cylinder(.009,.009,.344,.204,metal,1,.202*Math.cos(j*.628),.202*Math.sin(j*.628))
  }
  cylinder(.036,.036,.01,.483,c,1,.083,-.03)
  for(const side of [-1,1])mesh(bevel(.047,.009,.009),metal,.083,.491,-.03).rotation.y=side*Math.PI/4
  if(i===4||i===5)mesh(bevel(.118,.058,.013),c,-.097,.179,.185).rotation.y=-.49
 }
 if(i>=2&&i!==3){
  mesh(bevel(.05,.268,.012),inside,0,.19,r)
  for(let n=0;n<6;n++)mesh(bevel(.02,.005,.01),0xe2e7df,.039,.068+n*.048,r+.008)
  group.remove(water)
 }
 const gauge=i>=2&&i!==3?mesh(bevel(.026,.246,.01).translate(0,.123,0),0x4adbff,0,.066,r+.01):null
 return {group,update(q,clean){
  ;(gauge||water).material.color.setHex(clean?0x4adbff:0x9d9655)
  if(gauge)gauge.scale.y=Math.max(.001,q)
  else{water.visible=q>.001;water.position.y=.018+q*.315;water.scale.setScalar(i===1?1:.78+.24*q);if(i===1){water.scale.y=q*328;water.position.y=.014+q*.164}}
 }}
}
export function accessory(id){
 const group=new T.Group()
 function solid(geo,c,x,y,z){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,roughness:.5}));m.position.set(x,y,z);group.add(m);return m
 }
 const box=(x,y,z,a,b,c,k)=>solid(bevel(a,b,c),k,x,y,z)
 const tube=(x,y,z,r,h,c)=>solid(new T.CylinderGeometry(r,r,h,18),c,x,y,z)
 if(id.startsWith('pipe')||id.startsWith('wire')){
  const wire=id.startsWith('wire'),r=wire?.024:.048
  const body=(x,z,axis)=>{
   const m=tube(x,.12,z,r,.42,wire?0x292931:0x14798a)
   if(axis)m.rotation.z=Math.PI/2;else m.rotation.x=Math.PI/2
   for(const a of [-1,1]){
    const band=tube(x+(axis?a*.178:0),.12,z+(axis?0:a*.178),r*1.35,.043,wire?0xe89325:metal)
    band.rotation.copy(m.rotation)
   }
  }
  body(0,0,true)
  if(id.endsWith('junction')){body(0,0,false);box(0,.12,0,.142,.135,.142,wire?0xe28334:navy)}
  if(wire)for(const s of [-1,1])tube(s*.21,.119,0,.015,.066,0xe89b62).rotation.z=Math.PI/2
 }else if(id==='bottle_crate'){
  for(const s of [-1,1]){
   box(.178*s,.098,0,.028,.204,.31,navy)
   for(let j=0;j<3;j++)box(0,.04+.062*j,s*.154,.433,.012,.013,0xd59f5c)
  }
  box(0,.1,0,.45,.2,.3,0xbc8654)
  for(let i=0;i<6;i++){
   const x=(i%3-1)*.133,z=i>2?.066:-.066
   tube(x,.253,z,.059,.044,0xf5f3d9);tube(x,.23,z,.057,.12,0x409abd);tube(x,.31,z,.027,.063,0x93d8f6);tube(x,.35,z,.028,.022,0xf5c566)
  }
 }else if(id==='ice_block'){
  box(0,.143,0,.39,.286,.28,0x85e2f5)
  for(const x of [-.14,.14])box(x,.145,0,.028,.305,.296,0xf5fcff)
 }else if(id.startsWith('motor_')){
  box(0,.09,0,.29,.18,.27,navy)
  tube(0,.211,0,.119,.162,id.endsWith('boost')?0xf08f36:0xd54d42)
  for(let i=0;i<4;i++)tube(0,.158+i*.033,0,.128,.012,metal)
  tube(0,.318,0,.043,.074,metal)
  for(let i=0;i<5;i++)box(.046*(i-2),.093,.138,.021,.088,.016,metal)
  if(id.endsWith('overdrive'))for(const s of [-1,1])tube(.151*s,.151,0,.036,.265,0xf3922e)
 }else if(id.startsWith('mineral_')||id.startsWith('cart_')){
  const k=['cart_cloth','cart_sand','cart_charcoal','cart_ro','cart_ro_perm','cart_lab','cart_lab_perm','mineral_lite','mineral_filter','mineral_perm'].indexOf(id)
  const c=[0xecefe2,0xe6b363,0x44484c,0x46b1ce,0xa27bdf,0xe77956,0x6ad4a9,0x8dd9fa,0xd78e55,0xebbc41][k]||metal
  tube(0,.19,0,.10,.305,c)
  for(const y of [.04,.34])tube(0,y,0,.115,.041,navy)
  tube(0,.369,0,.053,.04,metal)
  for(const y of [.08,.295])tube(0,y,0,.109,.019,metal)
  for(let j=0;j<=k%3;j++)tube(0,.103+j*.027,0,.106,.011,navy)
  const fins=6+2*(k%5)
  for(let j=0;j<fins;j++)box(.10*Math.sin(j*2*Math.PI/fins),.19,.10*Math.cos(j*2*Math.PI/fins),.012,.22,.012,metal)
  if(k>=3)tube(0,.19,0,.11,.053,k%2?navy:0xffac20)
 }
 return group
}
export function hands(f,original,active,equipped){
 const cache=new Map()
 const draw=f.draw,models=[0,1,2,3,4,5,6,7,8,9].map(vessel)
 for(const m of models)f.root.add(m.group)
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  const p=f.net.s.pack,hand=original.find(m=>m.visible)
  for(const [i,m] of models.entries()){
   const a=m.group
   a.visible=!!hand&&!p?.noVessel&&!active()&&!paused&&i===p?.v
   if(!a.visible)continue
   const cam=f.w.camera
   a.position.copy(hand.position).sub(cam.position).multiplyScalar(.39).add(cam.position)
   a.quaternion.copy(hand.quaternion)
   a.scale.setScalar([.084,.078,.073,.076,.077][i]??.077)
   a.rotateY(i===2?-.37:.16)
   m.update(Math.min(1,f.net.s.carry/f.net.capacity),p.clean)
  }
  for(const m of original)m.visible=false
  for(const m of cache.values())m.visible=false
  const id=equipped()?.id
  if(!id||paused||f.ghost||f.net.s.won||f.line.selected())return
  if(!cache.has(id)){const m=accessory(id);f.root.add(m);cache.set(id,m)}
  const m=cache.get(id),cam=f.w.camera
  m.visible=true;m.scale.setScalar(.084)
  m.position.set(Math.min(.063,cam.aspect*.042),-.064+Math.sin(f.net.s.elapsed*3)*.0008,-.165).applyQuaternion(cam.quaternion).add(cam.position)
  m.quaternion.copy(cam.quaternion);m.rotateX(.21);m.rotateY(-.34)
 }
}
