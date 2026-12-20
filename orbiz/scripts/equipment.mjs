import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
const V=(...a)=>new T.Vector3(...a),steel=0xa7b4bd,dark=0x202c37,gold=0xf5a329,white=0xe6e8df,blue=0x2865b6
const cache=new Map(),paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.65})
export function equipment(id){
 if(!cache.has(id))cache.set(id,build(id))
 const o=cache.get(id).clone()
 const fill=o.getObjectByName('fill');if(fill)fill.material=fill.material.clone()
 const lamp=o.getObjectByName('lamp');if(lamp)lamp.material=lamp.material.clone()
 return o
}
import {variants} from './expansion.mjs'
function build(id){
 const sku=id,variant=variants[id];if(variant)id=variant.base
 const root=new T.Group(),parts=[]
 function add(geo,c,x,y,z,rx=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv');geo.rotateX(rx);geo.rotateZ(rz);geo.translate(x,y,z)
  const rgb=new T.Color(variant&&(c===blue||c===gold||c===white)?variant.color:c),colors=[]
  for(let i=0;i<geo.attributes.position.count;i++)colors.push(...rgb.toArray())
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(geo)
 }
 const box=(x,y,z,w,h,d,c,rx,rz)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,rx,rz)
 const tube=(x,y,z,r,h,c,rx,rz)=>add(new T.CylinderGeometry(r,r,h,24),c,x,y,z,rx,rz)
 const port=(x,y,z,c)=>{tube(x,y,z,.082,.13,dark,Math.PI/2);tube(x,y,z+.065,.094,.035,c,Math.PI/2)}
 function moving(name,x,y,z,geo,color){
  const m=new T.Mesh(geo,new T.MeshStandardMaterial({color}));m.name=name;m.position.set(x,y,z);root.add(m);return m
 }
 if(id==='ice_station'){
  box(0,.15,0,1.94,.3,1.4,dark)
  box(-.56,.87,0,.78,1.19,1.32,0xc0e2e8)
  for(const z of [-.54,.54])for(const x of [.01,.8])tube(x,.88,z,.04,1.15,steel)
  box(0,1.53,0,1.97,.2,1.42,0x2965a4)
  for(let i=0;i<6;i++)box(-.57,.51+i*.086,.677,.56,.042,.04,dark)
  port(-.55,1.2,.69,blue)
  moving('lamp',-.56,1.52,.715,new T.BoxGeometry(.37,.08,.04),0x226655)
  moving('ice',.4,.33,0,new T.BoxGeometry(.71,.81,.82).translate(0,.405,0),0x77ddff)
 }else if(id==='bottling_line'){
  box(0,.37,0,1.8,.66,.85,0x19526b);box(0,.74,0,1.86,.13,.91,steel)
  for(const x of [-.78,.78])for(const z of [-.32,.32])box(x,.08,z,.15,.16,.15,dark)
  for(const x of [-.81,-.12])box(x,1.19,-.34,.075,.82,.08,steel)
  box(-.46,1.56,0,.92,.26,.88,0x16888e);box(-.46,1.43,0,.92,.05,.91,gold)
  tube(-.46,1.34,0,.09,.24,steel);moving('nozzle',-.46,1.19,0,new T.CylinderGeometry(.055,.042,.25,12),dark)
  box(0,.82,0,1.74,.026,.72,dark);port(-.65,.45,.46,blue)
  moving('lamp',-.47,1.56,.45,new T.BoxGeometry(.37,.08,.04),0x226655)
  for(let i=0;i<12;i++){
   const x=.04+i%4*.212,z=(Math.floor(i/4)-1)*.224
   const b=new T.Group();b.name='product'+i;root.add(b)
   for(const [a,d,h,y,c] of [[.083,.081,.22,.95,0x4ea2ca],[.034,.083,.061,1.09,0xadeaf4],[.034,.034,.034,1.14,gold],[.085,.085,.075,.95,white]]){
    const m=new T.Mesh(new T.CylinderGeometry(a,d,h,10),new T.MeshStandardMaterial({color:c}));m.position.set(x,y,z);b.add(m)
   }
  }
 }else if(id.startsWith('tank_')){
  const [r,h,c]=({tank_mini:[.306,.79,0x68b4cc],tank_small:[.38,1.04,white],tank_drum:[.423,1.33,blue],tank_ibc:[.475,1.1,white],tank_poly:[.72,2.4,0x46525b]})[id]
  if(id==='tank_ibc'){
   box(0,.54,0,.92,.89,.92,white);box(0,.05,0,1,.1,1,dark)
   for(let j=-3;j<=3;j++)for(const a of [-1,1]){
    box(j*.15,.54,a*.475,.015,.92,.02,steel);box(a*.475,.54,j*.15,.02,.92,.015,steel)
    box(0,.54+j*.14,a*.465,.95,.018,.02,steel);box(a*.465,.54+j*.14,0,.02,.018,.95,steel)
   }
  }else{
   tube(0,h*.465,0,r,h*.93,c)
   for(const a of [.06,.26,.74,.94])tube(0,h*a,0,r*1.04,h*.04,a<.1||a>.9?dark:steel)
   if(id==='tank_poly')for(let j=0;j<12;j++)box(0,j*.18+.13,-.76,.39,.027,.04,steel)
  }
  // The top rim ends at .96 h. Sink the lid and its handles into it.
  const lid=id==='tank_ibc'?.985:h*.96
  tube(0,lid+.026,0,r*.39,.066,dark)
  box(0,h*.5,r+.014,r*.46,h*.64,.025,dark)
  const fill=moving('fill',0,h*.18,r+.032,new T.BoxGeometry(r*.29,h*.64,.019).translate(0,h*.32,0),0x38dfe9)
  for(let i=0;i<=6;i++)box(.26*r,h*(.18+i*.105),r+.028,r*.18,.009,.02,white)
  port(0,.16,r*.98,blue)
  for(const a of [-1,1]){box(a*r*.91,lid*.55,0,.044,lid*.89,.062,dark);box(a*r*.78,lid+.019,0,.115,.056,.21,gold)}
  for(const y of [.23,.76])tube(0,h*y,0,r*1.049,.016,dark)
 }else if(id==='solar_panel'){
  tube(0,.38,0,.043,.76,steel);box(0,.04,0,.65,.08,.56,dark)
  const p=.43633
  box(0,.78,0,.96,.04,.96,steel,p)
  for(let j=-3;j<=3;j++)for(let i=-3;i<=3;i++)box(i*.131,.806-j*.131*Math.sin(p),.012+j*.131*Math.cos(p),.125,.014,.125,0x102452,p)
 }else if(id.startsWith('wind_')){
  const h=id.endsWith('big')?4.7:2.55
  tube(0,.09,0,.44,.18,dark);tube(0,.4,0,.21,.6,steel)
  add(new T.CylinderGeometry(.065,.14,h,16),white,0,h/2,0)
  for(const a of [.26,.32])tube(0,h*a,0,.13,.083,0xd86030)
  box(0,h,0,.27,.25,.68,white);tube(0,h,.38,.16,.17,gold,Math.PI/2)
  const rotor=new T.Group();rotor.name='rotor';rotor.position.set(0,h,.39);root.add(rotor)
  for(let i=0;i<3;i++){
   const blade=new T.Group();blade.rotation.z=i*Math.PI*2/3;rotor.add(blade)
   for(const [a,b,c] of [[.22,.39,white],[.434,.038,0xd75331]]){
    const m=new T.Mesh(new T.BoxGeometry(.128,h*b,.038),new T.MeshStandardMaterial({color:c}))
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
  box(0,.68,-.08,.27,.03,.03,dark);box(0,.3,.22,.48,.26,.025,0x111515)
  moving('charge',-.2,.3,.24,new T.BoxGeometry(.4,.13,.018).translate(.2,0,0),c)
 }else if(id==='hand_crank'||id.startsWith('hand_pump')){
  const r=id==='hand_pump'?.115:.17
  tube(0,.06,0,.29,.12,dark);tube(0,.5,0,r,.87,id.endsWith('heavy')?gold:0x25736e)
  for(const y of [.15,.78,.92])tube(0,y,0,r+.025,.053,steel)
  const outlet=new T.Object3D();outlet.name='outlet';outlet.position.set(0,.62,r+.16);root.add(outlet)
  port(0,.62,r,blue)
  tube(0,.62,r+.077,.064,.13,steel,Math.PI/2)
  tube(0,.62,r+.148,.053,.02,dark,Math.PI/2)
  tube(0,.33,0,r+.01,.031,gold)
  for(const side of [-1,1])box(side*.074,.94,0,.039,.19,.16,steel)
  moving('lever',0,.93,0,new T.BoxGeometry(id==='hand_pump'?.63:1.28,.062,.07).translate(id==='hand_pump'?.035:.14,0,0),gold)
 }else if(id.includes('pump')){
  const [w,h,d,c]=({auto_pump:[1.5,1.5,.7,0x398c59],pump_submersible:[1.7,1.9,.8,0x3474cc],pump_diesel:[1.6,.9,1.2,0xd99a1c],pump_industrial:[1.8,1.1,1.6,0xc33626],pump_siphon:[2.8,.6,2.8,0x626568]})[id]
  box(0,.08,0,w,.16,d,dark)
  for(const a of [-1,1]){
   const x=a*w*.25,r=Math.min(d*.29,h*.28)
   tube(x,.16+(h-.16)/2,0,r,h-.16,c)
   for(let i=0;i<7;i++)tube(x,.18+(h-.2)*i/6,0,r+.021,.028,i===0||i===6?dark:steel)
   port(x,.3,r,a>0?blue:gold)
   if(a>0){
    tube(x,.3,r+.105,.082,.16,steel,Math.PI/2)
    tube(x,.3,r+.188,.062,.015,dark,Math.PI/2)
    const nozzle=new T.Object3D();nozzle.name='outlet';nozzle.position.set(x,.3,r+.2);root.add(nozzle)
   }
  }
  box(0,h*.58,0,.25,.34,.28,dark);moving('lamp',0,h*.6,.15,new T.BoxGeometry(.14,.08,.035),0x275144)
 }else if(id.startsWith('filter_')){
  const n=id.endsWith('advanced')?4:id.endsWith('auto')?3:2
  box(0,.07,0,n*.34,.14,.56,dark);box(0,1.08,0,n*.34,.15,.46,steel)
  for(let i=0;i<n;i++){const x=.32*(i-(n-1)/2);tube(x,.58,0,.13,.9,[white,blue,0x4db8b2,gold][i]);tube(x,.94,0,.15,.12,dark)}
  port(0,1.09,.24,blue)
  for(const a of [-1,1]){tube(a*(n*.17-.05),.59,-.18,.043,.93,steel);box(a*(n*.17-.05),.13,.16,.069,.17,.13,gold)}
  port(-.21,.141,.26,gold);port(.21,.141,.26,blue)
 }else if(id.startsWith('water_relay')){
  tube(0,.42,0,.145,.84,[steel,0xe64637,blue,gold][['water_relay_25','water_relay','water_relay_75','water_relay_100'].indexOf(id)])
  tube(0,.06,0,.25,.12,dark);tube(0,.81,0,.19,.09,steel);port(0,.55,.18,blue)
  tube(0,.89,0,.067,.095,dark)
  for(const side of [-1,1]){tube(side*.174,.51,0,.099,.149,dark,0,Math.PI/2);tube(side*.24,.51,0,.12,.046,steel,0,Math.PI/2)}
  add(new T.TorusGeometry(.144,.021,7,18),gold,0,.946,0,Math.PI/2)
  box(0,.95,0,.28,.022,.023,gold);box(0,.95,0,.023,.022,.28,gold)
 }else if(id.startsWith('storage')){
  const w=id.endsWith('_m')?1.42:.94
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
   add(new T.CylinderGeometry(.041,.02,.45,10).rotateZ(-Math.PI/2).rotateY(-a),i%3?steel:gold,x,.42,z)
  }
  for(const [x,z] of [[-.4,0],[0,-.4]])box(x,.15,z,.14,.3,.14,steel)
 }else{
  box(0,.31,0,.99,.18,.46,dark)
  if(id==='conveyor_conduit'){
   box(0,.31,0,.46,.17,.99,dark)
   for(const a of [-1,1]){box(a*.338,.43,0,.068,.11,.98,gold);tube(0,.424,a*.368,.052,.455,steel,0,Math.PI/2)}
  }
  for(let i=-4;i<=4;i++)tube(.11*i,.42,0,.046,.45,i%3?steel:gold,Math.PI/2)
  for(const x of [-.37,.37])box(x,.15,0,.09,.3,.44,steel)
 }
 if(variant&&id.includes('pump')){
  const n=1+(Number(sku.at(-1))||0)%5
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*.22
   tube(x,.54,-.22,.095,.84,variant.color)
   tube(x,.97,-.22,.108,.07,steel)
  }
  box(0,.66,-.28,.25+n*.22,.08,.28,dark)
 }
 if(id==='hand_pump_heavy')for(const s of [-1,1])tube(.22*s,.42,0,.075,.68,variant?.color||gold)
 if(id==='pump_siphon')for(const s of [-1,1])add(new T.TorusGeometry(.35,.08,8,22,Math.PI),steel,.62*s,.61,0)
 if(parts.length)root.add(new T.Mesh(mergeGeometries(parts),paint))
 if(id.includes("pump"))root.scale.setScalar(id.includes("hand")?.8:.64)
 return root
}
