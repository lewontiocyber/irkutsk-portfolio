import {finish,casting} from './finish.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'

// World-space expansion joints stay straight across adjacent sections at every water level.
function lineBasin(f){
 const seen=new Set()
 for(const {n,p} of f.ground)if(['bank','step'].includes(p.kind)){
  const mat=n.mesh.material
  if(seen.has(mat))continue
  seen.add(mat)
  mat.roughness=.84;mat.metalness=.03
  const base=mat.onBeforeCompile
  mat.onBeforeCompile=(shader,r)=>{
   base.call(mat,shader,r)
   if(!shader.fragmentShader.includes('varying vec3 pit'))return
   shader.fragmentShader=shader.fragmentShader.replace('#include <alphamap_fragment>',`
    if(pit.y>=-.01 && pit.y<.09 && abs(pit.x)<90. && abs(pit.z)<60.){
     vec2 cell=pit.xz/3.;
     vec2 edge=abs(fract(cell+.5)-.5);
     vec2 aa=max(vec2(.001),fwidth(cell));
     vec2 seam=1.-smoothstep(vec2(.001),aa+.002,edge);
     float slabShade=fract(sin(dot(floor(cell),vec2(34.15,27.56)))*4198.);
     diffuseColor.rgb*=.94+.08*slabShade+.03*grit-.08*max(seam.x,seam.y);
     float rim=max(abs(pit.x)-48.,abs(pit.z)-36.);
     if(rim>.08 && rim<.46){
      float dash=step(.5,fract((pit.x+pit.z)*1.24));
      vec3 stripe=mix(vec3(.026,.05,.07),vec3(.99,.52,.06),dash);
      diffuseColor.rgb=mix(diffuseColor.rgb,stripe,.84*(1.-smoothstep(.015,.16,length(aa))));
     }
    }
    if(pit.y<-.01 && abs(pit.x)<48.02 && abs(pit.z)<36.02){
     vec3 dx=dFdx(pit),dz=dFdy(pit);
     vec3 face=abs(normalize(cross(dx,dz)));
     bool vertical=face.y<.6;
     vec2 grid=vertical ? vec2(face.x>.5?pit.z:pit.x,pit.y):pit.xz;
     vec2 block=grid/vec2(4.,vertical?1.5:4.);
     vec2 outline=abs(fract(block+.5)-.5);
     vec2 join=1.-smoothstep(vec2(.0),max(vec2(.005,.009),fwidth(block)),outline);
     float stain=.025*sin(grid.x*12.+sin(grid.y*.56))+.013*sin(grid.x*14.+grid.y*.11);
     float dirt=fract(sin(dot(floor(block),vec2(14.19,7.13)))*3458.12);
     vec3 concrete=mix(vec3(.32,.357,.348),vec3(.397,.432,.40),dirt)+stain*.37;
     float band=mod(-pit.y,3.);
     if(vertical){
      concrete+=stain*(1.-smoothstep(.0,1.5,band));
      if(band>.17 && band<.38)concrete=vec3(.035,.22,.23);
      if(band>.38 && band<.43)concrete=vec3(.95,.60,.19);
      float bolt=length((outline-vec2(.044,.109))*vec2(4.,1.5));
      concrete*=.63+.37*smoothstep(.021,.043,bolt);
     }else{
      if(mod(abs(pit.x),12.)<.08)concrete=vec3(.21,.30,.31);
      if(abs(abs(pit.x)-3.5)<.065 && pit.z> -3.)concrete=vec3(.96,.63,.11);
     }
     concrete*=1.-.16*max(join.x,join.y);
     float wetness=1.-smoothstep(level-.02,level+.76+.17*grit,pit.y);
     diffuseColor.rgb=mix(diffuseColor.rgb,concrete,.62)*(.978+.034*grit)*mix(vec3(1.),vec3(.31,.52,.57),wetness);
    }
    #include <alphamap_fragment>`)
  }
  mat.customProgramCacheKey=()=> 'bank-43'
  mat.needsUpdate=true
 }
}

const paint=casting({roughness:.56,metalness:.035})
const white=0xfff7dc,red=0xf04c1c,steel=0x304355
function make(fn){
 const parts=[]
 function shape(geo,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
  if(geo.index)geo=geo.toNonIndexed()
  geo.deleteAttribute('uv');geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  const colors=[],v=new T.Color(c)
  for(let i=0;i<geo.attributes.position.count;i++)colors.push(v.r,v.g,v.b)
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));parts.push(geo)
 }
 const ball=(x,y,z,a,b,c,color)=>shape(new T.SphereGeometry(1,14,9).scale(a,b,c),color,x,y,z)
 const box=(x,y,z,w,h,d,c,ry)=>shape(new T.BoxGeometry(w,h,d),c,x,y,z,0,ry)
 fn(shape,ball,box)
 const m=new T.Mesh(finish(mergeGeometries(parts)),paint);m.castShadow=true;m.receiveShadow=true;return m
}
function gate(f){
 // Flush cast-iron outlets on the inner walls, away from both ramps and ladders.
 const walls=make((s,ball,box)=>{
  for(let j=0;j<4;j++)for(const side of [-1,1]){
   const w=48,z=36,y=-1.52-3*j
   for(const a of [-1,1]){
    const x=side*(w-7),v=a*(z-.014)
    s(new T.CylinderGeometry(.81,.81,.026,18),0x111f28,x,y,v,Math.PI/2)
    s(new T.TorusGeometry(.78,.069,5,18),steel,x,y,v-a*.025)
    s(new T.TorusGeometry(.63,.024,4,18),0x8c9b9f,x,y,v-a*.028)
    for(let i=-3;i<=3;i++)box(x+i*.17,y,v-a*.06,.047,2*Math.sqrt(.42-.0289*i*i),.038,0x4c6066)
    for(let i=0;i<8;i++){const t=i*Math.PI/4;box(x+.78*Math.sin(t),y+.78*Math.cos(t),v-a*.09,.065,.065,.045,0x9caaa8)}
   }
   for(let i=-2;i<=2;i++){
    const v=i*(z-4)/2
    box(side*(w-.027),y,v,.045,2.88,.32,0x33474e)
    box(side*(w-.052),y,v,.025,2.74,.19,0xe7dcb6)
    for(let j=0;j<12;j++)box(side*(w-.068),y+1.24-j*.22,v+.02,.014,.067,j%4?.10:.19,j%4?steel:red)
   }
  }
  for(const a of [-1,1]){
   box(a*3.35,-9.6,-2.974,.92,4.76,.04,steel)
   for(let k=0;k<6;k++)box(a*3.35,-11.42+k*.72,-2.937,.48,.43,.045,k%2?0xe4b23d:0x101e27)
   box(a*2.67,-7.74,-2.94,.37,.18,.11,0xf1ad37)
  }
  box(0,-7.7,-2.97,5.64,.52,.04,0x23575f)
  for(let j=-1;j<2;j++)box(j*.77,-7.7,-2.94,.46,.085,.035,0xf6d88c)
 })
 walls.name='Водосбросы и отметки';f.root.add(walls)
}
export function lake(f){
 lineBasin(f)
 gate(f)
 // Keep only nearby grass in the instance buffer. Rebuild after a few metres of travel.
 const grass=f.root.children.find(m=>m.isInstancedMesh&&m.geometry.type==='ConeGeometry'&&m.instanceColor&&m.count>1000)
 let updateGrass
 if(grass){
  const transforms=grass.instanceMatrix.array.slice(),colors=grass.instanceColor.array.slice()
  let x=Infinity,z=Infinity
  updateGrass=p=>{
   if((p.x-x)**2+(p.z-z)**2<16)return
   x=p.x;z=p.z
   let count=0
   for(let i=0,j=0;i<transforms.length;i+=16,j+=3){
    if((transforms[i+12]-x)**2+(transforms[i+14]-z)**2>36**2)continue
    for(let k=0;k<16;k++)grass.instanceMatrix.array[count*16+k]=transforms[i+k]
    for(let k=0;k<3;k++)grass.instanceColor.array[count*3+k]=colors[j+k]
    count++
   }
   grass.count=count;grass.boundingSphere=null
   grass.instanceMatrix.needsUpdate=grass.instanceColor.needsUpdate=true
  }
 }
 const ring=make(s=>{
  for(let i=0;i<8;i++){
   const arc=Math.PI/4
   s(new T.TorusGeometry(.46,.13,10,9,arc).rotateZ(i*arc),i%2?white:red,0,0,0,Math.PI/2)
  }
  s(new T.TorusGeometry(.607,.016,5,32),0xf0af6b,0,0,0,Math.PI/2)
 })
 const duck=make((s,ball)=>{
  const gold=0xffcf18
  ball(0,.086,0,.19,.15,.252,gold);ball(0,.269,.139,.147,.147,.14,gold)
  ball(0,.23,.275,.09,.033,.09,0xff6826);ball(0,.185,-.17,.094,.084,.085,gold)
  for(const a of [-1,1]){
   ball(a*.083,.303,.242,.019,.019,.017,0x13181f);ball(a*.083,.31,.255,.006,.006,.006,white)
   ball(a*.14,.12,-.043,.071,.075,.148,0xf3a407)
  }
 })
 const wood=make(s=>{
  for(const a of [-1,1])for(let k=1;k<=3;k++)s(new T.TorusGeometry(.025*k,.003,4,16),0x93542c,0,0,.795*a)
  s(new T.CylinderGeometry(.12,.15,1.57,9),0x825632,0,0,0,Math.PI/2)
  s(new T.CylinderGeometry(.074,.10,.53,7),0x735033,.17,.085,.18,.86,0,-.8)
  for(const a of [-1,1])s(new T.CylinderGeometry(.105,.105,.014,9),0xe7b777,0,0,.786*a,Math.PI/2)
 })
 const ray=new T.Raycaster(),down=new T.Vector3(0,-1,0),probe=new T.Vector3()
 const floor=[...f.surfaces,...f.blocks.filter(n=>n.a.name==='Свод').map(n=>n.mesh)]
 const objects=[[ring,-10,31,.6],[wood,4,22,.64],[duck,-6,32.4,.22],[ring,16,-14,.6],[wood,-18,6,.64],[duck,4,-3,.22],[wood,26,23,.64],[ring,-33,-19,.6]]
  .map(([model,x,z,r],i)=>{
   const m=model.clone();m.position.set(x,0,z);f.root.add(m)
   return {m,r,i,dx:0,dz:0,x:Infinity,z:Infinity,bed:-12}
  })
 const draw=f.draw
 let t=0
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  if(paused)return
  t+=dt
  const p=f.w.player.root.position,h=f.net.height
  updateGrass?.(p)
  for(const obj of objects){
   const {m,r,i}=obj,a=m.position
   if(Math.hypot(obj.x-a.x,obj.z-a.z)>.08){
    ray.set(probe.set(a.x,2,a.z),down)
    obj.bed=ray.intersectObjects(floor,false)[0]?.point.y??-12
    obj.x=a.x;obj.z=a.z
   }
   const afloat=h>obj.bed+.16
   const x=a.x-p.x,z=a.z-p.z,d=Math.hypot(x,z)||.01
   if(afloat&&d<r+.51&&Math.abs(p.y-h)<1.17){
    obj.dx=2.9*x/d;obj.dz=2.9*z/d
   }
   if(afloat){
    a.x=T.MathUtils.clamp(a.x+dt*obj.dx,-47,47)
    a.z=T.MathUtils.clamp(a.z+dt*obj.dz,-35,35)
   }
   obj.dx*=Math.exp(-2.2*dt);obj.dz*=Math.exp(-2.2*dt)
   a.y=afloat?h+.014+.035*Math.sin(t*1.6+i):obj.bed+(r>.4?.142:.063)
   m.rotation.set(afloat?.061*Math.cos(t*1.1+i):0,i*1.19+(afloat?.23*Math.sin(t*.38+i):0),afloat?.072*Math.sin(t*1.55+i):0)
  }
 }
}
