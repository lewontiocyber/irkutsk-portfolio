import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finish,casting,bevel} from './finish.mjs'
const ink=0x122334,rubber=0x0b141f,steel=0xaac4ce,brass=0xffac27,ivory=0xfff6dc,red=0xe63822,cyan=0x1bced0
const pi=Math.PI,Q=pi/2,sides=[-1,1]
const enamel=casting()
export function pump(sku,root,add,box,tube,moving){
 const ring=(x,y,z,r,t,c)=>add(new T.TorusGeometry(r,t,7,28),c,x,y,z)
 const face=(x,y,z,r,d,c)=>tube(x,y,z,r,d,c,Q)
 function bolts(x,y,z,r,n=6){
  for(let i=0;i<n;i++)add(new T.CylinderGeometry(.014,.014,.017,6),steel,x+r*Math.cos(i*2*pi/n),y+r*Math.sin(i*2*pi/n),z,Q)
 }
 function mouth(x,y,z,r,c){
  face(x,y,z,r,.1,c);face(x,y,z+.055,r*1.1,.035,ink)
  ring(x,y,z+.076,r*.81,r*.11,steel);face(x,y,z+.074,r*.7,.01,rubber)
  if(r>.105)bolts(x,y,z+.074,r*.98)
 }
 function hose(r,c,...points){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)))
  add(new T.TubeGeometry(curve,points.length*4,r,10),c,0,0,0)
 }
 function meter(x,y,z,r){
  tube(x,y-r,z,.024,r,brass)
  face(x,y,z*.5,.029,z,steel)
  face(x,y,z,r,.07,ink);face(x,y,z+.039,r*.87,.012,ivory)
  ring(x,y,z+.045,r*.91,r*.08,steel)
  for(let i=-3;i<=3;i++){
   const a=i*.66
   box(x+Math.sin(a)*r*.69,y+Math.cos(a)*r*.69,z+.049,r*.07,r*.19,.006,i===3?red:ink,0,-a)
  }
  box(x+.16*r,y+.19*r,z+.055,.012,1.05*r,.008,red,0,-.7)
  face(x,y,z+.061,r*.115,.01,ink)
 }
 function frame(w,h,d,c){
  for(const s of sides){
   const z=s*d*.5
   hose(.027,c,[-w/2,.08,z],[-w/2,h-.08,z],[-w/2+.065,h,z],[w/2-.065,h,z],[w/2,h-.08,z],[w/2,.08,z])
   tube(w*s*.5,h-.1,0,.026,d,steel,Q)
  }
 }
 function foot(w,d,c){
  box(0,.067,0,w,.107,d,ink)
  box(0,.12,0,w*.97,.035,d*.975,c)
  for(const a of sides)for(const b of sides){
   box(w*.39*a,.03,d*.34*b,.13,.06,d*.24,rubber)
   tube(w*.43*a,.147,d*.405*b,.021,.019,steel)
  }
  for(let i=-2;i<=2;i++)box(.064*i,.07,d*.5,.034,.078,.008,brass,0,-.45)
 }
 function movingPart(name,x,y,z,build){
  const parts=[]
  build((g,c,a,b,d,angle=0)=>{
   if(g.index)g=g.toNonIndexed()
   g.deleteAttribute('uv');g.rotateZ(angle);g.translate(a,b,d)
   const colors=[],v=new T.Color(c)
   for(let j=0;j<g.attributes.position.count;j++)colors.push(v.r,v.g,v.b)
   g.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(g)
  })
  const m=new T.Mesh(finish(mergeGeometries(parts)),enamel)
  m.position.set(x,y,z);m.name=name;root.add(m)
 }
 function turbine(x,y,z,r,c,n=8){
  face(x,y,z,r,.135,c);face(x,y,z+.07,r*.86,.025,rubber)
  ring(x,y,z+.095,r*.87,r*.075,steel)
  bolts(x,y,z+.075,r*.96,8)
  movingPart('impeller',x,y,z+.099,put=>{
   for(let i=0;i<n;i++){
    const a=2*pi*i/n
    put(new T.BoxGeometry(r*.135,r*.58,.033),i%2?c:steel,Math.sin(a)*r*.474,Math.cos(a)*r*.474,0,.42-a)
   }
   put(new T.CylinderGeometry(r*.233,r*.233,.062,16).rotateX(Q),brass,0,0,.005)
  })
  ring(x,y,z+.137,r*.56,.009,ink)
 }
 function motor(x,y,z,w,r,c){
  tube(x,y,z,r,w,c,0,Q)
  for(let i=-4;i<=4;i++)tube(x+w*i*.081,y,z,r*1.08,.026,c,0,Q)
  for(const a of sides){
   tube(x+w*a*.43,y,z,r*1.07,.043,ink,0,Q)
   tube(x+w*a*.49,y,z,r*.88,.044,steel,0,Q)
   box(x+w*.33*a,(y+.13)/2,z,w*.18,y-.13,r*1.3,ink)
  }
  box(x,y+r,z,w*.41,r*.54,r*.91,ink)
  box(x,y+1.25*r,z,w*.43,.026,r*.96,steel)
 }
 function column(x,z,h,r,c,n=4){
  tube(x,(h+.13)*.5,z,r,h-.13,c)
  for(const y of [.17,h-.055])tube(x,y,z,r*1.1,.07,ink)
  for(let i=0;i<n;i++)tube(x,.23+(h-.4)*(i+1)/(n+1),z,r*1.045,.022,steel)
  tube(x,h,z,r*.82,.05,steel)
 }
 const hand=['hand_pump','hand_pump_adv','hand_pump_heavy','lever200','lever550','hand_crank'].indexOf(sku)
 if(hand>=0){
  const c=[0x147677,0x296ad0,0xf29119,0x129c79,0xdb4025,0x537895][hand],h=[.78,.86,.91,1.04,.98,.79][hand]
  if(!hand){
   tube(0,.045,0,.227,.09,ink)
   add(new T.CylinderGeometry(.093,.18,.27,20),c,0,.211,0)
   tube(0,.513,0,.095,.46,c)
   for(const y of [.345,.694])tube(0,y,0,.114,.044,brass)
   mouth(0,.56,.117,.075,c)
  }else{
   foot(hand===1?.96:1.24,.68,c)
   column(0,0,h-.065,.126,c,hand===5?5:1)
   mouth(0,.42,.202,.098,c)
   if(hand===1){
    hose(.042,brass,[0,.64,0],[-.27,.64,0],[-.34,.57,0],[-.34,.2,0])
    meter(.24,.56,.103,.112)
    box(.155,.435,.099,.22,.045,.044,steel)
   }else if(hand===2){
    for(const a of sides){column(a*.304,0,.64,.119,c);tube(a*.304,.713,0,.063,.17,steel)}
    box(0,.813,0,.833,.081,.18,ink);meter(0,.678,.183,.107)
   }else if(hand===3){
    for(const s of sides)box(.244*s,.525,-.06,.08,.91,.142,c,0,s*.439)
    ring(-.311,.41,.162,.225,.035,brass)
    for(let i=0;i<3;i++)box(-.311,.41,.162,.44,.028,.028,ink,0,i*pi/3)
    face(-.311,.41,.162,.056,.11,steel);box(.16,.42,.122,.27,.041,.045,steel);meter(.27,.54,.128,.116)
   }else if(hand===4){
    for(let i=-1;i<=1;i++){
     column(i*.309,-.035,.584,.132,i?red:ink,2)
     tube(i*.309,.72,-.035,.054,.265,steel)
    }
    box(0,.844,-.035,.94,.096,.27,c)
    hose(.036,brass,[-.34,.42,0],[-.458,.494,0],[-.45,.687,0],[-.32,.725,0],[.32,.725,0],[.428,.64,0],[.32,.5,0])
    meter(.31,.43,.167,.1)
   }else{
    motor(-.212,.383,-.016,.624,.21,c);turbine(.26,.401,.045,.261,brass,6)
    hose(.022,rubber,[-.51,.44,0],[-.565,.61,.09],[-.35,.657,.082],[0,.58,0])
   }
  }
  const len=hand===0?.233:hand===3?.66:.58
  box(0,h-.042,0,.109,.19,.107,ink);face(0,h,.067,.053,.074,steel)
  movingPart('lever',0,h,0,put=>{
   put(bevel(len*1.45,.054,.058),hand===2?ink:brass,len*.275,0,0)
   put(new T.CylinderGeometry(.047,.047,len*.38,14),rubber,len*.849,0,0,Q)
   put(new T.BoxGeometry(.061,.083,.086),steel,-len*.405,0,0)
  })
  return
 }
 const k=['auto_pump','pump_submersible','pump_diesel','pump_industrial','pump_siphon','turbo0','turbo1','turbo2','turbo3','turbo4'].indexOf(sku)
 const c=[0x00a887,0x1671e2,0xff9f09,0xd63121,0x627892,0x09a594,0xf8631d,0x8853cf,0xc62049,0x284463][k]
 const w=[.954,1.04,1.346,1.41,1.77,1.414,1.399,1.879,1.85,1.94][k],d=[.478,.9,.919,1.21,1.5,1.21,1.29,1.61,1.66,1.84][k]
 foot(w,d,c)
 if(k===0){
  motor(.152,.338,-.014,.525,.157,c)
  face(-.243,.354,-.032,.204,.259,c);mouth(-.243,.354,.106,.111,brass)
  tube(-.243,.557,0,.073,.136,c);tube(-.243,.634,0,.097,.034,ink)
 }else if(k===1){
  column(0,0,.969,.272,c,0)
  for(let i=0;i<16;i++){
   const a=i*pi/8
   add(new T.BoxGeometry(.051,.151,.02).rotateY(a),ink,.272*Math.sin(a),.292,.272*Math.cos(a))
  }
  tube(0,.398,0,.296,.045,steel)
  hose(.037,ink,[-.167,.924,0],[-.143,1.081,0],[.143,1.081,0],[.167,.924,0])
  hose(.062,c,[0,.463,0],[.323,.463,0],[.4,.554,0],[.4,.816,0])
  tube(.4,.816,0,.097,.06,brass);mouth(0,.689,.292,.099,ink)
 }else if(k===2){
  frame(1.214,.817,.814,ink)
  box(-.153,.426,-.008,.64,.487,.511,steel);box(-.155,.688,0,.686,.155,.558,c)
  tube(-.287,.779,0,.069,.049,ink);turbine(-.18,.402,.266,.214,red)
  column(.345,0,.568,.159,c,1);mouth(.345,.406,.229,.127,c)
  tube(.349,.705,-.19,.051,.365,ink);tube(.349,.868,-.19,.079,.049,steel)
 }else if(k===3){
  motor(.26,.476,-.09,.733,.287,c)
  face(-.36,.497,0,.339,.513,c);mouth(-.36,.497,.315,.205,ink)
  bolts(-.36,.497,.263,.29,10);tube(-.36,.846,0,.112,.29,c);tube(-.36,.971,0,.166,.064,steel)
  meter(.049,.849,.126,.137)
 }else if(k===4){
  for(const a of sides){
   const x=a*.423
   hose(.156,c,[x,.28,.44],[x,.288,.061],[x,.848,-.037],[x,1.028,-.276],[x,.812,-.522],[x,.138,-.527])
   mouth(x,.295,.578,.194,brass);tube(x,.629,-.531,.178,.081,ink)
  }
  box(0,.694,-.025,1.255,.132,.179,steel);meter(0,.794,.138,.136)
 }else if(k===5){
  for(let i=-1;i<=1;i++){
   const h=.784+i*.165,x=i*.425
   column(x,0,h,.162,c,3);mouth(x,.357,.223,.118,ink);tube(x,h+.064,0,.052,.118,brass)
  }
  box(0,.82,0,1.21,.087,.13,steel,0,.37);box(-.402,.592,.121,.092,.084,.162,steel);meter(-.402,.731,.193,.111)
 }else if(k===6){
  motor(0,.51,-.289,1.11,.324,ink)
  turbine(0,.582,.266,.454,c,11)
  hose(.079,c,[-.309,.819,.176],[-.466,.946,.114],[-.552,.801,.002],[-.552,.298,.002])
  box(.394,.681,.1,.203,.047,.261,ink);meter(.47,.828,.2,.129)
 }else if(k===7){
  frame(1.694,1.169,1.282,ink)
  for(const a of sides){
   column(.453*a,-.173,1.034,.261,c,4)
   turbine(.453*a,.489,.303,.329,c)
   hose(.092,steel,[.453*a,.49,.271],[.453*a,.871,.249],[.31*a,1.004,.26],[0,1.004,.26])
  }
  mouth(0,1.004,.371,.138,brass)
 }else if(k===8){
  for(let i=-1;i<=1;i++){
   const x=.543*i
   motor(x,.501,-.198,.476,.289,ink)
   face(x,.5,.146,.251,.643,c);mouth(x,.5,.548,.18,steel)
   tube(x,.928,-.098,.131,.577,c);tube(x,1.13,-.098,.159,.082,brass)
  }
  tube(0,1.268,-.098,.131,1.63,c,0,Q)
  for(const s of sides)meter(.54*s,.917,.193,.133)
 }else{
  for(const a of sides){
   column(.694*a,-.291,1.16,.192,brass,5)
   hose(.101,brass,[a*.694,.27,.249],[a*.69,1.178,.25],[a*.552,1.391,.239],[a*.357,1.374,.129],[a*.289,.856,-.1])
   mouth(.693*a,.302,.42,.16,c)
  }
  face(0,.721,-.091,.582,.937,c);turbine(0,.721,.456,.555,cyan,13)
  ring(0,.721,.555,.537,.024,brass);box(0,1.216,.1,.119,.142,.133,steel);meter(0,1.368,.14,.146)
 }
 const y=k===0?.242:.219,front=k===0?.152:d*.44
 box(0,y,front,.225,.145,.058,ink)
 moving('lamp',0,y,front+.033,new T.BoxGeometry(.154,.055,.021),0x255e64)
}
