import {Raycaster,Vector2} from 'three'

// Capture scenery before transient effects are added. Walls and people occlude labels.
export function focus(scene,blocks,air){
 const ray=new Raycaster(),center=new Vector2(),items=[],visible=[],hits=[]
 const owners=new Map(blocks.filter(b=>b.parts).map(b=>[b.root,b]))
 function visit(obj,owner){
  if(obj===air)return
  owner=owners.get(obj)||owner
  if(obj.isMesh)items.push({obj,owner})
  for(const child of obj.children)visit(child,owner)
 }
 visit(scene)
 const labels=new Map(items.map(({obj,owner})=>[obj,owner]))
 return cam=>{
  cam.updateMatrixWorld()
  scene.updateMatrixWorld()
  ray.setFromCamera(center,cam)
  visible.length=hits.length=0
  for(const {obj} of items){
   let p=obj
   while(p&&p.visible)p=p.parent
   if(!p)visible.push(obj)
  }
  ray.intersectObjects(visible,false,hits)
  return hits.length?labels.get(hits[0].object):null
 }
}
