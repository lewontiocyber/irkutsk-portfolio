import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {applyMaps,surfaceMaps} from './surfaces.mjs'

// One repeatable grain map for enamel, brushed surfaces and cast concrete.
let grain
function texture(){
 if(grain)return grain
 const maps=typeof document!=='undefined'?surfaceMaps('steel'):null
 if(maps?.albedo){grain=maps.albedo;return grain}
 const n=256,bytes=new Uint8Array(n*n*4)
 let seed=603
 const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 for(let y=0;y<n;y++){
  const streak=rand()*7
  for(let x=0;x<n;x++){
   const k=4*(x+y*n),c=221+streak+rand()*22+3*Math.sin((x+y)*Math.PI/32)
   bytes.set([c,c,c,255],k)
  }
 }
 grain=new T.DataTexture(bytes,n,n)
 grain.wrapS=grain.wrapT=T.RepeatWrapping
 grain.magFilter=T.LinearFilter;grain.minFilter=T.LinearMipmapLinearFilter;grain.generateMipmaps=true
 grain.needsUpdate=true
 return grain
}
export function casting(opts={}){
 const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.18,map:texture(),...opts})
 if(typeof document!=='undefined'){
  const steel=surfaceMaps('steel')
  if(steel.rough)mat.roughnessMap=steel.rough
  mat.metalness=opts.metalness??.22
 }
 return mat
}
export function bevel(w,h,d){
 const small=Math.min(w,h,d)
 return small<.073?new T.BoxGeometry(w,h,d):new RoundedBoxGeometry(w,h,d,1,Math.min(.046,small*.17))
}
export function finish(geo,density=1){
 const {position:p,color:c,normal:n}=geo.attributes,uv=new Float32Array(p.count*2)
 for(let i=0;i<p.count;i++){
  const x=p.getX(i),y=p.getY(i),z=p.getZ(i)
  uv[i*2]=(x+z*.69)*density;uv[i*2+1]=(y+.56*z-.27*x)*density
  if(c){
   const shade=(.74+.26*Math.min(1,Math.max(0,y*2.7)))*(1+.12*n.getY(i))
   c.setXYZ(i,c.getX(i)*shade,c.getY(i)*shade,c.getZ(i)*shade)
  }
 }
 geo.setAttribute('uv',new T.BufferAttribute(uv,2))
 return geo
}
export {applyMaps}
