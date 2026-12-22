// Offline thumbnail build only. One graphics context, no in-game WebGL previews.
import * as T from 'three'
import {equipment,updateStation} from './equipment.mjs'
import {expand} from './expansion.mjs'
import {stations,mediaIds} from './filtration.mjs'
import {box} from './grid.mjs'

const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,100)
const render=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
render.setSize(512,512)
scene.add(new T.HemisphereLight(0xfffcfa,0xb7d2f6,1.92))
for(const [x,y,z,light,power] of [[-2,4,3,0xfff8ea,2.38],[3,2,-3,0xc0eaff,2.85],[2,1,3,0xeaedff,.65]]){
 const l=new T.DirectionalLight(light,power)
 l.position.set(x,y,z);scene.add(l)
}
expand({filter_advanced:{}})
const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d')
canvas.width=canvas.height=192
ctx.imageSmoothingQuality='high'
window.pics={}
for(const id of [...stations,...mediaIds]){
 const model=equipment(id),station=stations.includes(id)
 if(station)updateStation(model,null,0,false)
 scene.add(model)
 const bounds=new T.Box3().setFromObject(model,true),size=bounds.getSize(new T.Vector3())
 if(station&&(size.x>box({sku:id}).x*2+.01||size.z>box({sku:id}).z*2+.01))throw Error('Footprint '+id)
 const centre=bounds.getCenter(new T.Vector3())
 camera.position.copy(centre).add(new T.Vector3(station?4.7:3.1,station?3.9:3.2,9))
 camera.lookAt(centre);camera.updateMatrixWorld()
 // Fit the projected vertices, so narrow silhouettes can still be recognised in a 42px slot.
 const view=new T.Box3(),point=new T.Vector3()
 model.traverse(o=>{
  if(!o.isMesh||!o.visible)return
  const p=o.geometry.attributes.position
  for(let i=0;i<p.count;i++)view.expandByPoint(point.fromBufferAttribute(p,i).applyMatrix4(o.matrixWorld).applyMatrix4(camera.matrixWorldInverse))
 })
 const span=view.getSize(new T.Vector3()),radius=.55*Math.max(span.x,span.y)
 const at=view.getCenter(new T.Vector3())
 camera.left=at.x-radius;camera.right=at.x+radius;camera.top=at.y+radius;camera.bottom=at.y-radius
 camera.updateProjectionMatrix();render.render(scene,camera)
 ctx.clearRect(0,0,192,192);ctx.drawImage(render.domElement,0,0,192,192)
 window.pics[id]=canvas.toDataURL('image/webp',.94)
 scene.remove(model)
}
render.dispose()
