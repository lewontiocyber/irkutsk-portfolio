import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const V=(...a)=>new T.Vector3(...a)
const cube=new T.BoxGeometry(),sphere=new T.SphereGeometry(1,14,10),tube=new T.CylinderGeometry(.5,.5,1,16),mats=new Map()
export function group(p,x=0,y=0,z=0){const g=new T.Group();p.add(g);g.position.set(x,y,z);return g}
function part(p,geo,c,x,y,z,w,h,d){
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c,roughness:.72}))
 let o=new T.Mesh(geo,mats.get(c));o.position.set(x,y,z);o.scale.set(w,h,d);p.add(o);o.castShadow=o.receiveShadow=true;return o
}
export const box=(p,c,...a)=>part(p,cube,c,...a),cyl=(p,c,x,y,z,w,h)=>part(p,tube,c,x,y,z,w,h,w),ball=(p,c,...a)=>part(p,sphere,c,...a)
const ink='#1c293c',glass='#24445d',cream='#fff0cc',yellow='#ffbd30',scarlet='#ff5832'
const paint=new T.MeshStandardMaterial({vertexColors:true,roughness:.75})
export function bake(g){
 const geos=[]
 g.updateMatrixWorld(true)
 const inv=g.matrixWorld.clone().invert()
 g.traverse(o=>{
  if(!o.isMesh)return
  let geo=o.geometry.index?o.geometry.toNonIndexed():o.geometry.clone()
  geo.applyMatrix4(inv.clone().multiply(o.matrixWorld))
  const n=geo.attributes.position.count,colors=new Float32Array(n*3)
  for(let i=0;i<n;i++)o.material.color.toArray(colors,3*i)
  geo.setAttribute('color',new T.BufferAttribute(colors,3));geo.deleteAttribute('uv');geos.push(geo)
 })
 if(!geos.length)return
 const m=new T.Mesh(mergeGeometries(geos),paint);g.clear();g.add(m);m.castShadow=m.receiveShadow=true
 geos.forEach(o=>o.dispose())
}
function label(p,text,x,y,z,w,h,base='#133849',color='#fff7e4'){
 const c=document.createElement('canvas');c.width=768;c.height=144
 const ctx=c.getContext('2d');ctx.fillStyle=base;ctx.fillRect(0,0,768,144)
 ctx.fillStyle=color;ctx.font='900 88px Arial';ctx.textAlign='center';ctx.fillText(text,384,106,710)
 const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map}));m.position.set(x,y,z);p.add(m);return m
}
export function quad(p,color,kind=1,levels=[0,0,0]){
 kind=[0,4,1,5,2,6,3,7][kind]
 const g=group(p),spins=[]
 const [speed,brakes,income]=levels
 if(kind===0)ball(g,color,0,.25,0,.312,.18,.32)
 if(kind===2)box(g,color,0,.21,0,.75,.22,.85)
 if(kind===3)for(let i=0;i<5;i++)cyl(g,yellow,(i-2)*.092,.37+Math.abs(i-2)*.022,0,.075,i%2?.21:.35)
 for(let s of [-1,1]){
  if(kind===4)ball(g,color,s*.21,.19,.12,.17,.19,.44)
  if(kind===5)box(g,color,s*.34,.21,.08,.14,.12,1.04).rotation.y=-s*.48
  if(kind===6)for(let k=0;k<3;k++)box(g,color,s*(.29+k*.055),.21+k*.035,.28,.09,.16,.53-k*.1).rotation.x=.38
  if(kind===7){box(g,color,s*.32,.23,0,.24,.18,.96);box(g,cream,s*.32,.33,0,.08,.03,.87)}
  if(kind===1||kind===3)box(g,color,s*.33,.19,.3,.085,.38,.38).rotation.z=-s*.51
  if(kind>=2)box(g,kind===3?scarlet:color,s*.63,.04,0,.19,.16,1.35)
  for(let i=0;i<speed;i++)box(g,'#1af6fc',s*(.28+i*.035),.16+i*.04,.39,.062,.105,.23)
  for(let i=0;i<income;i++)box(g,yellow,s*(.064+i*.05),.29,-.342,.037,.062,.186)
  for(let z of [-1,1]){
   if(brakes||kind===7||kind===4||kind===0||kind===2){
    let ring=meshRing(.432,.018+brakes*.004,brakes?'#48fbce':color)
    ring.position.set(s*.63,.147,z*.63);ring.rotation.x=1.57;g.add(ring)
   }
  }
 }
 for(let i=0;i<income;i++)box(g,yellow,(i-2)*.084,.144,.425,.048,.095,.044)
 box(g,ink,0,0,0,.49,.25,.78)
 box(g,color,0,.13,.025,.52,.11,.73)
 box(g,'#263448',0,.23,.07,.29,.135,.52)
 for(let z of [-.09,.22])box(g,'#546270',0,.24,z,.307,.14,.045)
 box(g,glass,0,.04,-.42,.34,.26,.18)
 for(let [r,c,z] of [[.23,ink,-.53],[.165,'#41dbed',-.55],[.115,glass,-.57]])cyl(g,c,0,.05,z,r,.04).rotation.x=Math.PI/2
 for(let x of [-1,1]){
  box(g,'#47ffda',x*.13,.008,.406,.19,.072,.022)
  box(g,ink,x*.16,.295,.324,.025,.32,.025).rotation.z=-x*.36
  cyl(g,scarlet,x*.218,.46,.324,.062,.047)
  for(let z of [-1,1]){
   box(g,ink,x*.34,0,z*.34,.132,.096,.93).rotation.y=x*z*.78
   cyl(g,color,x*.63,.04,z*.63,.218,.2);cyl(g,ink,x*.63,-.123,z*.63,.14,.15)
   const rotor=group(p,x*.63,.171,z*.63);spins.push(rotor)
   for(let j=0;j<3;j++){
    const blade=group(rotor);blade.rotation.y=j*2*Math.PI/3
    box(blade,'#233348',.182,0,0,.37,.025,.082).rotation.x=.25
    box(blade,cream,.365,0,0,.06,.022,.079)
   }
   cyl(rotor,'#92a2a4',0,.02,0,.09,.06);bake(rotor)
  }
 }
 bake(g);return spins
}
export function person(p,color,pilot){
 const g=group(p,0,-.9,0),skin=pilot?'#d18b66':'#e2a37d'
 ball(g,color,0,1,0,.3,.43,.207)
 cyl(g,skin,0,1.49,0,.43,.39)
 ball(g,ink,0,1.68,0,.235,.135,.232)
 if(pilot){
  box(g,ink,0,1.55,-.17,.49,.183,.16);box(g,'#57d5cb',0,1.55,-.26,.34,.09,.024)
  box(g,ink,0,1.07,.203,.39,.57,.194)
  box(g,ink,0,1,-.38,.39,.12,.19)
  for(let x of [-1,1])box(g,yellow,x*.135,1.15,-.167,.055,.35,.049)
 }else box(g,color,0,1.675,-.168,.41,.054,.31)
 const limbs=[]
 for(let i of [-1,1]){
  let leg=group(g,i*.14,.75),arm=group(g,i*.31,1.23)
  cyl(leg,ink,0,-.31,0,.22,.657);box(leg,cream,0,-.657,-.047,.236,.153,.32)
  cyl(arm,color,0,-.17,0,.181,.421);ball(arm,skin,0,-.44,0,.094,.145,.096)
  arm.rotation.x=pilot?.83:0;arm.rotation.z=-i*(pilot?.36:.07)
  limbs.push([leg,arm,i])
 }
 return t=>{for(let [leg,arm,i] of limbs){if(pilot){leg.rotation.x=1.19;continue}leg.rotation.x=i*Math.sin(t)*.43;if(!pilot)arm.rotation.x=-leg.rotation.x}}
}
export function model(g,b,i){
 let {w,h,d,color:c}=b
 const n={house:'Дом',small:'Макет · Дом',car:'Авто',toy:'Танк',tower:'Башня',hall:'Ангар'}[b.prefab]||''
 if(n.includes('Авто')){
  box(g,c,0,-.19,0,w,.74,d);box(g,glass,0,.375,.16,w*.88,.58,d*.57)
  box(g,c,0,.73,.16,w*.89,.14,d*.56)
  for(let a of [-1,1]){
   box(g,c,a*w*.44,.4,.19,.08,.56,.11)
   box(g,cream,a*.74,-.08,d*.5,.53,.2,.043)
   box(g,scarlet,a*.74,-.08,-d*.5,.5,.21,.043)
   for(let z of [-1,1]){
    cyl(g,ink,a*w*.45,-.5,z*d*.31,.73,.31).rotation.z=Math.PI/2
    cyl(g,'#bfd0ce',a*w*.517,-.5,z*d*.31,.39,.067).rotation.z=Math.PI/2
   }
  }
  box(g,ink,0,-.31,d*.505,1.06,.22,.07)
 }else if(n.includes('Танк')){
  box(g,c,0,-.22,0,w*.84,.97,d*.89)
  for(let a of [-1,1]){
   box(g,ink,a*1.35,-.65,0,.76,.93,d)
   for(let z=-1.65;z<1.8;z+=.82)cyl(g,yellow,a*1.743,-.64,z,.64,.094).rotation.z=1.57
   box(g,yellow,a*1.39,-.07,0,.79,.19,d)
   ball(g,cream,a*.37,.55,.92,.21,.21,.11);ball(g,ink,a*.37,.57,1.01,.087,.103,.057)
  }
  cyl(g,c,0,.54,0,2,.81);cyl(g,yellow,0,1,0,1.28,.21);ball(g,scarlet,0,1.18,0,.22,.125,.22)
 }else if(n.startsWith('Башня')){
  cyl(g,c,0,0,0,w,h);for(let y of [-7,6,9,11])cyl(g,scarlet,0,y,0,w+.12,1.36)
 }else if(n.startsWith('Ангар')){
  box(g,c,0,0,0,w,h,d)
  for(let j=-5;j<=5;j++)box(g,ink,j,h*.06,d/2+.03,.09,h*.82,.1)
  box(g,glass,0,-.89,d/2+.12,7,6,.22);box(g,yellow,0,2.4,d/2+.14,8,.35,.41)
  for(let y=-3;y<2;y+=.69)box(g,'#557288',0,y,d/2+.24,6.9,.068,.04)
  box(g,ink,0,h*.48,0,w+.36,.34,d+.39)
 }else if(n.includes('Дом')){
  const floors=Math.floor(h/3)
  if(!n.startsWith('Макет')){
   if(i%3===0){
    for(let a of [-1,1])for(let q of [-1,1])box(g,ink,a*1.1,h*.5+1,q*1.1,.19,2,.19)
    cyl(g,'#b77242',0,h*.5+2.7,0,3.35,2.86)
    for(let y of [1.6,3.79])cyl(g,ink,0,h*.5+y,0,3.47,.15)
    cyl(g,cream,0,h*.5+4.19,0,3.68,.22)
   }else if(i%3===1){
    for(let j=0;j<4;j++)box(g,glass,-w*.31,h*.5+.51,j*2.15-3,3.6,.2,1.91).rotation.x=.25
    for(let a of [-1,1])box(g,cream,a*w*.44,0,d*.5+.09,.48,h,.42)
   }else{
    for(let a of [-1,1])box(g,'#bb5d43',a*w*.25,h*.5+1.18,0,w*.57,.32,d+.42).rotation.z=-a*.3
   }
  }
  box(g,c,0,0,0,w,h,d);box(g,cream,0,h/2,0,w+.25,.32,d+.25)
  box(g,'#546778',w*.21,h/2+.42,.36,2,.8,2)
  for(let a of [-1,1])for(let f=0;f<floors;f++){
   let y=-h/2+1.54+f*3
   for(let x=-w/2+1.56;x<w/2-.65;x+=2.63){
    box(g,glass,x,y,a*(d/2+.036),1.69,1.71,.12)
    box(g,'#83adc1',x,y+.46,a*(d/2+.114),1.5,.51,.054)
    if(i%2)box(g,cream,x,y-.92,a*(d/2+.23),2,.15,.57)
   }
   for(let z=-d/2+1.8;z<d/2-1;z+=3)box(g,glass,a*(w/2+.04),y,z,.13,1.61,1.88)
   if(i%3===0)box(g,cream,0,y+1.18,a*(d/2+.064),w,.2,.24)
  }
  box(g,ink,0,-h/2+1.24,d/2+.13,1.99,2.51,.19)
  box(g,i%2?scarlet:yellow,0,-h/2+2.68,d/2+.32,4,.21,1)
 }else box(g,c,0,0,0,w,h,d)
}
export function streets(scene,blocks){
 const g=group(scene)
 function separate(index,x,y,z,w,h,d,name){
  const root=group(scene,x,y,z)
  for(const part of g.children.slice(index)){root.add(part);part.position.sub(root.position)}
  blocks.push({x,y,z,w,h,d,root,name,parts:root.children.slice()});bake(root)
 }
 box(g,'#5295ad',0,-2.5,0,490,2,490)
 for(let a of [-1,1]){
  box(g,'#bbc7bd',0,-1.15,a*92,178,2.1,4)
  box(g,'#bbc7bd',a*86,-1.15,0,4,2.1,182)
  for(let j=0;j<4;j++){
   let x=a*(12+j*4.2)
   box(g,'#d7c096',x,.04,35,3.8,.11,14)
  }
  for(let z of [29,41]){
   for(let x of [35,45]){
    const start=g.children.length;box(g,'#9b5b3e',a*x,.52,z,3,.18,.72)
    box(g,'#9b5b3e',a*x,.94,z+.35,3,.62,.12)
    for(let b of [-1,1])box(g,ink,a*x+b,.26,z,.11,.52,.62);separate(start,a*x,.52,z,3,1,.75,'Скамья')
   }
  }
  const start=g.children.length;cyl(g,'#b1c6bb',a*40,.21,35,6.6,.46)
  cyl(g,'#4babca',a*40,.48,35,6,.12)
  cyl(g,cream,a*40,.95,35,1.3,1.04)
  cyl(g,'#4babca',a*40,1.51,35,2.6,.23);separate(start,a*40,.8,35,6.6,1.6,6.6,"Фонтан")
  for(let j=0;j<6;j++){
   const start=g.children.length,x=a*(36+j*5.7),z=-37
   box(g,j%2?'#bd5939':'#32627d',x,1.52,z,5.4,3,7)
   for(let c=0;c<8;c++)box(g,ink,x-2.42+c*.685,1.52,z+3.51,.072,2.77,.07)
   separate(start,x,1.52,z,5.4,3,7,'Контейнер')
  }
 }
 box(g,'#78987d',0,-.23,0,177,.4,188)
 for(let z of [18,49,-10])box(g,'#566074',0,-.034,z,166,.08,10)
 for(let x of [-30,30,0]){
  box(g,'#545d70',x,-.017,29,12,.06,104)
  for(let z=-4;z<80;z+=6)for(let dx of [-5,5])box(g,cream,x+dx,.024,z,.146,.018,3)
 }
 for(let z of [11,25,42,56])for(let x=-4;x<5;x++)box(g,cream,x,.026,z,.52,.015,2)
 box(g,'#4e5867',0,-.01,-42,46,.086,60)
 for(let x of [-22,22])for(let z=-70;z<-12;z+=3)box(g,yellow,x,.044,z,.44,.02,1.81)
 for(let z of [-12,-71])for(let x=-22;x<23;x+=3)box(g,yellow,x,.046,z,1.78,.02,.45)
 for(let z of [-7,-2,3,8])for(let x of [-1,1])box(g,'#3debd2',x*.77,.04,z,.36,.025,2.38).rotation.y=x*.83
 for(let x of [-4,4])box(g,yellow,x,.16,16,.21,.29,5)
 for(const s of [-1,1]){
  for(const z of [-5,3,9,29,39,59]){
   const x=s*5.82,start=g.children.length
   cyl(g,ink,x,1.76,z,.17,3.52)
   box(g,'#ffec99',x,3.65,z,.59,.56,.59)
   box(g,ink,x,4,z,.7,.14,.7)
   separate(start,x,2,z,.68,4,.68,'Фонарь')
  }
  for(const z of [-14,-21,-28,-35,-42]){
   const x=s*20,start=g.children.length
   box(g,'#f7762a',x,.8,z,.28,.53,3.8)
   for(let j=-1;j<=1;j++)box(g,cream,x,.8,z+j*1.25,.3,.54,.48)
   for(const a of [-1,1])box(g,ink,x,.3,z+a*1.5,.28,.6,.28)
   separate(start,x,.55,z,.31,1.1,3.8,'Ограждение')
  }
 }
 for(let i=0;i<80;i++){
  const x=(i%2?1:-1)*(8+Math.floor(i/2)%4*14.35),z=-5+Math.floor(i/8)*8.55
  if(Math.abs(z-18)<4||Math.abs(z-49)<4)continue
  const start=g.children.length
  cyl(g,'#735747',x,1.15,z,.34,2.32)
  part(g,new T.DodecahedronGeometry(1),i%3?'#388765':'#8fa843',x,3.13,z,1.47,1.65+i%3*.38,1.42);separate(start,x,2.34,z,1.5,4.7,1.5,"Дерево")
 }
 for(let i=0;i<48;i++){
  let a=i*2.4,h=8+(i*7)%27
  let x=Math.sin(a)*141,z=Math.cos(a)*141
  box(g,i%3?'#889baa':'#a7a5a6',x,h/2-2,z,12,h,14)
  box(g,'#576576',x,-2,z,29,3,29)
  for(let y=2;y<h-2;y+=3)box(g,'#546478',x,y,z,12.09,1.14,14.09)
  if(i%3===0)box(g,'#71808c',x,h-1,z,7,3,9)
 }

 label(scene,'ПОЛИГОН',0,.052,-16,11,2.2,'#26374a','#ffcb4e').rotation.x=-Math.PI/2

 bake(g)
}

export function apartment(scene,blocks){
 const room=group(scene)
 function wall(c,x,y,z,w,h,d){
  box(room,c,x,y,z,w,h,d);blocks.push({x,y,z,w,h,d,root:{position:V(x,y,z)}})
 }
 const oak='#ae6543',white='#ffefd2',blue='#16344c',aqua='#30cbd6'
 wall(blue,0,4.42,19.5,10.96,8.84,10.99)
 for(let z of [16,19,22])for(let y of [2,5.6])for(let sign of [-1,1])box(room,aqua,5.5*sign,y,z,.1,1.9,1.7)
 wall('#405679',0,11.38,25,11,4.8,.22)
 wall('#465d80',0,13.85,19.5,11,.22,11)
 for(let sign of [-1,1]){
  wall('#56678b',5.49*sign,11.38,19.5,.22,4.8,11)
  wall('#465d80',4.26*sign,11.38,14,2.52,4.8,.25)
  box(room,aqua,3*sign,11.36,14.18,.086,4.5,.08)
  for(let j=0;j<7;j++)box(room,'#163a58',sign*(3.25+j*.31),11.38,14.28,.24,4.57,.22)
 }
 wall(blue,0,9.37,14,6,.74,.3)
 wall(blue,0,13.46,14,6,.62,.3)
 box(room,white,0,9.78,14,6.1,.14,.72)
 for(let j=0;j<22;j++)box(room,j%2?'#b57b59':'#c28661',0,9.008,14.25+j*.5,10.9,.012,.49)
 wall(oak,-2.1,9.85,18.86,3.8,.14,1.4)
 for(let x of [-3.78,-.44])box(room,blue,x,9.4,18.81,.12,.8,1.22)
 box(room,ink,-1.92,10.5,18.54,1.85,1.11,.12)
 box(room,aqua,-1.92,10.51,18.612,1.77,1,.026)
 box(room,ink,-1.92,9.97,19.24,1.06,.062,.36)
 box(room,ink,-3.39,10.39,18.9,.56,.96,.85)
 for(let i=0;i<2;i++)cyl(room,aqua,-3.39,10.2+i*.39,19.34,.329,.046).rotation.x=1.57
 box(room,'#0e6371',-1.92,9.47,20,.89,.16,.9)
 box(room,'#0e6371',-1.92,9.88,20.44,.88,1.05,.17)
 cyl(room,ink,-1.92,9.24,20,.16,.47)
 wall(oak,3.79,9.32,20.46,2.66,.61,4.55)
 box(room,white,3.79,9.75,20.46,2.64,.34,4.48)
 box(room,'#387bc5',3.79,9.95,19.85,2.69,.2,3.34)
 for(let x of [3.19,4.39])box(room,white,x,10,22,1.1,.28,.74)
 box(room,yellow,3.79,10.07,18.88,2.71,.04,.32)
 box(room,'#287882',0,9.04,21.6,4.22,.04,3.36)
 for(let i=0;i<3;i++)box(room,white,0,9.07,20.5+i*.22,4,.02,.061)
 box(room,blue,-4.8,10.44,16,1.29,2.88,2)
 for(let j=0;j<5;j++)box(room,oak,-4.78,9.2+j*.59,16,1.42,.09,2.1)
 bake(room)
 label(scene,'ORBIZ   /   ONLINE',-1.92,10.5,18.632,1.69,.33,blue,'#73ffe2')
 label(scene,'STUDIO  07',4.16,11.35,14.44,2.24,.5)
 const lamp=new T.PointLight(0xffcd93,43,10);lamp.position.set(1,12.6,19.7);scene.add(lamp)
 const led=new T.PointLight(0x55ccff,16,6);led.position.set(-2,11.5,19);scene.add(led)
}

const rings=new Map()
function meshRing(r,t,c){
 if(!rings.has(t))rings.set(t,new T.TorusGeometry(r,t,6,28))
 if(!mats.has(c))mats.set(c,new T.MeshStandardMaterial({color:c}))
 return new T.Mesh(rings.get(t),mats.get(c))
}
export function residence(scene){
 const zones=[group(scene),group(scene),group(scene)]
 for(let s of [-1,1]){
  const lamp=new T.PointLight(s>0?0xff30b0:0x00eaff,25,7)
  lamp.position.set(s*4,11,20);zones[0].add(lamp)
  for(let y of [9.18,13.58])box(zones[0],s>0?'#ff3aa8':'#33ebff',5.31*s,y,19.5,.1,.132,10.6)
  box(zones[0],'#bd68ff',s*2.7,13.55,14.48,5.4,.15,.15)
  const screen=group(zones[1],-1.92+s*1.41,10.55,18.79);screen.rotation.y=-s*.42
  box(screen,ink,0,0,0,.92,1.43,.123);box(screen,s>0?'#ff489b':'#22d6ff',0,0,.07,.82,1.29,.033)
  for(let j=0;j<6;j++)box(screen,cream,-.08,.43-j*.12,.094,.36+j%3*.1,.024,.01)
  box(zones[1],ink,-1.92+s*1.12,10.08,19.32,.27,.39,.24)
  cyl(zones[1],yellow,-1.92+s*1.12,10.08,19.46,.17,.041).rotation.x=1.57
  for(let j=0;j<4;j++)box(zones[2],yellow,s*(3.25+j*.55),11.35,14.56,.082,4.35,.09)
 }
 box(zones[2],'#6b33bf',0,9.087,21.6,4.32,.02,3.54)
 for(let x of [-2,2])box(zones[2],yellow,x,9.11,21.6,.098,.02,3.4)
 box(zones[2],'#702cc5',3.79,10.135,19.87,2.7,.126,3.39)
 box(zones[2],yellow,3.79,10.21,19,2.71,.04,.32)
 cyl(zones[2],ink,1.95,9.62,16,1,1.22)
 cyl(zones[2],yellow,1.95,10.54,16,.22,.77)
 ball(zones[2],yellow,1.95,11,16,.54,.42,.54)
 return level=>zones.forEach((g,i)=>g.visible=i<level)
}