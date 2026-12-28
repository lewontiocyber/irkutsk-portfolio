import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
export function group(root,x=0,y=0,z=0){
 const g=new T.Group();g.position.set(x,y,z);root.add(g);return g
}
// Bake static parts together in local coordinates, preserving articulated pivots.
export function kit(root){
 const parts=[]
 function add(geo,c,x,y,z,rx=0,ry=0,rz=0){
  if(geo.index){const a=geo.toNonIndexed();geo.dispose();geo=a}
  geo.rotateX(rx);geo.rotateY(ry);geo.rotateZ(rz);geo.translate(x,y,z)
  for(const name of Object.keys(geo.attributes))if(!['position','normal'].includes(name))geo.deleteAttribute(name)
  const color=new T.Color(c),arr=new Float32Array(geo.attributes.position.count*3)
  for(let i=0;i<arr.length;i+=3)color.toArray(arr,i)
  geo.setAttribute('color',new T.BufferAttribute(arr,3));parts.push(geo)
 }
 return {
  box:(c,x,y,z,w,h,d,...rot)=>add(new T.BoxGeometry(w,h,d),c,x,y,z,...rot),
  tube:(c,x,y,z,r,h,...rot)=>add(new T.CylinderGeometry(r,r,h,18),c,x,y,z,...rot),
  ball:(c,x,y,z,w,h,d,...rot)=>add(new T.SphereGeometry(1,18,12).scale(w,h,d),c,x,y,z,...rot),
  finish(){
   const mesh=new T.Mesh(mergeGeometries(parts),new T.MeshStandardMaterial({vertexColors:true,roughness:.68,metalness:.1}))
   for(const p of parts)p.dispose()
   parts.length=0;mesh.receiveShadow=true;root.add(mesh);return mesh
  }
 }
}
