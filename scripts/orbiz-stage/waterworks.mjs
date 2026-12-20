import * as T from 'three'
import {V} from './foundry.mjs'

export function waterworks(f){
 const {root,w}=f
 w.scene.fog=new T.FogExp2(0xc0e2f4,.0056)
 const sky=new T.Mesh(new T.SphereGeometry(325,32,20),new T.ShaderMaterial({
  uniforms:{time:{value:0}},side:T.BackSide,depthWrite:false,
  vertexShader:`varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec3 dir;uniform float time;
  float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
  float cloud(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
   return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);}
  void main(){vec3 n=normalize(dir);float h=max(n.y,0.);
   vec3 col=mix(vec3(.81,.928,1.),vec3(.21,.56,.905),smoothstep(.0,.64,h));
   vec2 p=n.xz/(h+.12)*1.84+vec2(time*.013,0.);
   float c=.62*cloud(p)+.23*cloud(p*2.7)+.15*cloud(p*6.);
   float a=smoothstep(.53,.56,c)*smoothstep(.012,.14,h);
   vec3 light=mix(vec3(.79,.86,.956),vec3(1.,.992,.951),smoothstep(.54,.65,c));
   gl_FragColor=vec4(mix(col,light,a),1.);
  }`
 }))
 sky.renderOrder=-10;root.add(sky)
 const parts={box:[]},temp=new T.Object3D()
 let seed=105
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function add(shape,x,y,z,X,Y,Z,c,rz=0,ry=0){
  temp.position.set(x,y,z);temp.scale.set(X,Y,Z);temp.rotation.set(0,ry,rz);temp.updateMatrix()
  ;(parts[shape]??=[]).push([temp.matrix.clone(),new T.Color(c)])
 }
 const block=(...a)=>add('box',...a),pipe=(...a)=>add('tube',...a)
 const steel=0x304254,cream=0xe6ddc9,trim=0x586371,brick=0xb35835,yellow=0xffb429,sea=0x5997aa
 function sign(x,y,z,text,width,height,angle=0){
  const c=document.createElement('canvas');c.width=768;c.height=192
  const p=c.getContext('2d');p.fillStyle='#153647';p.fillRect(0,0,768,192);p.fillStyle='#ffb840';p.fillRect(0,0,33,192)
  p.font='900 115px Arial';p.textAlign='center';p.fillStyle='#fff4da';p.fillText(text,393,136,675)
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace
  const m=new T.Mesh(new T.PlaneGeometry(width,height),new T.MeshBasicMaterial({map}))
  m.position.set(x,y,z);m.rotation.y=angle;root.add(m)
 }
 // The concrete spillway and its access bridge stand beyond the service road.
 function dam(x,z){
  block(x,6,z,66,14,7,0xa4a79f)
  block(x,13.2,z,68,.65,8,steel)
  for(const h of [13.95,14.32])block(x,h,z+3.7,66,.095,.095,yellow)
  for(let i=-16;i<=16;i++)block(x+i*2,13.92,z+3.7,.1,.98,.12,yellow)
  for(let i=-3;i<=3;i++){
   const X=x+8*i
   block(X,5.55,z+3.56,6.6,11.1,.4,steel)
   for(let j=0;j<12;j++)block(X,1+j*.74,z+3.86,6,.64,.34,0x43788c)
   block(X,10.36,z+3.83,6.1,.45,.43,yellow)
   block(X,.45,z+4.62,6.26,.28,8,trim)
   block(X+.1,11.74,z+3.83,2,1.5,.4,0xe8c86b)
  }
  for(let j=-4;j<4;j++)block(x+4+j*8,6,z+4.3,1.6,14,2.4,cream)
  for(const X of [x-30,x+30]){
   block(X,8,z+1,5,17,7,0xd3caba);block(X,16,z+1,6.6,2.3,8.5,sea)
   block(X,17.4,z+1,7,.6,9,steel)
   for(let i=-2;i<=2;i++)block(X+i*1.35,16,z+5.32,.11,2.4,.15,steel)
  }
  sign(x,15.2,z+4.6,'УЗЕЛ   07',12,2.72)
 }
 function plant(x,z,dir){
  const front=z+dir*6
  block(x,6,z,34,13,12,brick);block(x,12.77,z,35,.64,13,steel)
  for(let j=0;j<3;j++){
   block(x,4.1+j*4,front,34,.34,.44,cream)
   for(let i=-4;i<=4;i++){
    const X=x+i*3.55,y=2.2+j*4
    block(X,y,front,2.93,2.94,.45,steel)
    block(X,y,front+dir*.25,2.56,2.58,.15,0x7fa7b4)
    for(const k of [-.65,.65])block(X+k,y,front+dir*.36,.075,2.76,.085,steel)
    block(X,y+.14,front+dir*.4,2.6,.095,.08,steel)
   }
  }
  for(let i=-4;i<=4;i+=2)block(x+i*3.55+1.68,6.4,front,.39,12.8,.78,cream)
  block(x-6,3,front+dir,9,6.2,2.4,steel)
  for(let j=0;j<8;j++)block(x-6,.5+j*.65,front+dir*2.25,8.35,.55,.43,0x498f9c)
  sign(x-6,6.85,front+dir*2.24,'НАСОСНАЯ',10,1.78,dir<0?Math.PI:0)
  for(const X of [x+6,x+11]){
   for(let i=0;i<8;i++)pipe(X,13.55+i*1.55,z,2.16-i*.07,1.56,2.16-i*.07,i%2?cream:brick)
   pipe(X,25.44,z,2.1,.53,2.1,steel)
  }
  for(const X of [x-21,x-27]){
   pipe(X,4,z,5.8,8,5.8,0xb7c5c6)
   for(let i=0;i<=4;i++)pipe(X,i*1.93,z,6,.22,6,steel)
   pipe(X,7.21,z,5.91,.79,5.91,yellow)
  }
 }
 for(const d of f.items){
  if(d.t!=='flowLand')continue
  const {x,z}=d.n.root.position,kind=d.p.kind
  if(kind==='dam'){d.n.mesh.visible=false;dam(x,z)}
  if(kind==='mill'){d.n.mesh.visible=false;plant(x,z,z>0?-1:1)}
  if(kind==='ramp'){
   const yaw=d.n.root.rotation.x
   for(let i=-3;i<=3;i++){
    const dz=i*.88
    const y=d.n.root.position.y+.143-dz*Math.sin(yaw)
    const m=new T.Object3D();m.position.set(x,y,z+dz*Math.cos(yaw));m.rotation.x=yaw;m.scale.set(5.45,.013,.126);m.updateMatrix()
    parts.box.push([m.matrix.clone(),new T.Color(i%3===0?yellow:steel)])
   }
  }
 }
 // Trees and low ground cover are batched by shape.
 function tree(x,z,h){
  pipe(x,h*.31,z,h*.091,h*.62,h*.091,0x634733)
  for(let i=0;i<5;i++){
   const a=i*1.58
   add('leaf',x+Math.cos(a)*h*.165,h*(i===4?.86:.64)+random()*.66,z+Math.sin(a)*h*.16,h*.48,h*.53,h*.49,[0x41733f,0x689737,0x558735,0x477748,0x85a83f][i],random(),a)
  }
 }
 for(const sign of [-1,1]){
  for(let i=-10;i<=10;i++)tree(sign*(73+random()*5),i*6+random()*3,6+random()*6)
  for(let i=-11;i<12;i++){
   const x=i*6+random()*2
   if((sign<0&&(x<-54||x>57||x>10&&x<20))||(sign>0&&(x<-43||x>13)))tree(x,sign*(62+random()*3),6+random()*4)
  }
  for(let i=0;i<2;i++){
   const y=2+i*1.25
   pipe(0,y,sign*60,1,135,1,i?0x7d9396:0x9c4839,Math.PI/2)
   for(let k=-13;k<=13;k++){
    pipe(k*5,y,sign*60,1.21,.17,1.21,steel,Math.PI/2)
    if(i===0)block(k*5,1.4,sign*60,.45,3,.5,steel)
   }
  }
  for(let i=0;i<40;i++){
   const x=-68+i*3.5
   block(x,.018,sign*51,2.75,.026,.13,cream)
  }
 }
 for(let i=0;i<910;i++){
  const sign=i%2?1:-1
  const x=i<520?random()*124-62:sign*(49+random()*12),z=i<520?sign*(37.8+random()*12):random()*72-36
  if(z>0&&z<44&&x>-18&&x<5)continue
  for(let j=-1;j<2;j++)add('grass',x+.046*j,.075,z+random()*.09,.064,.11+random()*.15,.039,i%3?0x65903c:0x9cbc4d,j*-.6,random())
 }
 const geo={leaf:new T.DodecahedronGeometry(.55,0),tube:new T.CylinderGeometry(.5,.5,1,16),box:new T.BoxGeometry(),grass:new T.ConeGeometry(.5,1,3)}
 for(const [name,list] of Object.entries(parts)){
  const batch=new T.InstancedMesh(geo[name],new T.MeshStandardMaterial({roughness:.86}),list.length)
  list.forEach(([m,c],i)=>{batch.setMatrixAt(i,m);batch.setColorAt(i,c)})
  batch.receiveShadow=name!=='grass';root.add(batch)
 }
 return t=>{sky.position.copy(w.camera.position);sky.material.uniforms.time.value=t}
}
