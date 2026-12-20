import {casting,finish,bevel} from './finish.mjs'
import {pump} from './pumps.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const V=(...a)=>new T.Vector3(...a),steel=0xa7b4bd,dark=0x202c37,gold=0xf5a329,white=0xe6e8df,blue=0x2865b6
const cache=new Map(),paint=casting()
export function equipment(id){
 if(!cache.has(id))cache.set(id,build(id))
 const o=cache.get(id).clone()
 const fill=o.getObjectByName('fill');if(fill)fill.material=fill.material.clone()
 const lamp=o.getObjectByName('lamp');if(lamp)lamp.material=lamp.material.clone()
 return o
}
import {variants,modelScale} from './expansion.mjs'
function build(id){
 const sku=id,variant=variants[id];if(variant)id=variant.base
 const root=new T.Group(),parts=[]
 function add(geo,c,x,y,z,rx=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv');geo.rotateX(rx);geo.rotateZ(rz);geo.translate(x,y,z)
  const rgb=new T.Color(c),colors=[]
  for(let i=0;i<geo.attributes.position.count;i++)colors.push(...rgb.toArray())
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(geo)
 }
 const box=(x,y,z,w,h,d,c,rx,rz)=>add(bevel(w,h,d),c,x,y,z,rx,rz)
 const tube=(x,y,z,r,h,c,rx,rz)=>add(new T.CylinderGeometry(r,r,h,24),c,x,y,z,rx,rz)
 const port=(x,y,z,c)=>{tube(x,y,z,.082,.13,dark,Math.PI/2);tube(x,y,z+.065,.094,.035,c,Math.PI/2)}
 function moving(name,x,y,z,geo,color){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color}));m.name=name;m.position.set(x,y,z);root.add(m);return m
 }
 const dial=(x,y,z,r)=>{
  tube(x,y,z,r,.038,dark,Math.PI/2)
  tube(x,y,z+.023,r*.84,.012,white,Math.PI/2)
  for(let i=-3;i<=3;i++)box(x+r*.68*Math.sin(i*.65),y+r*.68*Math.cos(i*.65),z+.033,.007,r*.17,.008,dark,0,-i*.65)
  box(x+.115*r,y+.173*r,z+.04,.011,r*.93,.009,0xf33523,0,-.7)
 }
 function rail(x,y,z,w,c){
  box(x,y,z,w,.049,.043,dark)
  for(let i=-3;i<=3;i++)box(x+i*w*.117,y,z+.024,w*.061,.044,.008,c,0,-.42)
 }
 if(id==='ice_station'){
  box(.391,.889,-.566,.915,1.161,.114,0x243f60)
  for(const s of [-1,1]){
   box(.399,.42,s*.532,.867,.096,.06,blue)
   box(.399,1.282,s*.532,.867,.058,.06,steel)
  }
  for(let i=0;i<8;i++)box(.381,.56+i*.089,-.503,.762,.049,.019,0x386887)
  for(const y of [.5,.8,1.1])box(-.956,y,0,.035,.134,.95,dark)
  dial(-.294,1.188,.703,.109)
  rail(.394,.178,.72,.825,gold)
  for(const a of [-1,1])tube(a*.585,1.639,0,.234,.04,dark)
  for(const a of [-1,1])for(let i=-3;i<=3;i++)box(a*.585+.056*i,1.666,0,.017,.024,.41,steel)
  box(0,.15,0,1.94,.3,1.4,dark)
  box(-.56,.87,0,.78,1.19,1.32,0xc0e2e8)
  for(const z of [-.54,.54])for(const x of [.01,.8])tube(x,.88,z,.04,1.15,steel)
  for(let j=0;j<5;j++)box(.122+j*.133,1.36,0,.055,.157,.77,0x5994b2)
  box(0,1.53,0,1.97,.2,1.42,0x2965a4)
  for(let i=0;i<6;i++)box(-.57,.51+i*.086,.677,.56,.042,.04,dark)
  port(-.55,1.2,.69,blue)
  moving('lamp',-.56,1.52,.715,new T.BoxGeometry(.37,.08,.04),0x226655)
  moving('ice',.4,.33,0,new T.BoxGeometry(.71,.81,.82).translate(0,.405,0),0x77ddff)
 }else if(id==='bottling_line'){
  for(let j=0;j<4;j++)box(.057,.234+j*.098,-.441,1.48,.044,.036,0x20323b)
  for(const sign of [-1,1]){
   box(sign*.82,.406,-.448,.064,.502,.05,steel)
   box(sign*.75,.59,-.442,.035,.063,.024,gold)
  }
  box(-.43,1.15,-.391,.8,.754,.092,0x0e434c)
  for(let j=0;j<4;j++)tube(-.748+j*.185,1.162,-.317,.026,.713,0x65d6d3)
  for(const x of [-.694,-.221]){
   tube(x,1.331,0,.056,.213,steel)
   tube(x,1.225,0,.032,.096,dark)
  }
  for(let i=0;i<3;i++)tube(-.464,1.77+i*.044,0,.223,.041,i===1?steel:dark)
  box(-.231,.395,.436,.433,.413,.032,dark)
  dial(-.231,.458,.453,.111)
  for(let i=0;i<3;i++)tube(-.335+i*.103,.284,.459,.029,.035,[0xff7434,0x78edc6,gold][i],Math.PI/2)
  rail(.428,.739,.459,.791,gold)
  for(const a of [-1,1])tube(.822,1.048,a*.34,.02,.405,steel)
  tube(.824,1.253,0,.026,.726,steel,Math.PI/2)
  box(0,.37,0,1.8,.66,.85,0x19526b);box(0,.74,0,1.86,.13,.91,steel)
  for(const x of [-.78,.78])for(const z of [-.32,.32])box(x,.08,z,.15,.16,.15,dark)
  for(const x of [-.81,-.12])box(x,1.19,-.34,.075,.82,.08,steel)
  box(-.46,1.56,0,.92,.26,.88,0x16888e);box(-.46,1.43,0,.92,.05,.91,gold)
  tube(-.46,1.34,0,.09,.24,steel);moving('nozzle',-.46,1.19,0,new T.CylinderGeometry(.055,.042,.25,12),dark)
  for(let j=0;j<9;j++)box(.125+j*.072,.441,.43,.037,.329,.024,0x122431)
  for(const a of [-1,1])box(0,.901,a*.383,1.76,.045,.045,steel)
  box(0,.82,0,1.74,.026,.72,dark);port(-.65,.45,.46,blue)
  moving('lamp',-.47,1.56,.45,new T.BoxGeometry(.37,.08,.04),0x226655)
  for(let i=0;i<12;i++){
   const x=.04+i%4*.212,z=(Math.floor(i/4)-1)*.224
   const b=new T.Group();b.name='product'+i;root.add(b)
   for(const [a,d,h,y,c] of [[.083,.081,.22,.95,0x4ea2ca],[.034,.083,.061,1.09,0xadeaf4],[.034,.034,.034,1.14,gold],[.085,.085,.075,.95,white],[.086,.086,.018,.935,0x038d89],[.086,.086,.012,.984,0xf8a831]]){
    const m=new T.Mesh(new T.CylinderGeometry(a,d,h,10),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);b.add(m)
   }
  }
 }else if(id.startsWith('tank_')){
  const [r,h,c]=({tank_mini:[.306,.79,0x68b4cc],tank_small:[.38,1.04,white],tank_drum:[.423,1.33,blue],tank_ibc:[.475,1.1,white],tank_poly:[.72,2.4,0x46525b]})[id]
  const tier=sku.startsWith('silo')?Number(sku.at(-1)):-1
  const stripe=variant?.color||c
  if(tier===1||tier===3){
   box(0,1.14,0,1.49,2.24,1.43,tier===1?0xf9e7bd:0x234663)
   for(const a of [-1,1])for(const b of [-1,1])box(a*.75,1.14,b*.72,.104,2.28,.104,stripe)
   for(let j=0;j<(tier===1?3:7);j++)box(0,.15+j*(tier===1?1:.335),0,1.55,.069,1.46,steel)
   for(const a of [-1,1]){
    box(.5*a,1.13,.732,.067,2.19,.062,stripe)
    if(tier===3){
     tube(.825*a,1.14,0,.117,2.257,gold)
     for(const y of [.23,1.13,2.04])tube(.825*a,y,0,.135,.093,dark)
    }
   }
   box(0,2.27,0,1.64,.075,1.56,stripe)
  }else if(id==='tank_ibc'){
   box(0,.54,0,.92,.89,.92,white);box(0,.05,0,1,.1,1,dark)
   for(let j=-3;j<=3;j++)for(const a of [-1,1]){
    box(j*.15,.54,a*.475,.015,.92,.02,steel);box(a*.475,.54,j*.15,.02,.92,.015,steel)
    box(0,.54+j*.14,a*.465,.95,.018,.02,steel);box(a*.465,.54+j*.14,0,.02,.018,.95,steel)
   }
  }else{
   tube(0,h*.465,0,r,h*.93,stripe)
   if(tier===0||tier===2)for(let i=0;i<(tier?12:6);i++){
    const a=2*Math.PI*(i+.5)/(tier?12:6)
    tube(Math.sin(a)*.729,1.135,Math.cos(a)*.729,tier?.045:.025,2.19,tier?steel:dark)
   }
   if(tier===2){
    for(const y of [.39,1.6])tube(0,y,0,.82,.078,white)
    for(const y of [.45,1.66])tube(0,y,0,.819,.032,gold)
   }
   if(id==='tank_mini')for(const s of [-1,1])box(s*.3,.482,0,.089,.29,.135,dark)
   if(id==='tank_drum')for(let i=0;i<5;i++)tube(0,.39+i*.132,0,.433,.041,0x358ce9)
   for(const a of [.06,.26,.74,.94])tube(0,h*a,0,r*1.04,h*.04,a<.1||a>.9?dark:steel)
   if(id==='tank_poly')for(let j=0;j<12;j++)box(0,j*.18+.13,-.76,.39,.027,.04,steel)
  }
  // The top rim ends at .96 h. Sink the lid and its handles into it.
  const lid=id==='tank_ibc'?.985:h*.96
  tube(0,lid+.026,0,r*.39,.066,dark)
  const gaugeZ=r+(tier===2?.12:.049)
  box(0,h*.5,gaugeZ,r*.46,h*.64,.101,dark)
  const fill=moving('fill',0,h*.18,gaugeZ+.059,new T.BoxGeometry(r*.29,h*.64,.019).translate(0,h*.32,0),0x38dfe9)
  for(let i=0;i<=6;i++)box(.26*r,h*(.18+i*.105),gaugeZ+.06,r*.18,.009,.02,white)
  port(0,.16,r*.98,blue)
  for(const a of [-1,1]){box(a*r*.91,lid*.55,0,.044,lid*.89,.062,dark);box(a*r*.78,lid+.019,0,.115,.056,.21,gold)}
  if(tier!==1&&tier!==3&&id!=='tank_ibc')for(const y of [.21,.79])tube(0,h*y,0,r*1.049,.016,dark)
  for(let i=0;i<8;i++)tube(Math.sin(i*Math.PI/4)*r*.31,lid+.06,Math.cos(i*Math.PI/4)*r*.31,.012,.014,steel)
  if(id==='tank_poly')for(const a of [-1,1])tube(a*.182,1.145,-.773,.019,2.24,gold)
 }else if(id==='solar_panel'){
  tube(0,.38,0,.043,.76,steel);box(0,.04,0,.65,.08,.56,dark)
  const p=.43633
  box(0,.78,0,.96,.04,.96,steel,p)
  for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)box(i*.131,.806-j*.131*Math.sin(p),.012+j*.131*Math.cos(p),.125,.014,.125,0x102452,p)
 }else if(id.startsWith('wind_')){
  const farm=variant?Number(sku.at(-1)):-1
  const h=farm>=0?[4.4,4.9,5.3][farm]:id.endsWith('big')?4.7:2.55
  const trim=variant?.color||0xe95427
  if(farm>=0){
   for(let j=0;j<4;j++)tube(0,.55+j*.085,0,.256-j*.024,.071,trim)
   if(farm===1)add(new T.TorusGeometry(.466*h,.048,8,64),trim,0,h,.391)
   if(farm===2)for(const a of [-1,1])box(.214*a,h*.345,0,.082,h*.712,.088,steel,0,a*.134)
  }
  tube(0,.09,0,.44,.18,dark);tube(0,.4,0,.21,.6,steel)
  add(new T.CylinderGeometry(.065,.14,h,16),white,0,h/2,0)
  for(const a of [.26,.32])tube(0,h*a,0,.13,.083,0xd86030)
  box(0,h,0,.27,.25,.68,white);tube(0,h,.38,.16,.17,gold,Math.PI/2)
  const rotor=new T.Group();rotor.name='rotor';rotor.position.set(0,h,.39);root.add(rotor)
  const count=farm<0?3:[4,6,5][farm]
  for(let i=0;i<count;i++){
   const blade=new T.Group();blade.rotation.z=i*Math.PI*2/count;rotor.add(blade)
   for(const [a,b,c] of [[.22,.39,white],[.434,.038,trim]]){
    const m=new T.Mesh(new T.CylinderGeometry(.048,.107,h*b,6).scale(1,1,.28),new T.MeshStandardMaterial({color:c}))
    m.position.set(-a*.16,h*a,0);m.rotation.set(0,.32,.06);blade.add(m)
   }
  }
 }else if(id.startsWith('power_bank')){
  const c=id.endsWith('charge')?0x4bdab1:gold
  box(0,.29,0,.6,.5,.42,0x292f34);box(0,.555,0,.62,.05,.44,c)
  for(const a of [-1,1]){
   box(a*.22,.02,0,.1,.04,.4,dark);tube(a*.18,.61,.08,.035,.06,a>0?0xc22820:dark)
   box(a*.12,.63,-.08,.03,.1,.03,dark)
  }
  if(id.endsWith('charge'))for(let j=0;j<5;j++)box(0,.127+j*.073,0,.618,.031,.433,0x3c5965)
  box(0,.68,-.08,.27,.03,.03,dark);box(0,.3,.22,.48,.26,.025,0x111515)
  moving('charge',-.2,.3,.24,new T.BoxGeometry(.4,.13,.018).translate(.2,0,0),c)
 }else if(id==='hand_crank'||id.includes('pump')){
  pump(sku,root,add,box,tube,moving)
 }else if(id.startsWith('filter_')){
  const n=id.endsWith('advanced')?4:id.endsWith('auto')?3:2
  for(let j=0;j<n;j++){
   const x=.32*(j-(n-1)/2)
   for(const y of [.194,.795])tube(x,y,0,.144,.046,steel)
   for(let k=0;k<8;k++){
    const a=k*Math.PI/4
    tube(x+.125*Math.sin(a),.487,.125*Math.cos(a),.009,.533,dark)
   }
   tube(x,.769,0,.132,.052,variant?.color||[0xebb758,0x11a89a,0x4156af][n-2])
   if(variant){tube(x,.904,0,.056,.18,steel);tube(x,.998,0,.083,.05,variant.color)}
   box(x,.49,.136,.041,.405,.017,dark)
   box(x,.435,.149,.019,.275,.011,0x69f2e3)
  }
  if(variant)tube(0,.962,0,.044,1.14,variant.color,0,Math.PI/2)
  if(n===2){
   add(new T.TorusGeometry(.181,.024,8,18,Math.PI),0x93531b,0,1.137,-.047)
   dial(.193,1.074,.243,.084)
  }else if(n===3){
   box(0,.541,-.227,.859,.954,.122,0x07636c)
   dial(-.298,1.072,.244,.092)
   for(let j=0;j<4;j++)box(.271,.985+j*.048,.242,.182,.027,.039,[gold,0x2defc4,white,0x1778e6][j])
  }else{
   box(0,.647,-.249,1.335,1.171,.116,0x163267)
   for(const a of [-1,1]){
    tube(.588*a,.647,.197,.028,1.114,steel)
    dial(.463*a,1.067,.249,.096)
   }
   box(.212,1.085,.246,.246,.111,.032,dark)
   box(.21,1.085,.265,.213,.072,.014,0x51ffd3)
   box(0,1.362,0,1.385,.088,.51,blue)
  }
  if(n>2)for(let j=0;j<n-1;j++){
   const x=(j-(n-2)/2)*.32
   add(new T.TorusGeometry(.16,.024,6,16,Math.PI),n===3?gold:0x07b49f,x,1.145,0)
  }
  box(0,.07,0,n*.34,.14,.56,dark);box(0,1.08,0,n*.34,.15,.46,steel)
  for(let i=0;i<n;i++){const x=.32*(i-(n-1)/2);tube(x,.58,0,.13,.9,[white,blue,0x4db8b2,gold][i]);tube(x,.94,0,.15,.12,dark)}
  port(0,1.09,.24,blue)
  for(const a of [-1,1]){tube(a*(n*.17-.05),.59,-.18,.043,.93,steel);box(a*(n*.17-.05),.13,.16,.069,.17,.13,gold)}
  port(-.21,.141,.26,gold);port(.21,.141,.26,blue)
 }else if(id.startsWith('water_relay')){
  const stage=['water_relay_25','water_relay','water_relay_75','water_relay_100'].indexOf(id)
  for(let i=0;i<stage;i++)tube(0,.169+i*.082,0,.169,.046,gold)
  if(stage===1)for(const s of [-1,1])box(s*.164,.66,0,.044,.27,.11,dark)
  if(stage===2){
   box(0,.623,-.093,.568,.437,.193,blue)
   for(let j=0;j<4;j++)box(.204,.61+j*.05,.01,.095,.019,.018,steel)
  }
  if(stage===3){
   box(0,.143,0,.601,.119,.436,dark)
   for(const a of [-1,1])add(new T.TorusGeometry(.117,.026,6,16),gold,a*.231,.677,0)
  }
  if(stage===3)for(const a of [-1,1])tube(a*.189,.312,0,.049,.46,steel)
  tube(0,.42,0,.145,.84,[steel,0xe64637,blue,gold][['water_relay_25','water_relay','water_relay_75','water_relay_100'].indexOf(id)])
  tube(0,.06,0,.25,.12,dark);tube(0,.81,0,.19,.09,steel);port(0,.55,.18,blue)
  tube(0,.89,0,.067,.095,dark)
  for(const side of [-1,1]){tube(side*.174,.51,0,.099,.149,dark,0,Math.PI/2);tube(side*.24,.51,0,.12,.046,steel,0,Math.PI/2)}
  add(new T.TorusGeometry(.144,.021,7,18),gold,0,.946,0,Math.PI/2)
  box(0,.95,0,.28,.022,.023,gold);box(0,.95,0,.023,.022,.28,gold)
 }else if(id.startsWith('storage')){
  const w=id.endsWith('_m')?1.42:.94
  for(const a of [-1,1]){
   box(a*w*.47,.39,0,.072,.784,.85,0x284754)
   for(const b of [-1,1])for(const y of [.088,.716]){
    box(a*w*.421,y,b*.43,.122,.098,.039,steel)
    tube(a*w*.421,y,b*.453,.021,.015,dark,Math.PI/2)
   }
  }
  for(let i=-2;i<=2;i++)box(0,.799,i*.151,w*.88,.04,.143,i%2?0xa66932:0xdb9351)
  rail(0,.245,.414,w*.49,gold)
  if(w>1)for(const a of [-1,1])box(a*.301,.374,.405,.055,.777,.014,0xf6bc66,0,-a*.7)
  box(0,.38,0,w,.74,.78,0x633f25)
  for(let i=0;i<5;i++)box(0,.1+i*.141,0,w+.01,.13,.8,i%2?0xa56534:0xb77942)
  for(const x of [-w*.38,w*.38])box(x,.38,0,.076,.78,.825,dark)
  box(0,.75,0,w+.03,.065,.83,0xd19a5e)
  box(0,.61,.41,.19,.22,.036,dark);box(0,.62,.44,.112,.115,.044,gold)
  for(const x of [-1,1])for(const y of [.09,.69])box(x*w*.38,y,.42,.036,.036,.02,steel)
 }else if(id==='conveyor_bend'){
  for(let i=0;i<12;i++){
   const a=(i+.5)*Math.PI/24,x=.5*Math.cos(a)-.5,z=.5*Math.sin(a)-.5
   add(new T.BoxGeometry(.46,.18,.1).rotateY(-a),dark,x,.31,z)
   add(new T.CylinderGeometry(.041,.02,.45,10).rotateZ(-Math.PI/2).rotateY(-a),Math.abs(i)===4?gold:steel,x,.42,z)
  }
  for(const [x,z] of [[-.4,0],[0,-.4]])box(x,.15,z,.14,.3,.14,steel)
 }else{
  box(0,.31,0,.99,.18,.46,dark)
  for(const a of [-1,1]){
   box(0,.321,a*.224,.992,.123,.039,0x186c79)
   box(0,.399,a*.236,.998,.032,.029,steel)
   for(const x of [-.38,.38]){
    box(x,.04,a*.182,.16,.08,.105,dark)
    tube(x,.18,a*.182,.031,.23,gold)
   }
   rail(0,.323,a*.247,.599,gold)
   for(const x of [-.41,.41])tube(x,.331,a*.248,.031,.023,steel,Math.PI/2)
  }
  if(id==='conveyor_conduit'){
   box(0,.31,0,.46,.17,.99,dark)
   for(const a of [-1,1]){box(a*.338,.43,0,.068,.11,.98,gold);tube(0,.424,a*.368,.052,.455,steel,0,Math.PI/2)}
  }
  for(let i=-4;i<=4;i++)tube(.11*i,.42,0,.046,.45,Math.abs(i)===4?gold:steel,Math.PI/2)
  for(const x of [-.37,.37])box(x,.15,0,.09,.3,.44,steel)
 }
 if(parts.length){
  const shell=new T.Mesh(finish(mergeGeometries(parts)),paint)
  shell.castShadow=true;shell.receiveShadow=true;root.add(shell)
 }
 if(id.startsWith('filter_')||id==='bottling_line'){
  const line=id==='bottling_line',n=line?1:id.endsWith('advanced')?4:id.endsWith('auto')?3:2
  for(let i=0;i<n;i++){
   const media=new T.Mesh(new T.CylinderGeometry(.104,.104,1,16),new T.MeshStandardMaterial({color:line?0xdb9950:0x58d2bd}))
   media.name='media'+i;media.position.set(line?.75:.32*(i-(n-1)/2),.49,line?.47:0);root.add(media)
   media.scale.y=.48
  }
 }
 root.scale.setScalar(modelScale(sku))
 return root
}
