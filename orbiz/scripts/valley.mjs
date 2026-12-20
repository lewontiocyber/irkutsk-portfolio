import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {finish,casting} from './finish.mjs'
import {plaque} from './signage.mjs'
const tau=2*Math.PI
function batch(parent,material){
 const parts=[]
 function shape(geo,color,x,y,z,rx=0,ry=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv');geo.rotateX(rx);geo.rotateZ(rz);geo.rotateY(ry);geo.translate(x,y,z)
  const a=new Float32Array(geo.attributes.position.count*3),rgb=new T.Color(color)
  for(let i=0;i<a.length;i+=3)rgb.toArray(a,i)
  geo.setAttribute('color',new T.BufferAttribute(a,3));parts.push(geo)
 }
 return {
  box:(x,y,z,w,h,d,c,rx,ry,rz)=>shape(new T.BoxGeometry(w,h,d),c,x,y,z,rx,ry,rz),
  tube:(x,y,z,r,h,c,rx,rz)=>shape(new T.CylinderGeometry(r,r,h,12),c,x,y,z,rx,0,rz),
  shape,
  done(){
   const geo=mergeGeometries(parts)
   const m=new T.Mesh(finish(geo,.53),material)
   m.receiveShadow=true;parent.add(m);return m
  }
 }
}
function terrain(root,rand){
 const N=416,R=43,points=[],colors=[],indices=[]
 function height(a,r){
  const n=a+.005*r+.025*Math.sin(a*7+r*.51)
  const ridges=1-Math.abs(Math.sin(n*9+.56*Math.sin(16*a)+.35*Math.cos(a*31+r*.24)))
  const folds=Math.sin(n*35+r*.13)*2+Math.cos(a*76-r*.45)*1.25
  const peak=34+31*ridges+17*Math.sin(a*6+.56)+10*Math.sin(14*a)+folds
  return -5+Math.pow(Math.sin(Math.PI*r/R),1.25)*peak+rand()*3.8
 }
 for(let j=0;j<=R;j++)for(let i=0;i<N;i++){
  const a=i*tau/N,d=94+j*3.23,y=height(a,j)
  points.push(d*1.17*Math.sin(a),y,d*Math.cos(a))
  const snow=T.MathUtils.smoothstep(y+rand()*6+Math.sin(a*50)*3,42,55)
  const c=new T.Color(0x3e6047).lerp(new T.Color(0x64737e),T.MathUtils.smoothstep(y,4,27))
  c.lerp(new T.Color(0xe4f2ff),snow).multiplyScalar(.73+rand()*.32)
  colors.push(c.r,c.g,c.b)
  if(j<R){
   const b=i+j*N,k=(i+1)%N+j*N
   indices.push(b,b+N,k,k,k+N,b+N)
  }
 }
 const geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.Float32BufferAttribute(points,3))
 geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.setIndex(indices);geo.computeVertexNormals()
 root.add(new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,roughness:.96,flatShading:true,side:T.DoubleSide})))
}
function forest(root,rand){
 // Three reusable fir shapes with ragged, layered branch skirts.
 for(let k=0;k<3;k++){
  const pts=[],colors=[]
  function tri(a,b,c,col){
   pts.push(...a,...b,...c)
   for(const strength of [.74,.81,1.08])colors.push(col.r*strength,col.g*strength,col.b*strength)
  }
  for(let j=0;j<9;j++){
   const y=.115+.092*j,r=(.21+.024*k)*(1-.093*j),count=18-2*Math.floor(j*.5)
   const skirt=[]
   for(let i=0;i<count;i++){
    const a=tau*i/count+j*1.52,rad=r*(i%2?.66:.88+rand()*.36)
    skirt.push([Math.cos(a)*rad,y+rand()*.063+(i%2?.06:0),Math.sin(a)*rad])
   }
   for(let i=0;i<count;i++){
    const col=new T.Color([0x155346,0x366847,0x497449][k]).multiplyScalar(.57+.5*rand()+j*.048)
    tri(skirt[i],skirt[(i+1)%count],[.012,y+.237-.009*j,0],col)
    tri(skirt[(i+1)%count],skirt[i],[0,y+.016,0],col.multiplyScalar(.47))
   }
  }
  const geo=new T.BufferGeometry()
  geo.setAttribute('position',new T.Float32BufferAttribute(pts,3))
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));geo.computeVertexNormals()
  const trees=new T.InstancedMesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),142)
  const trunks=new T.InstancedMesh(new T.CylinderGeometry(.013,.029,.44,6),new T.MeshStandardMaterial({color:0x59412e}),142)
  const o=new T.Object3D()
  let at=0
  for(let j=0;j<142;j++){
   const side=rand()<.5?1:-1,near=j%2===0
   const x=near?side*(95+rand()*18):rand()*191-95
   const z=near?rand()*174-87:side*(75+rand()*22)
   if(!near&&(z<0&&x> -58&&x<61||z>0&&x> -30&&x<62))continue
   const h=5+rand()*12
   o.position.set(x,-.38,z);o.rotation.y=rand()*tau;o.scale.setScalar(h);o.updateMatrix()
   trees.setMatrixAt(at,o.matrix);trees.setColorAt(at,new T.Color().setScalar(.65+rand()*.57))
   o.position.y+=h*.22;o.updateMatrix();trunks.setMatrixAt(at++,o.matrix)
  }
  trees.count=trunks.count=at;root.add(trees,trunks)
 }
}
function works(root,f,paint){
 const dark=0x203847,stone=0xb3b6ad,steel=0x60818b,amber=0xf5ab26,glass=0x28505e
 const {box,tube,done}=batch(root,paint)
 // North spillway, over the sloping face of the original retaining wall.
 for(let i=-4;i<=2;i++){
  const x=i*9-6,z=-66.2
  box(x,10.48,z,8.7,21,2.4,0x304754)
  box(x,18.9,z+1.22,7.37,5.1,.32,0x1d343b)
  // The moving shutters are separate from the concrete facade.
  const gate=new T.Group()
  gate.position.set(x,21.23,z+1.53)
  const shutters=batch(gate,paint)
  for(let j=0;j<11;j++)shutters.box(0,-.25-j*.409,0,7.22,.313,.32,0x56808b)
  shutters.box(0,-4.52,.012,7.24,.15,.38,amber)
  shutters.done('Затвор')
  root.add(gate);(f.spillways??=[]).push(gate)
  box(x,8.68,z+1.47,7.55,16.45,.42,0x728889,.097)
  for(let j=0;j<6;j++){
   const h=1.5+j*2.52
   box(x,h,z+1.52+(h-8.68)*.097,7.357,.07,.446,0x3b5055,.097)
  }
  for(const s of [-1,1]){
   box(x+s*2.91,8.68,z+1.72,.29,16.33,.24,0x465b63,.097)
   box(x+s*3.97,11.67,z+1.79,1,23.5,2.27,stone)
   box(x+s*3.97,8.46,z+2.68,.78,16.99,1.03,0x949e98,.095)
   box(x+s*3.86,21.13,z+3.01,.54,1.36,.16,amber)
  }
  box(x,22.64,z+.5,9,.83,5.33,dark)
  box(x,23.17,z+2.97,9,.34,.36,0xe3e2d4)
  for(const y of [23.68,24.1])box(x,y,z+2.97,9,.084,.085,amber)
  for(let j=-4;j<=4;j++)box(x+j,23.69,z+2.97,.062,.98,.08,amber)
  box(x,15.92,z+1.98,7.5,.48,.48,amber)
  for(let j=0;j<4;j++)box(x-2.8+j*1.85,13,z+2.189,.12,5.66,.125,0x455b61,.097)
 }
 for(const x of [-47,17]){
  box(x,12.9,-66,5.1,26,6.27,stone)
  box(x,25.9,-66,6.46,3.54,7.17,glass)
  for(let j=-3;j<=3;j++)box(x+j,25.9,-62.33,.107,3.44,.15,steel)
  box(x,27.82,-66,7,.54,7.82,dark);box(x,24.22,-66,6.63,.37,7.32,amber)
  tube(x,29.3,-66,.088,3.8,steel);tube(x,31.25,-66,.17,.34,0xff4029)
  for(let j=0;j<6;j++)box(x,3+j*3.5,-62.79,2,.56,.25,glass)
 }
 box(-15,26.24,-65.94,15,2.72,2.27,dark)
 for(const x of [-20,-10])box(x,24.04,-66,.26,2.69,.28,steel)
 plaque(root,'ГИДРОУЗЕЛ   07',14.64,2.43,-15,26.24,-64.786,false,'#172f3f','#ffd47d')
 // Vented shop walls and a ribbed canopy around the open counter.
 for(const s of [-1,1]){
  const X=3+s*4.09
  box(X,1.63,47.58,.11,3.01,7.77,0x1b4152)
  for(const z of [43.76,51.4])box(X,1.89,z,.179,3.77,.165,steel)
  for(let j=0;j<8;j++)box(X+.043*s,1.634,44.59+j*.91,.091,3.126,.065,dark)
  for(const h of [.3,2.96])box(X, h,47.59,.138,.125,7.77,amber)
  box(X,1.9,47.94,.163,1.26,3.091,steel)
  for(let j=0;j<7;j++)box(X+.097*s,1.417+j*.155,47.94,.143,.078,2.937,dark)
 }
 for(let j=-4;j<=4;j++)box(3+j*.9,4.035,47.511,.095,.105,8.6,steel)
 for(const d of f.ground.filter(d=>d.p.kind==='mill')){
  const {x,z}=d.n.root.position,side=z>0?-1:1,front=z+side*6.57
  const accent=z<0?0x127c83:x<0?0xad5029:0x296aa4
  const title=z<0?'НАСОСНАЯ':x<0?'МАСТЕРСКАЯ':'ЦЕХ РОЗЛИВА'
  box(x,12.95,z,35.6,.93,13.7,accent)
  for(const s of [-1,1]){
   box(x,14.61,z+s*3.27,35.34,.235,7.46,dark,s*.413)
   for(let j=-8;j<=8;j++)box(x+j*2.08,14.76,z+s*3.27,.089,.111,7.47,steel,s*.413)
   for(let j=-3;j<=3;j++)box(x+j*4.12,14.78,z+s*3.29,2.47,.081,2.86,glass,s*.413)
   box(x+s*16.98,6.28,z,.58,12.6,12.5,accent)
   for(let j=0;j<7;j++){
    box(x+s*17.314,5.94,z-5.67+j*1.89,.141,11.93,.11,dark)
    box(x+s*17.36,9.862,z-5.14+j*1.69,.16,2.14,1.381,glass)
   }
   for(let j=0;j<8;j++)box(x+s*17.355,4.52+j*.277,z,.19,.152,5.36,steel)
   for(let j=0;j<9;j++)box(x+s*17.28,13.368+j*.282,z,.202,.298,11.8-j*1.35,accent)
  }
  box(x,16.11,z,35.47,.26,.38,steel)
  for(let j=-4;j<=4;j++){
   const px=x+j*3.55
   box(px+1.69,6.1,front,.26,12.32,.42,steel)
   for(let i=0;i<3;i++){
    const y=2.2+i*4
    if(i===0&&j>=-3&&j<=-1)continue
    box(px,y,front,2.94,2.96,.14,glass)
    for(const a of [-1,0,1])box(px+a*.748,y,front+.102*side,.052,2.91,.083,steel)
    box(px,y+.244,front+.106*side,2.96,.074,.091,steel)
    box(px,y+1.55,front+.12*side,3.04,.131,.48,accent)
   }
  }
  box(x-6,7.91,front+side*1.06,11.66,.37,3.3,accent)
  plaque(root,title,10.6,1.96,x-6,6.81,front+side*1.93,side<0)
  for(let j=0;j<18;j++)box(x-6,.16+j*.317,front+side*1.92,8.6,.286,.19,j%2?steel:0x53717c)
  for(const a of [-1,1]){
   const px=x-6+4.63*a
   box(px,3.03,front+side*2.05,.42,6.05,.53,dark)
   for(let j=0;j<5;j++)box(px,.29+j*.47,front+side*2.05,.44,.227,.55,amber)
  }
  for(const j of [9,13]){
   tube(x+j,6.61,front+side*.83,.253,13.08,accent)
   for(let a=1;a<13;a+=3)tube(x+j,a,front+side*.83,.306,.156,steel)
  }
  for(let j=0;j<4;j++){
   const px=x-14+j*3.83
   box(px,16.52,z,3.32,1.16,2,steel)
   for(let n=0;n<4;n++)box(px,16.16+n*.206,z+side*1.038,2.98,.082,.113,dark)
  }
 }
 done()
}
export function valley(f){
 let seed=1209
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const root=new T.Group();root.name='Долина';f.root.add(root)
 for(const o of f.root.children){
  if(o.isInstancedMesh&&o.geometry.type==='DodecahedronGeometry'&&o.count>80)o.visible=false
  if(o.isInstancedMesh&&o.geometry.type==='CylinderGeometry'&&o.count>80){
   const m=new T.Matrix4(),v=new T.Color()
   for(let i=0;i<o.count;i++){
    o.getColorAt(i,v)
    if(v.getHex()!==6506291)continue
    o.getMatrixAt(i,m);o.setMatrixAt(i,m.makeScale(0,0,0))
   }
   o.instanceMatrix.needsUpdate=true
  }
 }
 terrain(root,rand);forest(root,rand);works(root,f,casting({metalness:.035,roughness:.65}))
 f.w.scene.fog.density=.0048
}

// Capture only distant static scenery. Local machines and the player never enter the probe.
export function reflections(f){
 const {scene,renderer}=f.w,surface=f.pool.n.mesh.material
 if(!surface.fragmentShader?.includes('gl_FragColor=vec4(col,opacity);'))return
 const target=new T.WebGLCubeRenderTarget(384,{generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter})
 const probe=new T.CubeCamera(.4,380,target)
 probe.position.set(0,1.5,0)
 const backgrounds=f.root.children.filter(o=>o.name==='Долина'||o.isInstancedMesh&&['BoxGeometry','CylinderGeometry'].includes(o.geometry.type)||o.material?.uniforms?.time&&o.renderOrder===-10)
 const saved=[]
 for(const o of [...backgrounds,f.w.sun,f.w.ambient])o.traverse(m=>{saved.push([m,m.layers.mask]);m.layers.enable(9)})
 probe.layers.set(9)
 const update=renderer.shadowMap.autoUpdate
 renderer.shadowMap.autoUpdate=false
 try{probe.update(renderer,scene)}finally{
  renderer.shadowMap.autoUpdate=update
  for(const [m,mask] of saved)m.layers.mask=mask
 }
 surface.uniforms.surround={value:target.texture}
 surface.fragmentShader='uniform samplerCube surround;\n'+surface.fragmentShader
  .replace('(a-.5)*.24','(a-.5)*.13+.024*sin(p.y*1.52+t*1.14)')
  .replace('(b-.5)*.29+(c-.5)*.12','(b-.5)*.155+(c-.5)*.067')
  .replace('gl_FragColor=vec4(col,opacity);',`
   vec3 ray=normalize(vec3(refl.x,max(.005,refl.y),refl.z));
   vec2 travel=(vec2(95.,69.)-p*sign(ray.xz))/(abs(ray.xz)+.001);
   vec3 lookup=q+ray*max(.5,min(travel.x,travel.y))-vec3(0.,1.5,0.);
   vec3 viewCol=pow(max(textureCube(surround,lookup).rgb,vec3(0.)),vec3(.4545));
   float fringe=min(48.-abs(p.x),36.-abs(p.y));
   float froth=(1.-smoothstep(.0,.28+.15*a,fringe))*(.32+.54*c);
   vec3 pool=mix(vec3(.045,.65,.6),vec3(.018,.235,.315),smoothstep(.1,7.,h));
   pool+=.055*(a+b-1.)+.022*sin(2.4*p.x+3.*a+t);
   vec3 reflected=mix(viewCol,sky,.18+.6*smoothstep(.35,.68,ray.y));
   vec3 water=mix(pool,reflected,.13+.68*fres);
   water=mix(water,vec3(.9,1.,1.),clamp(white+froth+highlight*.35,0.,1.));
   gl_FragColor=vec4(water,min(.985,opacity+.13+froth));
  `)
 surface.needsUpdate=true
 f.events.signal.addEventListener('abort',()=>target.dispose(),{once:true})
}
