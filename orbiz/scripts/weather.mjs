import * as T from 'three'
export function weather(f,hud){
 const g=f.net,w=f.w,sun=w.sun.intensity,ambient=w.ambient.intensity
 const n=620,data=new Float32Array(n*6),geo=new T.BufferGeometry()
 geo.setAttribute('position',new T.BufferAttribute(data,3))
 const rain=new T.LineSegments(geo,new T.LineBasicMaterial({color:0xc2ecff,transparent:true,opacity:.46,depthWrite:false}))
 rain.frustumCulled=false;rain.visible=false;f.root.add(rain)
 const shade=document.createElement('div')
 shade.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(#1b3554b5,#182e4826 57%,transparent);display:none;z-index:-1'
 hud.append(shade)
 const box=document.createElement('div')
 box.style.cssText='position:absolute;top:69px;left:16px;background:#102839d9;color:#dbf7ff;border-radius:8px;padding:6px 9px;font:600 13px "Segoe UI";display:none'
 hud.append(box)
 const tick=g.tick,draw=f.draw
 g.tick=dt=>{
  if(dt>0&&!g.s.won){
   const s=g.s,t=s.elapsed%235
   f.rain=Math.min(1,Math.max(0,Math.min((t-114)/9,(171-t)/11)))
   if(!f.guest&&f.rain&&!g.gate){
    const v=Math.min(3.2*f.rain*dt,Math.max(0,g.zones[1].capacity-s.level[1]))
    s.level[1]+=v;s.rainfall=(s.rainfall||0)+v
   }
  }
  tick(dt)
 }
 const wrap=v=>v-Math.floor(v)
 f.draw=(dt,paused)=>{
  draw(dt,paused)
  const k=f.rain||0,t=g.s.elapsed,cam=w.camera.position
  w.sun.intensity=sun*(1-.65*k);w.ambient.intensity=ambient*(1-.21*k)
  rain.visible=k>.01;shade.style.display=box.style.display=rain.visible&&!paused?'block':'none'
  if(!rain.visible)return
  shade.style.opacity=k;box.textContent=g.gate?'Дождь · шлюз открыт':'Дождь  +'+(3.2*k).toFixed(1)+' л/с'
  rain.material.opacity=k*.56
  const inside=cam.z>42&&cam.z<51&&cam.y<3.7&&(Math.abs(cam.x-3)<4||Math.abs(cam.x+4)<2.6)
  rain.visible=!inside
  if(inside||paused)return
  rain.position.copy(cam)
  for(let i=0;i<n;i++){
   const j=i*6,x=wrap(i*.618034+t*.093)*22-11,z=wrap(i*.354235+t*.041)*22-11,y=wrap(i*.7323-t*(1.4+(i%7)*.04))*13-5
   data[j]=x;data[j+1]=y;data[j+2]=z
   data[j+3]=x+.056;data[j+4]=y-.42;data[j+5]=z+.021
  }
  geo.attributes.position.needsUpdate=true
 }
 f.events.signal.addEventListener('abort',()=>{w.sun.intensity=sun;w.ambient.intensity=ambient},{once:true})
}
