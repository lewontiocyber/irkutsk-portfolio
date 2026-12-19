import {plaque,signage} from './signage.mjs'
import {lake} from './lake.mjs'
import {store} from './store.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import meshes from './basin.json'
window.installBasin=f=>{
 const g=f.net,shop=[...f.w.nodes.values()].find(n=>n.a.name==='Магазин')
 if(!shop)return
 const origin=shop.root.position
 const list=[]
 function add(geo,m,c){
  if(geo.index)geo=geo.toNonIndexed()
  geo.applyMatrix4(m);geo.deleteAttribute('uv')
  const colors=[],color=new T.Color('#'+c)
  for(let i=0;i<geo.attributes.position.count;i++)colors.push(...color.toArray())
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));list.push(geo)
 }
 for(const [k,t,size,c] of meshes){
  const [a,b,d,e,h,i,j,l,n,x,y,z]=t
  if(z>-40)continue
  const geo=k==='C'?new T.CylinderGeometry(...size,20):k==='S'?new T.SphereGeometry(size[0],12,8):new T.BoxGeometry(...size)
  if(k==='P'){
   const v=geo.attributes.position
   for(let q=0;q<v.count;q++)if(v.getY(q)>0)v.setX(q,-size[0]/2+.08*Math.sign(v.getX(q)))
   geo.computeVertexNormals()
  }
  add(geo,new T.Matrix4().set(a,b,d,x,e,h,i,y,j,l,n,z,0,0,0,1),c)
 }
 const box=(x,y,z,w,h,d,c)=>add(new T.BoxGeometry(w,h,d),new T.Matrix4().makeTranslation(x+origin.x,y,z+origin.z),c)
 box(0,.041,-1.99,7.64,.08,7.8,'869797')
 box(0,3.54,-5,8.5,.9,.18,'133347')
 box(0,3,-5,8.4,.11,.21,'ffbb43')
 box(0,1.14,0,5.25,.13,1.18,'edac46')
 for(let side of [-1,1]){
  box(side*3.65,1.55,-3.9,.26,3.1,.26,'ffac29')
  for(let i=0;i<6;i++)box(side*3.9,1.8,-3.8+i, .28,3.6,.045,'123646')
  for(let y of [.65,1.65,2.65]){
   box(side*2.35,y,1.55,2.3,.12,.68,'d28b40')
   for(let i=0;i<5;i++)box(side*(1.55+i*.4),y+.34,1.5,.3,.56,.34,['2bbbaf','ffc245','f07343'][Math.floor(y)])
  }
 }
 for(let x of [-1,1]){
  box(x,1.58,0,.98,.69,.16,'10202a');box(x,1.58,-.09,.86,.54,.04,'46dcbc')
  box(x,1.27,-.32,.82,.08,.28,'122535')
 }
 for(let j=0;j<7;j++)box(0,.034,-5.7-j*.88,2.2,.045,.58,'bfab86')
 const m=new T.Mesh(mergeGeometries(list),new T.MeshStandardMaterial({vertexColors:true,roughness:.83}))
 m.receiveShadow=true;m.castShadow=true;f.root.add(m)
 plaque(f.root,'МАГАЗИН',4,.68,origin.x,3.54,origin.z-5.096,true)
 const inside=()=>{const p=f.w.player.root.position;return Math.abs(p.x-origin.x)<3.55&&p.z>=origin.z-3.85&&p.z<=origin.z-.55&&Math.abs(p.y-1)<1.1}
 const sheet=f.w.canvas.parentElement.querySelector('.pit-sheet'),hud=sheet.parentElement.parentElement
 store(f,inside,hud,sheet)
 signage(f)
 lake(f)
}
