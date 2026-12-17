import * as T from 'three'

// Presentation belongs to this mission. It never writes scenery into user projects.
export class Signal {
 constructor(f){
  this.f=f
  const w=f.stage,root=new T.Group()
  w.scene.add(root);w.parts.push(root)
  const blocks=[],trees=[],lights=[]
  for(const n of w.nodes.values()){
   const {x,y,z}=n.spawn
   if(n.a.name!=='Дом')continue
   const h=y*2
   blocks.push([x,h+.62,z-1,1.2,.65,1.5,'#38405c'],[x,h+1,z-1,1.35,.13,1.65,'#fbebef'])
   for(let floor=1;floor<h-.55;floor+=1.78){
    for(let i=-2;i<=2;i+=2){
     lights.push([x+i,floor,z+3.53,.91,.7,.07, Math.abs(Math.round(x+floor*3+i+z))%4])
     blocks.push([x+i,floor-.42,z+3.6,1.18,.1,.24,'#c7cfe9'])
    }
   }
  }
  for(const side of [-1,1]){
   for(let i=0;i<36;i++){
    const x=side*(21+(i*19%14)),z=16-i*1.52,h=2+(i*13%9)*.47
    trees.push([x,h*.5,z,h*.29,h,h*.29,'#253953'],[x,h*.7,z,h*.2,h*.67,h*.2,'#ceddf6'])
   }
   for(let i=0;i<13;i++)blocks.push([side*3,.02,10-i*3.3,.12,.028,1.7,'#ebc48c'])
   for(let i=0;i<7;i++){
    const z=8-i*6
    blocks.push([side*6.8,1.35,z,.12,2.7,.12,'#23304c'],[side*6.8,2.88,z,.29,.45,.29,'#ffb354'])
   }
  }
  const batch=(data,geo,mat)=>{
   const m=new T.InstancedMesh(geo,mat,data.length)
   data.forEach(([x,y,z,a,b,c,color],i)=>{
    m.setMatrixAt(i,new T.Matrix4().makeScale(a,b,c).setPosition(x,y,z))
    m.setColorAt(i,new T.Color(typeof color==='string'?color:'#1d2b4d'))
   })
   root.add(m);return m
  }
  batch(blocks,new T.BoxGeometry(),new T.MeshStandardMaterial())
  batch(trees,new T.ConeGeometry(1,1,6),new T.MeshStandardMaterial({flatShading:true}))
  this.windows=batch(lights,new T.BoxGeometry(),new T.MeshBasicMaterial())
  this.lights=lights
  const sky=new T.Mesh(new T.SphereGeometry(135,36,22),new T.ShaderMaterial({
   side:T.BackSide,depthWrite:false,
   vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec3 dir;void main(){
    vec3 n=normalize(dir);float h=smoothstep(-.04,.47,n.y);
    vec3 col=mix(vec3(1.,.51,.29),vec3(.30,.19,.42),h);
    col=mix(col,vec3(.035,.06,.19),smoothstep(.26,.78,n.y));
    float d=distance(n,normalize(vec3(.39,.30,-1.)));
    col+=vec3(.69,.33,.15)*exp(-d*10.);
    col=mix(col,vec3(1.,.94,.72),1.-smoothstep(.064,.066,d));
    gl_FragColor=vec4(col,1.);
    #include <colorspace_fragment>
   }`
  }))
  sky.renderOrder=-2;root.add(sky)
  const el=this.el=document.createElement('div')
  el.className='signal-screen'
  el.innerHTML=`<style>
  .signal-screen{position:absolute;inset:0;pointer-events:none;z-index:8;container-type:inline-size;text-align:left;color:#fff;font-family:system-ui,sans-serif}
  .signal-screen[hidden]{display:none}
  .signal-screen section{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;align-items:flex-start;padding:0 6%;background:linear-gradient(90deg,#0b132bee,#101932a8 39%,transparent 84%)}
  .signal-screen small{font:700 clamp(10px,1.18cqw,17px) monospace;letter-spacing:.13em;color:#83f5dd}
  .signal-screen b{font:900 6.4cqw/.96 system-ui;letter-spacing:-.043em;margin:2.1cqw 0 1.6cqw;text-transform:uppercase;white-space:pre-line}
  .signal-screen p{font:500 clamp(11px,1.65cqw,23px)/1.4 system-ui;max-width:44ch;margin:0 0 2cqw;color:#edf2ff;white-space:pre-line}
  .signal-screen button{pointer-events:auto;background:#ffbc64;color:#151c32;font:bold clamp(11px,1.55cqw,20px) system-ui;padding:1cqw 2cqw;border:0;border-radius:6px;cursor:pointer;height:auto}
  .signal-screen button:hover{background:#ffdb97}
  .signal-screen output{position:absolute;top:3%;left:2%;display:block;background:#0b152ee8;border-left:3px solid #65f8da;color:white;font:650 clamp(11px,1.4cqw,20px) system-ui;padding:.64em 1em;border-radius:3px}
  .signal-screen [hidden]{display:none}
  @media(prefers-reduced-motion:no-preference){.signal-screen section{animation:signalIn .35s ease-out}@keyframes signalIn{from{opacity:0;transform:translateX(-1.5%)}}}
  </style><section><small></small><b></b><p></p><button type="button"></button></section><output hidden></output>`
  w.canvas.parentElement.append(el)
  this.panel=el.querySelector('section');this.out=el.querySelector('output')
  const button=el.querySelector('button')
  button.onpointerdown=e=>e.stopPropagation()
  button.onclick=e=>{e.stopPropagation();button.blur();if(!w.ui.paused())f.key(f.finished?'KeyR':'KeyE')}
 }
 show(state){
  const done=state==='win',f=this.f
  this.el.hidden=false;this.panel.hidden=false;this.out.hidden=true
  this.panel.querySelector('small').textContent=done?'●  04 / 04   ·   ЭФИР ВОССТАНОВЛЕН':'▂ ▅ ▇   107.4 FM   /   ПЕРЕВАЛ'
  this.panel.querySelector('b').textContent=done?'Город снова\nна связи':'Последний\nсигнал'
  this.panel.querySelector('p').textContent=done?'«База, слышим вас. Зажигаем огни!»\nВремя '+f.elapsed.toFixed(1)+' с   ·   Рекорд '+f.best.toFixed(1)+' с':'Метель оборвала связь с долиной.\nПролети через три бирюзовых кольца по очереди и включи башню.'
  this.panel.querySelector('button').textContent=done?'R   ·   Ещё полёт':'E   ·   За пульт'
 }
 light(count){
  this.lights.forEach((v,i)=>this.windows.setColorAt(i,new T.Color(v[6]<count?'#ffd18d':'#1d2b4d')))
  if(this.windows.instanceColor)this.windows.instanceColor.needsUpdate=true
  for(const n of this.f.stage.nodes.values()){
   const num=/^Сигнальная лампа (\d+)/.exec(n.a.name)
   if(num||n.a.name==='Огонь башни'){
    const on=count>=(num?Number(num[1]):this.f.gates.length)
    n.mesh.material.color.set(on?'#a1ffe7':'#752c43')
    n.mesh.material.emissive.set(on?'#2cdab5':'#3c1020')
   }
  }
  if(count)this.message(['','01  /  Почта на связи','02  /  Зажглись окна на перевале','03  /  Маяк виден. К башне!'][count])
 }
 message(text){
  if(!text)return
  this.out.hidden=false;this.out.textContent=text;this.until=this.f.elapsed+2.2
 }
 launch(){this.panel.hidden=true;this.out.hidden=true}
 recover(){
  const f=this.f,w=f.stage,d=f.drone,previous=f.gates[f.next-1]
  const pt=previous?previous.root.position.clone().add(new T.Vector3(0,0,-1.1)):d.spawn.clone()
  d.body.setTranslation(pt,true);d.body.setLinvel(new T.Vector3(),true);d.body.setAngvel(new T.Vector3(),true)
  d.root.position.copy(pt);f.last.copy(pt);w.previousTarget=null;w.keys.clear()
  f.bank=f.heading=f.lastYaw=w.yaw=w.pitch=0
  this.message('Дрон возвращён · '+f.next+' / '+f.gates.length)
 }
}
