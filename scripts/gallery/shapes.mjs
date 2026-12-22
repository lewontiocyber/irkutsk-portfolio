import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export const V=(...v)=>new T.Vector3(...v),C=value=>new T.Color(value)
export const TAU=Math.PI*2
export function random(seed=412){return ()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)}
export function batch(parent){
 const parts=[]
 function shape(geo,color,x,y,z,rx=0,ry=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv')
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  const rgb=C(color),count=geo.attributes.position.count,cc=new Float32Array(3*count)
  for(let i=0;i<cc.length;i+=3)rgb.toArray(cc,i)
  geo.setAttribute('color',new T.BufferAttribute(cc,3));parts.push(geo)
 }
 const box=(c,x,y,z,w,h,d,rx,ry,rz)=>shape(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz)
 const tube=(c,x,y,z,r,h,top=r,n=12,rx,ry,rz)=>shape(new T.CylinderGeometry(top,r,h,n),c,x,y,z,rx,ry,rz)
 const rock=(c,x,y,z,w,h,d,r)=>shape(new T.DodecahedronGeometry(1,0).scale(w,h,d),c,x,y,z,0,r)
 const bar=(c,a,b,r,n=7)=>{
  const delta=b.clone().sub(a),mid=a.clone().lerp(b,.5)
  const geo=new T.CylinderGeometry(r,r,delta.length(),n)
  geo.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),delta.normalize()))
  shape(geo,c,mid.x,mid.y,mid.z)
 }
 const rope=(c,pts,r)=>shape(new T.TubeGeometry(new T.CatmullRomCurve3(pts),32,r,5),c,0,0,0)
 const bake=()=>{
  const geometry=mergeGeometries(parts)
  const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.88,flatShading:true}))
  mesh.castShadow=mesh.receiveShadow=true
  parent.add(mesh);parts.length=0;return mesh
 }
 return {shape,box,tube,bar,rock,rope,bake}
}
export function cluster(parent,x=0,y=0,z=0){
 const node=new T.Group();node.position.set(x,y,z);parent.add(node);return node
}
export function pine(b,x,y,z,h,wintry,rand){
 const palette=wintry?[0x12283e,0x183950,0x244662]:[0x104848,0x147058,0x309567]
 b.tube(0x54332d,x,y+h*.23,z,h*.045,h*.46,h*.025,5)
 for(let i=0;i<3;i++){
  const k=.225-i*.035,mid=y+(.396+i*.218)*h
  b.tube(palette[i],x,mid,z,h*k,h*.452,0,6)
  if(wintry)b.tube(i<2?0xaac7e3:0xf0fbff,x,mid+h*.068,z,h*k*.91,h*.345,0,6)
 }
}
export function lamp(root,color,x,y,z,size,soft=false){
 const el=document.createElement('canvas');el.width=el.height=64
 const ctx=el.getContext('2d'),g=ctx.createRadialGradient(32,32,0,32,32,32)
 for(const [p,a] of [[0,1],[.12,.69],[.35,.19],[1,0]])g.addColorStop(p,'rgba(255,255,255,'+a+')')
 ctx.fillStyle=g;ctx.fillRect(0,0,64,64)
 const tex=new T.CanvasTexture(el),material=new T.SpriteMaterial({map:tex,color,transparent:true,opacity:soft?.45:1,blending:T.AdditiveBlending,depthWrite:false})
 const glow=new T.Sprite(material);glow.position.set(x,y,z);glow.scale.setScalar(size);root.add(glow)
 return glow
}
// Slab edges are three fractured strata. The top and cliff faces share rim vertices.
export function island(root,{width=5,depth=3,h=(x,z)=>0,palette=[0x234160,0x172b4c,0x0d152c],rim=0.07,side=2.3,crown=0x9bd2d4,rand=random(),segments=80}={}){
 const b=batch(root),rows=[],geo=[],colors=[],up=V(0,1,0)
 const fan=(a,b,c,color)=>{
  const n=V().subVectors(b,a).cross(V().subVectors(c,a)).normalize()
  const rgb=C(typeof color==='function'?color((a.x+b.x+c.x)/3,(a.y+b.y+c.y)/3,(a.z+b.z+c.z)/3,n):color)
  for(const p of [a,b,c]){geo.push(p.x,p.y,p.z);colors.push(rgb.r,rgb.g,rgb.b)}
 }
 const at=(i,t)=>{
  const a=TAU*i/segments,x=Math.cos(a),z=Math.sin(a)
  const radial=(Math.abs(x)**side+Math.abs(z)**side)**(-1/side)
  const m=radial*t*(1+.035*Math.sin(a*7)+.016*Math.sin(a*13)+rim*(rand()-.5))
  return V(width*m*x,0,depth*m*z)
 }
 for(let i=0;i<segments;i++){
  const p=at(i,1)
  p.y=h(p.x,p.z)
  const middle=V(p.x*.953,-.28-.49*rand(),p.z*.953),base=V(p.x*.86,-.76-.35*rand(),p.z*.86)
  const bottom=V(p.x*.53,-1.15-.27*rand(),p.z*.53)
  rows.push([p,middle,base,bottom])
 }
 for(let i=0;i<segments;i++){
  const r=rows[i],s=rows[(i+1)%segments]
  for(let j=0;j<3;j++){
   fan(r[j],s[j],r[j+1],C(palette[j]).multiplyScalar(.69+rand()*.45))
   fan(s[j],s[j+1],r[j+1],C(palette[j]).multiplyScalar(.6+rand()*.47))
  }
  fan(s[3],V(0,-1.54,0),r[3],palette[2])
 }
 // Jittered concentric rings give the relief a crisp, low-poly grain.
 let prev=rows.map(r=>r[0])
 const nr=Math.floor(segments/3)
 for(let j=nr-1;j>0;j--){
  const row=rows.map((r,i)=>{
   const a=at(i+(rand()-.5)*.81,(j+(rand()-.5)*.65)/nr)
   a.y=h(a.x,a.z);return a
  })
  for(let i=0;i<segments;i++){
   const k=(i+1)%segments
   fan(prev[i],row[i],prev[k],crown);fan(prev[k],row[i],row[k],crown)
  }
  prev=row
 }
 for(let i=0;i<segments;i++)fan(prev[i],V(0,h(0,0),0),prev[(i+1)%segments],crown)
 const geometry=new T.BufferGeometry()
 geometry.setAttribute('position',new T.Float32BufferAttribute(geo,3));geometry.setAttribute('color',new T.Float32BufferAttribute(colors,3));geometry.computeVertexNormals()
 const mesh=new T.Mesh(geometry,new T.MeshStandardMaterial({vertexColors:true,roughness:.98,side:T.DoubleSide,flatShading:true}))
 mesh.castShadow=mesh.receiveShadow=true;root.add(mesh)
 return b
}
