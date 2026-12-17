import * as T from 'three'
import {chain} from './flow.mjs'
const navy=0x143246,cream=0xfff0cc,coral=0xf55836,brass=0xffae25,aqua=0x49ffda;
export function decorate(f){
 const {w,net:g,items}=f,root=new T.Group(),mats=new Map(),geos=new Map(),white=new T.Color(cream);
 w.scene.add(root);w.parts.push(root);w.scene.fog=new T.FogExp2(0xc3e6ee,.016);
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 function mesh(parent,key,col,x,y,z,X,Y,Z){
  if(!mats.has(col))mats.set(col,new T.MeshStandardMaterial({color:col,roughness:.48,metalness:.16}));
  if(!geos.has(key))geos.set(key,key==='tube'?new T.CylinderGeometry(.5,.5,1,20):key==='ring'?new T.TorusGeometry(.45,.065,6,24):key==='cone'?new T.ConeGeometry(.5,1,7):new T.BoxGeometry());
  const m=new T.Mesh(geos.get(key),mats.get(col));m.position.set(x,y,z);m.scale.set(X,Y,Z);parent.add(m);return m
 }
 const box=(...a)=>mesh(root,'box',...a),tube=(...a)=>mesh(root,'tube',...a);
 function line(a,b,r,c){
  const v=b.clone().sub(a),m=tube(c,...a.clone().lerp(b,.5).toArray(),r,v.length(),r);
  m.quaternion.setFromUnitVectors(V(0,1,0),v.normalize());return m
 }
 function label(text,col='#163447',fg='#ffebba'){
  const c=document.createElement('canvas');c.width=512;c.height=100;
  const ctx=c.getContext('2d');ctx.fillStyle=col;ctx.fillRect(0,0,512,100);ctx.fillStyle=fg;ctx.font='bold 46px Arial';ctx.textAlign='center';ctx.fillText(text,256,66,485);
  const map=new T.CanvasTexture(c);map.colorSpace=T.SRGBColorSpace;
  const tag=new T.Sprite(new T.SpriteMaterial({map,transparent:true}));tag.scale.set(1.7,.33,1);root.add(tag);return tag
 }
 if(items.some(d=>d.p.kind==='finish')){
 for(let j=0;j<20;j++){
  const t=j*2.4,r=64,x=Math.sin(t)*r,z=Math.cos(t)*r-11;
  for(let m=-1;m<=1;m++)mesh(root,'cone',0xf7fdff,x+m*4,11+Math.cos(j)*5,z,12,2+Math.cos(m),5)
 }
 box(0x217991,0,-4,0,230,.1,230);
 for(let j=0;j<39;j++){
  const t=j*2.4,r=47+6*Math.cos(j*11),x=Math.sin(t)*r,z=Math.cos(t)*r-11;
  mesh(root,'cone',j%3?0x427080:0x538793,x,-3,z,14,13+17*Math.sin(j)**2,18)
 }
 for(let i=0;i<3;i++){
  const z=-16*i;
  for(let j=-2;j<3;j++){
   box(0x6a7b83,5.55,.006,z+j*2.5,4.4,.012,.032);
   box(cream,4.8,.01,z+j*2.5+1,.085,.02,1.35)
  }
  for(const x of [-7.8,7.8]){
   box(navy,x,1.94,z,.36,.19,15);
   for(let j=-1;j<=1;j++){
    box(cream,x,4.84,z+j*6,.42,.26,.42);
    box(coral,x,4.52,z+j*6,.42,.27,.42)
   }
  }
  const sign=label('0'+(i+1)+'    '+['ПРИЧАЛ','МАСТЕРСКАЯ','НИЖНИЙ ЗАЛ'][i]);
  sign.position.set(-1,3.25,z-7.25);sign.scale.multiplyScalar(1.7)
 }
 }
 const ports=[],pipes=[],waters=[];
 let beam,lens;
 for(const d of items){
  const {p,n,t}=d,{x,y,z}=n.root.position,k=p.kind,j=chain.indexOf(k);
  if(t==='flowPool'){
   const [sx,,sz]=n.config.scale;
   const mat=new T.ShaderMaterial({uniforms:{time:{value:0}},vertexShader:`varying vec3 q;void main(){q=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
   fragmentShader:`varying vec3 q;uniform float time;
   void main(){vec2 u=q.xz;float a=sin(dot(u,vec2(2.,5.))+time)+sin(u.y*13.+sin(u.x*4.+time)-time*1.6)+.45*sin(u.y*27.+time*3.+u.x*6.);
   float f=pow(1.-abs(normalize(cameraPosition-q).y),3.);
   vec3 col=mix(vec3(.015,.39,.49),vec3(.11,.81,.76),.45+.23*a);
   gl_FragColor=vec4(mix(col,vec3(.81,.985,1.),clamp(f*.86+.65*smoothstep(1.86,2.4,a),0.,1.)),1.);}`});
   n.mesh.material.dispose();n.mesh.material=mat;n.mesh.castShadow=false;
   const wet=box(0x185465,x,y,z-sz/2+.01,sx,1,.05);
   for(const side of [-1,1]){
    box(navy,x+side*sx/2,-1.69,z,.08,3.34,sz);
    box(0x4a6974,x,-1.7,z+side*sz/2,sx,3.35,.04)
   }
   for(let h=0;h<15;h++)box(h%5?cream:brass,x+1,-.12-h*.2,z-sz/2+.06,h%5?.28:.65,.038,.06);
   for(let h=0;h<10;h++)box(brass,x-1,-.12-h*.32,z-sz/2+.25,1.1,.07,.08);
   for(const off of [-.5,.5])tube(cream,x-1+off,-1.2,z-sz/2+.24,.08,3.55,.08);
   waters.push({p,wet,mat});continue
  }
  if(t==='flowGate'){
   const tag=label('↓   '+p.percent+'%   /   0'+(p.zone+1));tag.position.set(x,2.35,z+.3);d.tag=tag;continue
  }
  if(!k)continue;
  const tag=label(n.a.name);tag.position.set(x,y*2+.34,z);d.tag=tag;
  if(k==='finish'){
   for(let i=0;i<6;i++)tube(i%2?cream:coral,x,1.65+i*1.25,z,1.48-i*.09,1.26,1.48-i*.09);
   tube(navy,x,8.7,z,2,.25,2);tube(navy,x,10,z,1.75,.2,1.75);
   mesh(root,'cone',coral,x,10.53,z,1.9,.85,1.9);
   lens=tube(0xf6af45,x,9.33,z,1.28,1.1,1.28);
   lens.material=lens.material.clone();
   beam=new T.Group;beam.position.set(x,9.33,z);root.add(beam);
   const ray=mesh(beam,'cone',cream,0,0,-17,5,34,5);ray.rotation.x=Math.PI/2;
   ray.material=new T.MeshBasicMaterial({color:0xffe399,transparent:true,opacity:.46,depthWrite:false});
   tag.position.z-=1;continue
  }
  if(k==='part'){d.ring=mesh(root,'ring',brass,x,y,z,1,1,1);continue}
  if(k==='boost'){d.light=box(coral,x-Math.sign(x)*.3,y,z,.12,.43,.48);continue}
  const top=y*2;
  for(const h of [.12,top-.12])mesh(root,n.config.shape==='box'?'box':'tube',navy,x,h,z,1.26,.135,1.26);
  tube(cream,x,top+.035,z,.82,.08,.82);
  if(k==='valve'||k==='intake'||k==='tap'){
   tube(navy,x,top+.16,z,.1,.26,.1);
   mesh(root,'ring',k==='valve'?coral:brass,x,top+.29,z,.85,.85,.85).rotation.x=Math.PI/2;
   box(brass,x,top+.29,z,.78,.045,.045);
   line(V(x,.72,z),V(x>0?x-1:x,.72,z+(x>0?0:-1)),.27,navy)
  }
  if(j>=0){
   ports[j]=d;d.light=tube(aqua,x,top+.12,z,.36,.1,.36);
   for(const l of [-1,1])line(V(x,.74,z+l*.48),V(x,.74,z+l*.73),.42,brass)
  }
 }

 for(let j=1;j<ports.length;j++){
  if(!ports[j-1]||!ports[j])continue;
  const a=ports[j-1].n.root.position,b=ports[j].n.root.position;
  pipes.push({j,a,b,pipe:line(a,b,.235,navy),dot:tube(aqua,0,0,0,.32,.32,.32)})
 }
 const droplets=Array.from({length:12},()=>box(0x76eaff,0,0,0,.075,.09,.075));
 let time=0,splash=-2,source,ctx,hum,gain;
 function audio(){
  if(!ctx){ctx=new AudioContext;hum=ctx.createOscillator();gain=ctx.createGain();gain.gain.value=0;hum.frequency.value=64;hum.connect(gain).connect(ctx.destination);hum.start()}
  if(ctx.state==='suspended')ctx.resume()
 }
 w.canvas.addEventListener('pointerdown',audio,{signal:f.events.signal});
 f.effect=d=>{
  audio();const osc=ctx.createOscillator(),vol=ctx.createGain(),t=ctx.currentTime;
  const water=['tap','market','drain'].includes(d.p.kind);
  osc.frequency.value=water?240:530;osc.frequency.exponentialRampToValueAtTime(water?840:320,t+.16);
  vol.gain.value=.065;vol.gain.exponentialRampToValueAtTime(.001,t+.22);osc.connect(vol).connect(ctx.destination);osc.start();osc.stop(t+.24);
  if(water){splash=time;source=d.n.root.position}
 };
 f.cleanup=()=>ctx?.close();
 f.paint=(dt,paused)=>{
  time+=dt;const s=g.s;
  if(gain)gain.gain.setTargetAtTime(!paused&&!g.stop&&!s.won? .024:0,ctx.currentTime,.12);
  for(const {mat,p,wet} of waters){
   mat.uniforms.time.value=time;
   const h=p.depth*(1-g.ratio(p.zone));wet.scale.y=Math.max(.01,h);wet.position.y=-h/2-.06
  }
  for(const {j,a,b,pipe,dot} of pipes){
   pipe.visible=!!s.links[j];dot.visible=pipe.visible&&!g.stop;dot.position.lerpVectors(a,b,(time*1.65)%1)
  }
  for(const d of items){
   const {p,tag,n}=d;if(!tag)continue;
   const on=d===f.target,dist=w.camera.position.distanceTo(tag.position);
   tag.visible=dist<(on?26:5)&&n.mesh.visible&&dist>1.6&&!s.won;
   tag.scale.setScalar(Math.max(1,dist*.27));tag.scale.x*=1.68;tag.scale.y*=.33;
   tag.material.color.set(on?0x8affda:0xffffff);
   if(p.kind==='part'){d.ring.visible=n.mesh.visible;d.ring.rotation.y=time;tag.visible&&=!s.part}
   if(d.light){
    const j=chain.indexOf(p.kind),enabled=j<0?s.relays?.[p.zone+'-'+p.percent]:j===0?s.bought&&s.power:s.links[j];
    d.light.material=mats.get(enabled?aqua:on?brass:coral)||d.light.material
   }
  }
  if(beam){beam.visible=!!s.won;beam.rotation.y=time;
   if(s.won){w.camera.position.copy(beam.position).add(V(14,3,13));w.camera.lookAt(beam.position.clone().add(V(4,-4,-7)))}
   lens.material.emissive.copy(white).multiplyScalar(s.won?2:.03)}
  droplets.forEach((m,j)=>{const a=time-splash;m.visible=a<.58;if(m.visible)m.position.set(source.x+Math.cos(j*4)*a,1.4+3*a-6*a*a,source.z+Math.sin(j*4)*a)})
 }
}
