import * as T from 'three';
export function climber(world,arms,mesh,box,style){
 const body=new T.Group();world.add(body);
 function oval(p,c,x,y,z,w,h,d){
  const m=mesh(p,new T.SphereGeometry(1,18,14),c,x,y,z);m.material.flatShading=false;m.scale.set(w,h,d);return m
 }
 const dark=0x202633,orange=new T.Color(style.coat),gold=0xfda22a;
 oval(body,dark,0,.86,0,.216,.2,.16);
 for(let j=0;j<6;j++)oval(body,j===4?gold:orange,0,.95+j*.082,0,.23+.018*j,.124,.189);
 oval(body,dark,0,1.58,0,.16,.2,.17);oval(body,0xe68718,0,1.69,0,.186,.139,.195);
 oval(body,0x283641,0,1.6,-.129,.15,.082,.084);box(body,0xe3edff,0,1.73,-.193,.114,.071,.058,false);
 oval(body,0x24343f,0,1.21,.19,.226,.389,.166);
 for(let j=0;j<3;j++)oval(body,0x475465,0,1.08+j*.131,.268,.192,.094,.102);
 for(let i=0;i<5;i++){
  const rope=mesh(body,new T.TorusGeometry(.139,.012,6,24),0xd98b29,0,1.3,.353+i*.009);rope.scale.y=1.36
 }
 
 const steel=0x94a9bb;
 const limbs=[],tools=[];
 const hips=new T.Group();world.add(hips)
 const clampPitch=x=>Math.max(-.24,Math.min(.41,Math.atan(x)*.68))
 const pads=0x465466
 function section(parent,c,top,bottom,len,y){
  const seg=mesh(parent,new T.CylinderGeometry(top,bottom,len,16),c,0,y,0)
  seg.material.flatShading=false;return seg
 }
 const belt=oval(body,0x151b23,0,.925,0,.26,.049,.218);
 for(let side of [-1,1]){
  const clip=mesh(body,new T.TorusGeometry(.049,.009,8,18),gold,side*.245,.84,.092);
  clip.scale.y=1.6;clip.rotation.z=side*.28;
  box(body,dark,side*.191,1.22,-.12,.041,.47,.045).rotation.z=side*.13;
  for(let h of [1.01,1.43])box(body,0x13181e,side*.17,h,.3,.04,.055,.11);
  for(let j=0;j<3;j++)oval(body,dark,side*.166,1.72,-.06+j*.044,.014,.028,.012)
 }
 oval(body,0x18202b,0,1.663,0,.19,.021,.201);
 const cords=Array.from({length:3},()=>{
  const cable=mesh(world,new T.CylinderGeometry(.012,.012,1,7),new T.Color(style.rope),0,0,0)
  cable.frustumCulled=false;return cable
 })
 const axis=new T.Vector3(0,1,0)
 function spikes(p,y){
  box(p,0xb35418,0,y+.021,-.11,.19,.031,.18);
  for(let z of [-.19,-.09,.028])for(let x of [-.076,.076]){
   let spike=mesh(p,new T.ConeGeometry(.019,.065,5),steel,x,y-.008,z);
   spike.rotation.x=z===-.19?-1.98:Math.PI;spike.material.metalness=.45
  }
 }

 function tool(p,sign,size){
  const g=new T.Group();p.add(g);tools.push(g);g.scale.setScalar(size);
  box(g,0xcedce1,0,.134,0,.029,.462,.03);
  box(g,0xe66816,0,.228,0,.035,.16,.036);
  box(g,dark,0,.36,-.036,.044,.052,.17);
  box(g,0xccdeea,0,.33,-.148,.029,.029,.122).rotation.x=-.48;
  g.position.set(sign*.018,0,-.074);g.rotation.z=-sign*.19
 }
 for(let i=0;i<2;i++){
  let sign=i?1:-1,leg=new T.Group(),arm=new T.Group();hips.add(leg);body.add(arm);
  leg.position.set(sign*.154,.86,0);arm.position.set(sign*.268,1.36,0);
  const knee=new T.Group(),shoe=new T.Group()
  leg.add(knee);knee.position.y=-.398;knee.add(shoe);shoe.position.y=-.356
  section(leg,dark,.104,.096,.399,-.195)
  oval(leg,0x263344,0,-.045,0,.109,.094,.107)
  oval(leg,pads,sign*.08,-.185,0,.048,.105,.093)
  section(leg,0x101923,.122,.121,.046,-.108)
  box(leg,orange,sign*.082,-.108,-.089,.046,.039,.026)
  oval(knee,0x253346,0,0,0,.108,.122,.116)
  oval(knee,pads,0,0,-.077,.09,.102,.056)
  section(knee,0x263344,.095,.086,.31,-.17)
  section(knee,0x111f2a,.102,.099,.051,-.091)
  section(knee,gold,.099,.098,.014,-.121)
  section(knee,0x42546a,.093,.091,.119,-.208)
  oval(shoe,0x121c25,0,-.058,-.048,.106,.051,.192)
  oval(shoe,0xd6791d,0,.003,-.047,.098,.083,.177)
  oval(shoe,0x1b2832,0,-.011,-.163,.095,.062,.077)
  section(shoe,0x202c3b,.099,.099,.098,.073)
  for(let j=0;j<4;j++)box(shoe,0xffdb86,0,.071+j*.009,-.138+j*.025,.127,.013,.012).rotation.z=j%2?.13:-.13
  for(let j=0;j<5;j++)oval(arm,j===3?gold:orange,0,-.071-j*.104,0,.096,.119,.105);
  oval(arm,dark,0,-.602,0,.095,.134,.09);
  let hand=new T.Group();arm.add(hand);hand.position.y=-.63;tool(hand,sign,style.scale/100);tool(arms[i],sign,.48);
  spikes(shoe,-.093)
  limbs.push({arm,leg,hand,knee,shoe})
 }

 const picks=[-1,1].map(sign=>{
  const pivot=new T.Group();world.add(pivot)
  tool(pivot,sign,style.scale/100)
  const axe=tools.pop()
  axe.rotation.z=0;axe.position.set(0,-.335*axe.scale.x,.186*axe.scale.x)
  mesh(pivot,new T.TorusGeometry(.026,.006,6,16),steel,0,-.22*axe.scale.x,.19*axe.scale.x)
  pivot.rotation.x=-.48
  const mitt=new T.Group();pivot.add(mitt);mitt.position.set(0,-.305*axe.scale.x,.205*axe.scale.x)
  oval(mitt,dark,0,0,0,.053,.063,.052)
  oval(mitt,0x303948,-sign*.042,.02,-.018,.024,.038,.023)
  oval(mitt,gold,0,-.049,.02,.055,.013,.055)
  const sleeve=new T.Group();world.add(sleeve)
  for(let j=0;j<7;j++){
   const radius=.073-j*.0036
   const cuff=mesh(sleeve,new T.CylinderGeometry(radius-.004,radius,.14,18),j===6?dark:j===5?gold:orange,0,-.43+j*.132,0)
   cuff.material.flatShading=false
  }
  pivot.userData={mitt,sleeve}
  return pivot
 })
 // Installation close-up, plus the installed anchor in world space.
 const kit=new T.Group(),shaft=new T.Group(),clip=new T.Group(),fixed=new T.Group()
 world.add(fixed,kit);kit.add(shaft,clip)
 const steelPart=(p,g,x,y,z)=>{
  const o=mesh(p,g,0xcddbe3,x,y,z);o.material.metalness=.32;o.material.roughness=.29;o.material.flatShading=false;return o
 }
 steelPart(shaft,new T.CylinderGeometry(.015,.012,.17,18),0,-.074,0)
 const thread=[]
 for(let i=0;i<130;i++)thread.push(new T.Vector3(.016*Math.cos(i*.51),-.016-i*.00105,.016*Math.sin(i*.51)))
 steelPart(shaft,new T.TubeGeometry(new T.CatmullRomCurve3(thread),130,.0026,5,false),0,0,0)
 box(shaft,orange,.037,.004,0,.114,.017,.025)
 oval(shaft,dark,.084,.026,0,.012,.029,.012)
 steelPart(shaft,new T.TorusGeometry(.025,.006,10,26),0,.035,0)
 const link=mesh(clip,new T.TorusGeometry(.032,.006,10,38,5.08),gold,0,0,0)
 link.rotation.z=.6;link.scale.y=1.48
 const gate=steelPart(clip,new T.CylinderGeometry(.004,.004,.056,10),.026,0,0)
 const lock=mesh(clip,new T.CylinderGeometry(.006,.006,.022,10),orange,.026,0,0)
 steelPart(fixed,new T.TorusGeometry(.072,.014,7,18),0,.07,0)
 mesh(fixed,new T.TorusGeometry(.072,.014,7,18),gold,0,.12,0).rotation.y=1.4
 box(fixed,steel,0,0,0,.04,.16,.04)
 const anchors=Array.from({length:10},()=>{const m=fixed.clone();world.add(m);return m})
 hips.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true})
 body.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
 return (s,third,yaw,phase,moving,ice)=>{
  const t=s.collect&&s.drill?1-s.drill:s.drill
  kit.visible=t>0
  kit.scale.setScalar(1.05);fixed.visible=false
  const anchor=s.rope?.point
  anchors.forEach((m,i)=>{
   const a=s.anchors[i];m.visible=!!a
   if(a){m.position.set(a.point.x,a.point.y+.025,-a.point.d);m.rotation.x=Math.atan(s.floor(a.point.d,a.point.x).slope);m.scale.setScalar(a===s.rope?1.22:1)}
  })
  if(t){
   const point=s.installPoint
   kit.position.set(point.x,point.y+.07,-point.d);kit.rotation.set(Math.atan(s.surface.slope),0,.1)
   shaft.rotation.y=Math.min(1,t/.67)*Math.PI*6
   shaft.position.y=.068*(1-Math.min(1,t/.67))
   const u=T.MathUtils.clamp((t-.62)/.28,0,1)
   clip.visible=u>0;clip.position.set(.19*(1-u)-.024,.105-.037*u,.11*(1-u))
   clip.rotation.y=1.04*u;gate.rotation.z=lock.rotation.z=.82*Math.sin(u*Math.PI)
   gate.position.x=lock.position.x=.026-.019*Math.sin(u*Math.PI)
  }
  body.visible=third;body.position.set(s.x,s.y,-s.d+s.back);
  const slope=s.surface,lean=Math.min(.125,Math.max(0,slope.slope)*.12)
  const facing=Math.atan2(slope.cliff*1.4,1)
  body.rotation.order='YXZ'
  body.rotation.y=slope.face?0:yaw+Math.sin(facing-yaw)*Math.abs(slope.cliff)*.83
  body.rotation.x=-lean*Math.cos(body.rotation.y)
  body.rotation.z=slope.cliff*.105
  hips.position.copy(body.position)
  if(!third){
   hips.position.x+=Math.sin(hips.rotation.y)*.13
   hips.position.z+=Math.cos(hips.rotation.y)*.13
  }
  hips.rotation.y=body.rotation.y
  const links=[]
  if(anchor)links.push(new T.Vector3(anchor.x,anchor.y+.12,-anchor.d+.095))
  for(const [i,p] of s.picks.entries()){
   const pivot=picks[i];pivot.visible=!!p
   const {mitt,sleeve}=pivot.userData
   sleeve.visible=false
   if(!p)continue
   mitt.visible=!s.drill&&Math.hypot(p.y-s.y-1.28,p.d-s.d+s.back)<1.06
   pivot.position.set(p.x,p.y+.012,-p.d+.01)
   pivot.rotation.x=-Math.atan2(1,Math.max(.15,s.floor(p.d,p.x).slope))
   pivot.rotation.z=(i?1:-1)*.16
   if(mitt.visible){
    const from=new T.Vector3(s.x+(i?.39:-.39),s.y+(third?1.33:1.04),-s.d+s.back-.09)
    const to=mitt.getWorldPosition(new T.Vector3()),dir=to.clone().sub(from)
    sleeve.visible=true;sleeve.position.lerpVectors(from,to,.5)
    sleeve.scale.y=dir.length();sleeve.quaternion.setFromUnitVectors(axis,dir.normalize())
   }
  }
  for(const p of s.picks.filter(Boolean).sort((a,b)=>a.time-b.time)){
   const pivot=picks[s.picks.indexOf(p)]
   links.push(pivot.localToWorld(new T.Vector3(0,-.22*style.scale/100,.19*style.scale/100)))
  }
  links.push(new T.Vector3(s.x+.17,s.y+.94,-s.d+s.back-.12))
  cords.forEach((c,i)=>{
   c.visible=i+1<links.length
   if(!c.visible)return
   const a=links[i],b=links[i+1],dir=b.clone().sub(a)
   c.position.lerpVectors(a,b,.5);c.scale.y=dir.length()
   if(c.scale.y>.001)c.quaternion.setFromUnitVectors(axis,dir.normalize())
  })
  tools.forEach((a,i)=>a.visible=!s.drill&&!s.picks[i>>1]&&(ice||s.plant>0))
  for(let i=0;i<2;i++){
   const {arm,leg,hand,knee,shoe}=limbs[i],side=i?1:-1,swing=Math.sin(phase)*side*moving
   const thrust=s.hand===i&&s.plant?Math.sin(s.strike*6.54):0
   const bend=.16+Math.max(0,swing)*.67+(slope.face?.45:.14)
   leg.rotation.x=(!third?.33:0)+bend*.56+swing*(ice?.19:.33)+(slope.face?.21:.07)
   knee.rotation.x=-bend
   shoe.rotation.x=bend-leg.rotation.x+clampPitch(slope.slope*Math.cos(hips.rotation.y))
   leg.rotation.z=side*.035+slope.cliff*.055*swing
   leg.position.y=.844+Math.max(0,swing)*.052
   arm.visible=!picks[i].userData.sleeve.visible
   arm.rotation.x=slope.face?.23+.11*swing:t?1.38+side*.22*Math.cos(t*18):ice?1.32-.46*swing+(s.hand===i&&s.plant?.62:0)+thrust*.66:.21-.48*swing
   arm.rotation.z=side*(.18+Math.abs(slope.cliff)*.48)
   hand.rotation.x=-arm.rotation.x+.24
  }
 }
}
