import * as T from 'three'
import {V} from './city.mjs'
export function distance(o,b){
 return Math.hypot(Math.max(0,Math.abs(o.x-b.x)-b.w/2),Math.max(0,Math.abs(o.y-b.y)-b.h/2),Math.max(0,Math.abs(o.z-b.z)-b.d/2))
}
export function effects(scene,objects,play){
 const bigger=o=>Math.max(...o.scale.toArray())>3;const parts=[],limit=88
 const dust=new T.InstancedMesh(new T.IcosahedronGeometry(1,0),new T.MeshBasicMaterial({color:0xffe7c4,transparent:true,opacity:.27,depthWrite:false}),38)
 dust.frustumCulled=false;scene.add(dust)
 const glow=new T.PointLight(0xffbe47,0,17),wave=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({color:0xffeb9c,transparent:true,depthWrite:false}))
 scene.add(glow,wave);wave.visible=false;dust.count=0
 const tmp=new T.Object3D()
 let age=9
 const fx={count:0,kick:0,parts,limit}
 function discard(i){const part=parts.splice(i,1)[0];scene.remove(part.o)}
 fx.burst=(near,origin,success)=>{
  if(success){near.gone=true;near.root.visible=false;fx.count++}
  age=0;fx.kick=.26
  play();glow.position.copy(origin);wave.position.copy(origin);wave.material.color.set(success?0xffdb51:0xff4876)
  if(!success)return
  for(const src of near.parts.slice(0,54)){
   if(parts.length>=limit)discard(0)
   const o=src.clone();o.position.add(near.root.position);if(bigger(o))o.scale.clampScalar(.06,3);scene.add(o)
   parts.push({o,base:o.scale.clone(),v:V(Math.random()*9-4.5,2+Math.random()*5,Math.random()*9-4.5),life:2.4+Math.random()*1.1,spin:Math.random()*6-3})
  }
  return true
 }
 fx.update=dt=>{
  age+=dt;fx.kick=Math.max(0,fx.kick-dt)
  glow.intensity=160*Math.max(0,1-age*6);wave.visible=age<.34;wave.scale.setScalar(.3+age*18);wave.material.opacity=Math.max(0,.62-age*1.9)
  dust.count=age<1.6?38:0
  for(let i=0;i<dust.count;i++){
   const a=i*2.39,r=(1+age*3)*(1+i%4*.25)
   tmp.position.set(Math.sin(a)*r,age*(.5+i%5)-.4,Math.cos(a)*r).add(glow.position)
   tmp.scale.setScalar((.58+age*.9)*(1-age/1.6));tmp.updateMatrix();dust.setMatrixAt(i,tmp.matrix)
  }
  if(dust.count)dust.instanceMatrix.needsUpdate=true
  for(let i=parts.length-1;i>=0;i--){
   let p=parts[i];p.life-=dt;if(p.life<=0){discard(i);continue}
   p.v.y-=13*dt;p.o.position.addScaledVector(p.v,dt)
   if(p.o.position.y<.24){p.o.position.y=.24;p.v.y=Math.abs(p.v.y)*.25;p.v.multiplyScalar(.82);p.spin*=.75}
   p.o.rotation.x+=dt*p.spin;p.o.rotation.z+=dt*p.spin*.7
   p.o.scale.copy(p.base).multiplyScalar(Math.min(1,p.life*1.6))
  }
 }
 fx.reset=()=>{while(parts.length)discard(0);fx.count=0;fx.kick=0;age=9;fx.update(0);for(let b of objects)if(b.parts){b.gone=false;b.root.visible=true}}
 return fx
}
