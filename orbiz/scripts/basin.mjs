import {valley,reflections} from './valley.mjs'
import {tunePlay} from './perf.mjs'
import {finish,casting} from './finish.mjs'
import {plaque,signage} from './signage.mjs'
import {shore} from './shore.mjs'
import {weather} from './weather.mjs'
import {lake} from './lake.mjs'
import {store} from './store.mjs'
import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {campaign} from './campaign.mjs'
import meshes from './basin.json'
// Optional settings on the station's start stack. Older saves use the same defaults.
if(typeof definitions!=='undefined'&&typeof field==='function')Object.assign(definitions,{
 flowTankRate:['flow3','Расход на выходе бака, л/с',field('n',20,1,200)],
 flowBottleTime:['flow3','Розлив одной бутылки, с',field('n',1,.1,60)],
 flowFloodTime:['flow3','Финальный сброс воды, с',field('n',9,3,30)]
})
import {finale} from './cinema.mjs'
import {district} from './district.mjs'
window.studioValley=valley
window.installBasin=f=>{
 tunePlay(f)
 const g=f.net,shop=[...f.w.nodes.values()].find(n=>n.a.name==='Магазин')
 if(!shop)return
 const setting=(type,def,min,max)=>{
  for(const {a} of f.w.nodes.values())for(const stack of a.scripts||[]){
   if(stack[0]?.type!=='start')continue
   const n=Number(stack.find(b=>b.type===type)?.params?.n)
   if(Number.isFinite(n))return T.MathUtils.clamp(n,min,max)
  }
  return def
 }
 f.tankRate=setting('flowTankRate',20,1,200)
 f.bottleTime=setting('flowBottleTime',1,.1,60)
 f.floodSeconds=setting('flowFloodTime',9,3,30)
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
 const dam=new T.Mesh(finish(mergeGeometries(list),.49),casting({roughness:.72,metalness:.035}))
 dam.name='oldDam';dam.receiveShadow=dam.castShadow=true;f.root.add(dam);list.length=0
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
 // Service counter, tread strips, light housings and louvres.
 for(let i=-11;i<=11;i++){
  box(i*.21,.641,-.479,.174,.854,.036,'245063')
  box(i*.21,.655,-.502,.01,.781,.009,'446c75')
 }
 for(const a of [-1,1]){
  // Back the intake grille against the outside wall, clear of the entrance.
  box(a*3.963,1.86,-2.36,.146,.87,1.39,'142e39')
  for(let i=0;i<5;i++)box(a*4.044,1.615+.129*i,-2.36,.079,.055,1.196,'72959d')
  for(const z of [-3.005,-1.715])box(a*4.038,1.86,z,.103,.887,.082,'cf952d')
  for(let j=0;j<4;j++)box(a*3.65,.333+j*.254,-3.9,.282,.113,.296,'1b3242')
  box(a*2.15,3.151,-4.792,1.35,.094,.36,'1a3849')
  box(a*2.15,3.097,-4.841,1.22,.034,.269,'ffe3a3')
 }
 for(let i=0;i<7;i++){
  const z=-5.7-i*.88
  box(0,.062,z,2.13,.017,.527,'53666d')
  for(const x of [-.935,.935])box(x,.075,z,.082,.01,.5,'ffbc30')
 }
 const m=new T.Mesh(finish(mergeGeometries(list),.49),casting({roughness:.72,metalness:.035}))
 m.receiveShadow=true;m.castShadow=true;f.root.add(m)
 plaque(f.root,'МАГАЗИН',4,.68,origin.x,3.54,origin.z-5.096,true)
 const inside=()=>{const p=f.w.player.root.position;return Math.abs(p.x-origin.x)<3.55&&p.z>=origin.z-3.85&&p.z<=origin.z-.55&&Math.abs(p.y-1)<1.1}
 const sheet=f.w.canvas.parentElement.querySelector('.pit-sheet'),hud=sheet.parentElement.parentElement
 store(f,inside,hud,sheet)
 signage(f)
 valley(f)
 lake(f)
 reflections(f)
 shore(f)
 weather(f,hud)
 campaign(f,hud)
 district(f,hud,origin)
 finale(f,hud)
}
