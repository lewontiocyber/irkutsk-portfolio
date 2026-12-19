import * as T from 'three'
import font from './tomorrow.mjs'
let loaded
function plane(parent,w,h,x,y,z,width,height,flip=false){
 const canvas=document.createElement('canvas')
 canvas.width=width;canvas.height=height
 const map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace;map.anisotropy=8
 const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,toneMapped:false}))
 m.position.set(x,y,z);if(flip)m.rotation.y=Math.PI
 parent.add(m)
 return [canvas.getContext('2d'),map]
}
export function plaque(parent,text,w,h,x,y,z,flip=false,bg='#102e3e',color='#fff1cd'){
 const width=1024,height=Math.round(width*h/w)
 const [ctx,map]=plane(parent,w,h,x,y,z,width,height,flip)
 ctx.fillStyle=bg;ctx.fillRect(0,0,width,height)
 ctx.font='900 '+Math.round(height*.66)+'px "Segoe UI", Arial'
 ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
 ctx.fillText(text,width/2,height*.47,width*.92);map.needsUpdate=true
}
export function signage(f){
 for(const d of f.props){
  if(d.p.kind==='market'){
   d.tag?.removeFromParent()
   const m=d.model
   const frame=new T.Mesh(new T.BoxGeometry(1.76,.36,.065),new T.MeshStandardMaterial({color:0x182934}))
   frame.position.set(0,2.34,0);m.add(frame)
   for(const side of [-1,1])plaque(m,'ПРИЁМ ВОДЫ',1.69,.303,0,2.34,side*.034,side<0,'#12485c','#cdfae5')
  }
  if(d.p.kind==='gauge')board(f,d)
 }
}
function board(f,d){
 const g=f.net,m=d.model
 m.clear();m.scale.set(1,1,1)
 const steel=new T.MeshStandardMaterial({color:0x4d5259})
 const box=(parent,w,h,depth,y,z,mat,x=0)=>{
  const o=new T.Mesh(new T.BoxGeometry(w,h,depth),mat);o.position.set(x,y,z);parent.add(o)
 }
 const post=new T.Mesh(new T.CylinderGeometry(.02,.02,.81,24),steel);post.position.y=.405;m.add(post)
 box(m,.14,.015,.14,.0075,0,steel)
 const face=new T.Group();face.position.y=.83;face.rotation.x=-Math.PI/4;m.add(face)
 box(face,.96,.46,.016,0,0,new T.MeshStandardMaterial({color:0x0d141f}))
 for(const side of [-1,1]){
  box(face,.978,.018,.022,side*.23,0,steel)
  box(face,.018,.46,.022,0,0,steel,side*.48)
 }
 const [ctx,map]=plane(face,.96,.46,0,0,.012,960,460)
 ctx.scale(.5,.5)
 if(!loaded){
  const ff=new FontFace('TomorrowGauge','url('+font+')')
  document.fonts.add(ff);loaded=ff.load().catch(()=>null)
 }
 let last='',nextPaint=0,sampleTime=0,samples=[],rate=0
 const line=(str,y,size,color,stroke=false)=>{
  ctx.font=size*2.3+'px TomorrowGauge, Arial, sans-serif'
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle=color
  if(stroke){ctx.lineWidth=28;ctx.lineJoin='round';ctx.strokeStyle='#080f1a';ctx.strokeText(str,960,y,1780)}
  ctx.fillText(str,960,y,1780)
 }
 d.update=()=>{
  const time=g.s.elapsed,liters=g.s.level[1],ratio=g.ratio(1)
  if(time<sampleTime-1){samples=[];sampleTime=0;rate=0}
  if(time>=sampleTime){
   sampleTime=time+1;samples.push([time,liters]);if(samples.length>11)samples.shift()
   const [start,initial]=samples[0]
   rate=Math.round(Math.max(0,initial-liters)/Math.max(1,time-start))
  }
  if(last&&time<nextPaint&&time>=nextPaint-.25&&liters>0)return
  nextPaint=time+.25
  const whole=Math.floor(liters+1e-8)
  const key=whole+':'+rate
  if(key===last)return
  last=key
  ctx.fillStyle='#0d141f';ctx.fillRect(0,0,1920,920)
  ctx.fillStyle='#242e38';ctx.fillRect(90,130,1740,260)
  ctx.fillStyle='#5cb8f2';ctx.fillRect(90,130,1740*ratio,260)
  line((100*ratio).toFixed(2)+'%',268,104,'#f5faff',true)
  line('Осталось: '+whole.toLocaleString('ru-RU')+' л',550,52,'#d9e0e6')
  line('Скорость: '+rate+' л/с',760,48,'#73d9ff')
  map.needsUpdate=true
 }
 d.update()
 loaded.then(()=>{last='';d.update()})
}
