import * as T from 'three'
export const step=.5
import {variants,modelScale} from './expansion.mjs'
export const box=u=>{
 let [x,z]=({tank_mini:[1,1],tank_small:[1,1],tank_drum:[1,1],tank_poly:[2,2],tank_ibc:[1.5,1.5],hand_pump:[.5,.5],hand_pump_adv:[1.5,1],hand_pump_heavy:[1.5,1],hand_crank:[1.5,1],auto_pump:[1,.5],pump_submersible:[1.5,1],pump_diesel:[1.5,1],pump_industrial:[1.5,1.5],pump_siphon:[2,2],power_bank:[1,.5],power_bank_charge:[1,.5],filter_primitive:[1,1],filter_auto:[1.5,1],filter_advanced:[1.5,1],ice_station:[2,1.5],bottling_line:[2,1],conveyor:[1,.5],conveyor_conduit:[1,1],storage_box_m:[1.5,1]})[variants[u.sku]?.base||u.sku]||[1,1]
 if(u.sku?.startsWith("works_")){x=2;z=1.5}
 const scale=modelScale(u.sku)
 x=Math.ceil(x*scale*2)/2;z=Math.ceil(z*scale*2)/2
 if(u.sku==="conveyor" &&u.r>=Math.PI)z=1
 if(Math.round((u.r||0)/(Math.PI/2))%2)[x,z]=[z,x]
 return {x:x/2,z:z/2}
}
export const dock={x:-5.43,z:46.75}
export function atInlet(u){
 const r=box(u),edge=u.z+r.z
 return Math.abs(u.y)<.2&&Math.abs(u.x-dock.x)<r.x+.34&&edge>=dock.z-.03&&edge<47.31
}
export const cell={x:.25,z:.25}
export const snap=(n,r=.25)=>Math.round((n-r+.25)/step)*step+r-.25
export function overlaps(a,b,ra=box(a),rb=box(b)){
 return Math.abs(a.x-b.x)<ra.x+rb.x-.01&&Math.abs(a.z-b.z)<ra.z+rb.z-.01
}
export function adjacent(a,b,ra=box(a),rb=box(b)){
 const x=Math.abs(a.x-b.x)-ra.x-rb.x,z=Math.abs(a.z-b.z)-ra.z-rb.z
 if(Math.abs(a.y-b.y)>=.38)return false
  if(Math.abs(x)<.035&&z<-.06||Math.abs(z)<.035&&x<-.06)return true
  // Older farms used a one-metre pad. Preserve its contacts on existing maps.
  if(x>=0||z>=0)return false
  const oldA=a.sku?.startsWith('wind_farm')&&ra.x>.5
  const oldB=b.sku?.startsWith('wind_farm')&&rb.x>.5
  if(!oldA&&!oldB)return false
  const pad={x:.5,z:.5}
  return adjacent(a,b,oldA?pad:ra,oldB?pad:rb)
}
export function placement(f,inv){
 const w=f.w,ray=new T.Raycaster(),down=new T.Vector3(0,-1,0)
 const blocks=f.blocks.filter(n=>n.collider).map(n=>[n,new T.Box3().setFromObject(n.mesh)])
 const footprint=(pt,r,ignoreLine=false)=>{
  if(Math.abs(pt.x)+r.x>91||Math.abs(pt.z)+r.z>60.5)return 'За оградой'
  if(pt.y<f.net.height-.01)return 'Под водой'
  if(overlaps(pt,{x:3,z:46},r,{x:4.15,z:4.6})||overlaps(pt,{x:9,z:45},r,{x:1,z:.58}))return 'Здесь постройка'
  if(overlaps(pt,w.player.spawn,r,{x:.54,z:.54}))return 'Место старта'
  for(const x of [-r.x+.035,r.x-.035])for(const z of [-r.z+.035,r.z-.035]){
   ray.set(new T.Vector3(pt.x+x,pt.y+1,pt.z+z),down)
   const hit=ray.intersectObjects(f.surfaces,false)[0]
   if(!hit||Math.abs(hit.point.y-pt.y)>.07)return 'Край или уклон'
  }
  for(const [n,b] of blocks)if(n.collider?.isEnabled()&&b.max.y>pt.y+.03&&b.min.y<pt.y+(ignoreLine?.19:2)&&pt.x+r.x>b.min.x&&pt.x-r.x<b.max.x&&pt.z+r.z>b.min.z&&pt.z-r.z<b.max.z)return 'Мешает объект'
  if(f.net.units.some(u=>u!==f.moving&&!(ignoreLine&&u.sku?.startsWith('conveyor'))&&overlaps(pt,u,r)))return 'Занято'
  if(!ignoreLine&&['motor','hand'].includes(f.catalog[inv.slot()?.id]?.kind)&&Math.hypot(Math.max(0,Math.abs(pt.x)-48-r.x),Math.max(0,Math.abs(pt.z)-36-r.z))>2.6)return 'Поставь насос у кромки воды'
  if(!ignoreLine&&!inv.slot()?.id?.startsWith('conveyor')&&f.net.s.conduits?.some(c=>overlaps(pt,c,r,cell)))return 'Мешает труба или провод'
  return ''
 }
 f.grid=true
 overlay(f)
 f.check=pt=>footprint(pt,box({sku:inv.slot()?.id,r:f.rotation}))
 f.spot=()=>{
  const a=w.player.root.position,r=box({sku:inv.slot()?.id,r:f.rotation})
  ray.setFromCamera({x:0,y:0},w.camera)
  const hit=ray.intersectObjects(f.surfaces,false)[0]
  const pt=hit&&hit.distance<8?hit.point.clone():new T.Vector3(a.x-Math.sin(w.yaw)*3,a.y,a.z-Math.cos(w.yaw)*3)
  pt.x=snap(pt.x,r.x);pt.z=snap(pt.z,r.z)
  if(['conveyor','conveyor_conduit'].includes(inv.slot()?.id)){
   let best=.56,lock
   // The intake rollers start on a grid boundary. Pull the last segment to the port.
   const inlet={x:snap(dock.x,r.x),z:dock.z-r.z}
   if(Math.abs(pt.x-inlet.x)<=.55&&Math.abs(pt.z-inlet.z)<=.76&&!f.net.units.some(o=>o!==f.moving&&overlaps(inlet,o,r))){
    best=0;lock=inlet
   }
   for(const u of f.net.units)if(u.sku?.startsWith('conveyor')){
    const b=box(u)
    for(const side of [-1,1])for(const axis of ['x','z']){
     const candidate={x:u.x,z:u.z};candidate[axis]+=side*(r[axis]+b[axis])
     const d=Math.hypot(candidate.x-pt.x,candidate.z-pt.z)
     if(d<best&&!f.net.units.some(o=>overlaps(candidate,o,r))){best=d;lock=candidate}
    }
   }
   if(lock)Object.assign(pt,lock)
  }
  ray.set(new T.Vector3(pt.x,a.y+2,pt.z),down)
  const floor=ray.intersectObjects(f.surfaces,false)[0]
  if(floor)pt.y=floor.point.y
  let error=overlaps(pt,a,r,{x:.42,z:.42})?'Слишком близко':footprint(pt,r)
  f.showCells(pt,r,!!error)
  f.ghost.position.copy(pt);f.ghost.rotation.y=f.rotation
  f.previewMaterial.color.set(error?0xff4930:0x50ffab)
  return {error,pos:{x:pt.x,y:pt.y,z:pt.z,r:f.rotation}}
 }
 return footprint
}
function overlay(f){
 const uniforms={extent:{value:new T.Vector2()},invalid:{value:0},wet:{value:0}}
 const mesh=new T.Mesh(new T.PlaneGeometry(10,10).rotateX(-Math.PI/2),new T.ShaderMaterial({
  uniforms,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2,
  vertexShader:`varying vec2 local,world;
   void main(){
    vec4 p=modelMatrix*vec4(position,1.);
    local=position.xz;world=p.xz;gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:`varying vec2 local,world;
   uniform vec2 extent;uniform float invalid,wet;
   void main(){
    vec2 grid=abs(fract(world*2.)-.5)*.5;
    vec2 d=abs(local)-extent;
    float rim=max(d.x,d.y),distanceToLine=min(grid.x,grid.y);
    float aa=clamp(length(fwidth(local)),.002,.048);
    float edge=1.-smoothstep(.008,.015+aa,abs(rim));
    float glow=exp(-abs(rim)*19.);
    float line=1.-smoothstep(.002,.005+aa,distanceToLine);
    float dots=1.-smoothstep(.012,.024+aa,length(grid));
    float fade=1.-smoothstep(1.65,4.85,length(local));
    if(wet>.5&&abs(world.x)<48.&&abs(world.y)<36.&&rim>.04)discard;
    vec3 tint=mix(vec3(.16,1.,.68),vec3(1.,.22,.095),invalid);
    vec3 rgb=mix(vec3(.25,.85,1.),tint,1.-smoothstep(.012,.08,rim));
    gl_FragColor=vec4(mix(rgb,vec3(1.),.48*edge+.28*dots),fade*min(.98,.048+.49*line+.38*dots+.22*step(rim,0.)+.64*edge+.32*glow));
   }`
 }))
 mesh.visible=false;mesh.renderOrder=5;f.root.add(mesh)
 const label=document.createElement('div')
 label.style.cssText='position:absolute;left:50%;top:36%;transform:translate(-50%,-50%);padding:5px 11px;border:1px solid currentColor;border-radius:8px;background:#071e2af0;font:700 13px Segoe UI;white-space:nowrap;pointer-events:none'
 const hud=f.w.canvas.parentElement.querySelector('.pit-sheet').parentElement.parentElement
 hud.append(label);label.hidden=true
 f.hideCells=()=>{mesh.visible=false;label.hidden=true}
 f.showCells=(p,r,error)=>{
  if(f.w.ui.paused())return
  mesh.visible=true;mesh.position.set(p.x,p.y+.014,p.z)
  uniforms.extent.value.set(r.x,r.z);uniforms.invalid.value=+error
  uniforms.wet.value=+(p.y>=-.01&&f.net.height> -11.9)
  label.hidden=false;label.style.color=error?'#ff957c':'#76ffce'
  const txt=(r.x*4)+' × '+(r.z*4)+' кл.   ·   '+(r.x*2)+' × '+(r.z*2)+' м'
  if(label.textContent!==txt)label.textContent=txt
 }
 f.events.signal.addEventListener('abort',()=>label.remove(),{once:true})
}
