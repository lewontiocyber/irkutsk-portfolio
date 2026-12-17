import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const V=(...a)=>new T.Vector3(...a)
const iron=0x30414b,rubber=0x16242e,red=0xc44426,paint=0xe49328,teal=0x127a80,ivory=0xf5ebce,chrome=0x9fb7ba
export const port=(u,side)=>V(u.x+side*.84*Math.cos(u.r),u.y+.78,u.z-side*.84*Math.sin(u.r))
export function factory(){
 const stock=new Map()
 const mat=new T.MeshStandardMaterial({vertexColors:true,metalness:.09,roughness:.79})
 mat.onBeforeCompile=s=>{
  s.vertexShader='varying vec3 localPos;\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalPos=position;')
  s.fragmentShader='varying vec3 localPos;\n'+s.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float wear=fract(sin(dot(floor(localPos*vec3(32.,136.,52.)),vec3(75.16,4.92,21.13)))*7684.7);
    diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.31,.28,.22),smoothstep(.99,1.,wear)*.16);
    diffuseColor.rgb*=.78+.22*smoothstep(.0,.32,localPos.y);
  `)
 }
 function model(kind){
  if(stock.has(kind))return stock.get(kind).clone()
  const g=new T.Group,parts=[]
  function part(geo,c,x,y,z,rz=0,rx=0){
   geo.rotateZ(rz);geo.rotateX(rx);geo.translate(x,y,z)
   const colors=[],v=geo.attributes.position
   for(let j=0;j<v.count;j++){
    const tint=.985+.015*Math.sin(j*71.25+geo.id);colors.push(...new T.Color(c).multiplyScalar(tint).toArray())
   }
   geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(geo.index?geo.toNonIndexed():geo);if(geo.index)geo.dispose()
  }
  const box=(c,x,y,z,a,b,d,r=0)=>part(new T.BoxGeometry(a,b,d),c,x,y,z,r)
  const cyl=(c,x,y,z,r,l,a=0,b=0,k=r)=>part(new T.CylinderGeometry(k,r,l,16),c,x,y,z,a,b)
  const ring=(c,x,y,z,r,t,a=0)=>part(new T.TorusGeometry(r,t,6,24),c,x,y,z,0,a)
  const moving=(name,geo,c,x,y,z)=>{const a=new T.Mesh(geo,new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.3}));a.name=name;a.position.set(x,y,z);g.add(a);return a}
  const pi=Math.PI/2
  if(['hand','motor','tank','gen','filter','sale'].includes(kind)){
   for(const z of [-.47,.47])box(rubber,0,.07,z,1.56,.14,.15)
   box(iron,0,.18,0,1.48,.13,1.1)
   if(kind!=='gen')for(const s of [-1,1]){
    if(s>0&&kind==='sale')continue
    cyl(iron,s*.62,.78,0,.11,.44,pi);cyl(s>0?paint:teal,s*.8,.78,0,.18,.09,pi);cyl(rubber,s*.86,.78,0,.08,.04,pi)
   }
  }
  switch(kind){
   case 'bottle':{
    cyl(teal,0,.022,0,.122,.044)
    const shell=new T.Mesh(new T.LatheGeometry([[.12,.04],[.133,.06],[.133,.365],[.125,.395],[.062,.45],[.062,.509]].map(p=>new T.Vector2(...p)),32),new T.MeshStandardMaterial({color:0x78eee3,transparent:true,opacity:.36,side:T.DoubleSide,roughness:.22,depthWrite:false}))
    shell.renderOrder=2;g.add(shell)
    for(const h of [.075,.095,.33,.35])ring(teal,0,h,0,.133,.005,pi)
    for(const h of [.47,.49,.51])ring(h===.47?paint:teal,0,h,0,.064,.007,pi)
    part(new T.CylinderGeometry(.136,.136,.092,32,1,true),ivory,0,.214,0)
    ring(paint,0,.26,0,.136,.008,pi)
    break
   }
   case 'cup':case 'bucket':{
    const r=kind==='cup'?.16:.3
    const coat=kind==='cup'?0xfff1cc:0x17758d
    part(new T.CylinderGeometry(r,r*.72,r*2,32,1,true),coat,0,r,0)
    part(new T.CylinderGeometry(r*.964,r*.688,r*1.95,32,1,true,0,-Math.PI*2),0xb3a38d,0,r,0)
    cyl(0x887d6e,0,.022,0,r*.73,.04)
    ring(kind==='cup'?ivory:chrome,0,2*r,0,r*.985,.009,pi)
    for(const y of [.68,.93,1.18]){
     const h=y===.93?.39:.065,mid=r*(.72+y*.14)
     part(new T.CylinderGeometry(mid+r*h*.07+.002,mid-r*h*.07+.002,r*h,32,1,true),y===.93?(kind==='cup'?0x0d8096:paint):0xffbd3d,0,r*y,0)
    }
    if(kind==='bucket'){ring(chrome,0,r*1.6,0,r+.01,.015);cyl(rubber,0,r*2.6,0,.024,.23,pi)}
    break}
   case 'market':{
    box(iron,0,.06,0,1.68,.12,1.4)
    box(0x437da0,0,.51,0,1.52,.88,1.22)
    for(const x of [-.72,.72])for(const z of [-.53,.53])box(0x214868,x,1.37,z,.11,1.62,.12)
    box(iron,0,1.43,-.55,1.38,1.04,.12)
    box(0x87a5ae,0,.96,0,1.66,.102,1.35)
    box(teal,.31,1.28,-.45,.54,.35,.095)
    box(0x7decc0,.31,1.28,-.393,.39,.18,.022)
    cyl(chrome,-.29,1.1,.19,.16,.22,0,0,.3)
    cyl(rubber,-.29,1.21,.19,.261,.01)
    box(iron,0,1.98,0,1.83,.13,1.58)
    for(let i=0;i<9;i++)box(i%2?ivory:paint,(i-4)*.2,1.9,.755,.2,.24,.1)
    box(0x357098,0,2.1,0,1.86,.14,1.63)
    for(let i=0;i<4;i++)box(iron,.36,.33+i*.09,.62,.44,.037,.04)
    box(ivory,-.32,.58,.626,.44,.46,.032)
    box(teal,-.32,.58,.65,.25,.24,.025,.78)
    break}
   case 'sale':{
    const h=kind==='market'?1.25:.84
    cyl(iron,0,.18,0,.6,.36)
    cyl(paint,0,h*.65,0,.53,h)
    box(iron,0,h+.34,0,1.32,.82,.8);box(teal,0,h+.35,.42,1.1,.58,.04)
    for(let i=0;i<4;i++)box(ivory,-.39+.22*i,h+.34,.46,.12,.1+.08*i,.04)
    box(paint,0,h+.81,0,1.48,.14,1.06)
    cyl(iron,0,.74,.57,.23,.3,0,pi);ring(ivory,0,.74,.74,.22,.038);break}
   case 'hand':{
    cyl(teal,0,.8,0,.21,1.18);for(const y of [.36,1.26])cyl(chrome,0,y,0,.255,.08)
    cyl(iron,-.29,1,0,.086,.49,pi);cyl(iron,-.5,.9,0,.086,.3)
    const arm=moving('lever',new T.BoxGeometry(1.02,.09,.11).translate(.38,0,0),paint,0,1.39,0);
    const grip=moving('grip',new T.CylinderGeometry(.065,.065,.36),rubber,.86,0,0);arm.add(grip);grip.rotation.x=pi;break}
   case 'motor':
    cyl(teal,-.15,.72,0,.39,.85,pi)
    for(let j=0;j<7;j++)cyl(iron,-.5+j*.1,.72,0,.425,.034,pi)
    cyl(red,.39,.78,0,.405,.3,pi);cyl(iron,.36,1.19,0,.12,.34);cyl(paint,.36,1.37,0,.19,.065)
    box(iron,-.22,1.23,0,.53,.27,.39);moving('lamp',new T.SphereGeometry(.09),0xff5736,-.2,1.39,0);break
   case 'tank':
    cyl(ivory,0,1.08,0,.63,1.72);for(const y of [.32,.8,1.4,1.92])cyl(iron,0,y,0,.66,.07)
    cyl(teal,0,2,0,.61,.12,0,0,.28);cyl(iron,0,2.1,0,.25,.13)
    for(const z of [-.67,.67]){
     box(iron,0,1.1,z,.17,1.5,.06)
     for(let i=0;i<9;i++)box(iron,.15,.4+i*.17,z,.1,.027,.05)
    }
    moving('fill',new T.BoxGeometry(.091,1.4,1.44).translate(0,.7,0),0x39e9df,0,.38,0);break
   case 'filter':
    for(const x of [-.4,0,.4]){
     cyl(x===0?ivory:teal,x,.92,0,.186,1.14);for(const y of [.34,1.46])cyl(iron,x,y,0,.19,.145)
     for(let j=0;j<5;j++)cyl(chrome,x,.55+j*.14,0,.19,.018)
    }
    cyl(paint,0,1.6,0,.09,1.2,pi);break
   case 'gen':
    for(const z of [-.51,.51]){
     box(paint,0,1.28,z,1.5,.09,.09);for(const x of [-.69,.69])box(paint,x,.73,z,.09,1.03,.09)
    }
    box(red,0,1.07,0,1.21,.29,.88);cyl(rubber,0,1.26,0,.17,.1);cyl(iron,0,.55,0,.31,1.2,pi)
    for(let j=0;j<9;j++)box(chrome,-.51+j*.12,.58,.31,.05,.46,.06)
    cyl(iron,-.55,1.28,-.35,.067,.78);break
   case 'gauge':
    for(const x of [-1.22,1.22]){box(iron,x,.55,0,.12,1.1,.14);box(paint,x,.18,0,.22,.36,.25)}
    box(iron,0,1.49,0,3.2,1.48,.2);box(paint,0,2.23,0,3.24,.07,.29);break
   case 'lamp':
    cyl(iron,0,3,0,.092,6);cyl(paint,0,.65,0,.21,1.3);box(iron,.4,6,0,1.1,.16,.27);box(ivory,.84,5.87,0,.5,.18,.32);break
   case 'ladder':
    for(const z of [-.56,.56])cyl(paint,0,1.78,z,.062,3.56)
    for(let j=0;j<10;j++)cyl(chrome,0,j*.33+.14,0,.05,1.16,0,pi);break
   case 'truck':
    for(const x of [-1.6,1.5])for(const z of [-1,1]){cyl(rubber,x,.62,z,.63,.54,0,pi);cyl(chrome,x,.62,z,.29,.59,0,pi)}
    box(iron,0,.94,0,4.7,.45,2);box(paint,1.52,1.58,0,1.4,1.1,2.1);box(iron,1.46,2.34,0,1.24,.82,1.94);box(paint,1.46,2.8,0,1.48,.14,2.12)
    box(paint,-.91,1.37,0,3.2,.25,2.55);for(const z of [-1.14,1.14]){
     box(paint,-.91,1.99,z,3.23,1.18,.18);for(let i=0;i<4;i++)box(iron,-2+i*.74,1.99,z*1.09,.09,1,.08,-.14)
    }break
   case 'gate':
    for(let i=0;i<9;i++)box(i%2?iron:teal,0,.23+i*.44,0,6,.428,.52)
    for(const x of [-2.7,2.7])box(paint,x,2,0,.25,4,.65)
    ring(red,0,2,.36,.78,.09);for(let j=0;j<4;j++)box(red,0,2,.37,1.56,.07,.07,j*Math.PI/4);break
   case 'part':
    cyl(iron,0,.26,0,.44,.52);ring(paint,0,.91,0,.45,.065);moving('glass',new T.OctahedronGeometry(.41),0x52edff,0,.93,0);break
   case 'finish':
    for(let i=0;i<6;i++)cyl(i%2?red:ivory,0,1+i*2,0,1.82-i*.14,2,0,0,1.68-i*.14)
    for(const y of [12,14])cyl(iron,0,y,0,1.68,.22)
    cyl(red,0,14.6,0,1.76,1,0,0,.1)
    moving('glass',new T.CylinderGeometry(1,1,1.8,16),0xedb34c,0,13,0)
    for(let i=0;i<10;i++)cyl(iron,1.2*Math.sin(i*.628),13,1.2*Math.cos(i*.628),.06,2)
    box(iron,0,1.2,1.7,1.22,2.4,.4);break
   case 'rock':part(new T.DodecahedronGeometry(.65),0x776b5e,0,.35,0,.24);break
  }
  if(parts.length){const geom=mergeGeometries(parts);for(const p of parts)p.dispose();const m=new T.Mesh(geom,mat);m.castShadow=m.receiveShadow=true;g.add(m)}
  if(parts.length&&kind!=='rock'){
   const mesh=g.children[g.children.length-1]
   const lines=new T.LineSegments(new T.EdgesGeometry(mesh.geometry,32),new T.LineBasicMaterial({color:0x142932,transparent:true,opacity:.6,depthWrite:false}))
   lines.name='ink';g.add(lines)
  }
  stock.set(kind,g);return g.clone()
 }
 return model
}
