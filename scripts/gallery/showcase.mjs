import * as T from 'three'
import {alps} from './alps.mjs'
import {V,cluster} from './shapes.mjs'

import {district} from './district.mjs'
import {basin} from './basin.mjs'
const creators={hornli:alps,district,below:basin}
const restrict=(v,min,max)=>Math.max(min,Math.min(v,max))
class Stage{
 constructor(node){
  const renderer=this.renderer=new T.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
  renderer.setClearColor(0,0)
  renderer.domElement.setAttribute('aria-hidden','true')
  this.node=node
  this.groups=new Map()
  this.world=new T.Scene()
  this.camera=new T.OrthographicCamera(-1,1,1,-1,.1,65)
  const add=(color,i,x,y,z)=>{const a=new T.DirectionalLight(color,i);a.position.set(x,y,z);this.world.add(a);return a}
  this.key=add(0xffddb5,2.38,-6,9,5)
  this.rim=add(0x9cadff,2.76,1,3,-6)
  this.key.castShadow=true
  renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;renderer.shadowMap.autoUpdate=false
  Object.assign(this.key.shadow.camera,{left:-7,right:7,bottom:-7,top:7,near:.1,far:30})
  this.key.shadow.mapSize.set(1024,1024);this.key.shadow.normalBias=.023;this.key.shadow.bias=-.00043
  this.world.add(new T.HemisphereLight(0xd0e4ff,0xa08cce,1.34))
  this.time=0;this.theta=0;this.elevation=0;this.focus={x:0,y:0};this.parallax={x:0,y:0}
  this.input=null;this.last=0;this.paused=true;this.seen=true;this.step=0
  renderer.domElement.addEventListener('webglcontextlost',e=>{
   e.preventDefault();this.lost=true;this.node.classList.remove('rendered');cancelAnimationFrame(this.step)
  })
  renderer.domElement.addEventListener('webglcontextrestored',()=>{
   this.lost=false;this.node.classList.add('rendered');this.paint(true)
  })
  node.append(renderer.domElement)
  this.resize=new ResizeObserver(()=>this.paint(true));this.resize.observe(node)
  this.visibility=new IntersectionObserver(([item])=>{this.seen=item.isIntersecting;this.paint(true)})
  this.visibility.observe(node)
  document.addEventListener('visibilitychange',()=>this.paint(true))
  node.addEventListener('pointerdown',e=>{
   if(e.button!==0)return
   this.input={x:e.clientX,y:e.clientY,a:this.theta,b:this.elevation}
   node.setPointerCapture(e.pointerId)
  })
  node.addEventListener('lostpointercapture',()=>this.input=null)
  node.addEventListener('pointermove',e=>{
   if(this.input){
    this.theta=this.input.a-4.1*(e.clientX-this.input.x)/Math.max(node.clientWidth,1)
    this.elevation=restrict(this.input.b+(e.clientY-this.input.y)*.003,-.18,.54)
    this.paint(true)
   }
  })
  node.addEventListener('dblclick',()=>{this.theta=this.elevation=0;this.paint(true)})
  node.addEventListener('keydown',e=>{
   if(e.key==='Home')this.theta=this.elevation=0
   else if(e.key==='ArrowRight')this.theta-=.21
   else if(e.key==='ArrowLeft')this.theta+=.21
   else if(e.key==='ArrowUp')this.elevation=Math.min(.54,this.elevation+.09)
   else if(e.key==='ArrowDown')this.elevation=Math.max(-.18,this.elevation-.09)
   else return
   e.preventDefault();e.stopPropagation();this.paint(true)
  })
  const box=node.closest('section')||node
  box.addEventListener('pointermove',e=>{
   if(e.pointerType==='touch'||this.input||this.paused)return
   const r=box.getBoundingClientRect()
   this.focus.x=(e.clientX-r.left)/r.width-.5;this.focus.y=(e.clientY-r.top)/r.height-.5
  },{passive:true})
  box.addEventListener('pointerleave',()=>{this.focus.x=this.focus.y=0})
 }
 select(id,paused=false){
  if(!creators[id])return
  const swap=this.id&&id!==this.id
  this.id=id;this.paused=paused
  if(!this.groups.has(id)){
   const root=cluster(this.world),obj=creators[id](root)
   this.groups.set(id,{...obj,root})
  }
  for(const [key,model] of this.groups)model.root.visible=id===key
  if(swap||!this.active)this.theta=this.elevation=0
  this.active=this.groups.get(id);this.renderer.shadowMap.needsUpdate=true
  this.key.color.setHex(this.active.sun??0xffd5b9)
  this.rim.color.setHex(this.active.rim??0x9db6ff)
  this.paint(true)
  this.node.classList.add('rendered')
 }
 paint(force=false){
  cancelAnimationFrame(this.step)
  if(!this.active||!this.seen||this.lost||document.hidden)return
  const t=performance.now(),dt=Math.min(.067,(t-this.last)/1000)
  if(!this.paused)this.step=requestAnimationFrame(()=>this.paint())
  if(!force&&dt<1/31)return
  const {clientWidth:w,clientHeight:h}=this.node
  if(!w||!h)return
  const ratio=Math.min(devicePixelRatio,1.7,1480/w)
  const width=Math.round(w*ratio),height=Math.round(h*ratio)
  if(this.renderer.domElement.width!==width||this.renderer.domElement.height!==height)this.renderer.setSize(width,height,false)
  this.last=t
  if(!this.paused)this.time+=dt
  const {root,span,yaw,pitch,center,tick}=this.active,ar=w/h
  const half=Math.max(span,11.38/ar)*.5
  const cam=this.camera
  cam.top=half;cam.bottom=-half;cam.right=half*ar;cam.left=-cam.right
  cam.updateProjectionMatrix()
  const t0=this.time
  if(this.paused)this.parallax={x:0,y:0}
  else for(const k of ['x','y'])this.parallax[k]+=(this.focus[k]-this.parallax[k])*(1-Math.exp(-dt*5))
  const az=yaw+this.theta+Math.sin(t0*.26)*.122+this.parallax.x*.45
  const elev=pitch+this.elevation-this.parallax.y*.055
  cam.position.set(Math.sin(az)*Math.cos(elev)*22,Math.sin(elev)*22+center,Math.cos(az)*Math.cos(elev)*22)
  cam.lookAt(0,center,0)
  cam.position.y-=Math.sin(t0*1.1)*.063;tick(t0)
  this.renderer.render(this.world,cam)
 }
}
window.OrbizStage=Stage
