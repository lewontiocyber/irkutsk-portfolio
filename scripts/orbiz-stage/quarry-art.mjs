import {waterworks} from './waterworks.mjs'
import {reservoir} from './reservoir.mjs'
import {vessels} from './vessels.mjs'
import {storeUI,installGauge} from './quarry-shop.mjs'
import * as T from 'three'
import {V,port} from './foundry.mjs'
import {titles,types,dist} from './works.mjs'
export function landscape(f){
 const {w,root,net:g,pool}=f

 f.previewMaterial=new T.MeshBasicMaterial({transparent:true,opacity:.48,depthWrite:false})
 const hud=document.createElement('div')
 hud.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:7;color:white;text-align:left;font:600 clamp(11px,1vw,17px)/1.6 system-ui;white-space:pre-line;text-shadow:0 1px 3px #122'
 w.canvas.parentElement.append(hud)
 function panel(css){
  const el=document.createElement('div');el.style.cssText='position:absolute;background:#0d222be8;padding:6px 13px;border-radius:6px;'+css;hud.append(el);return el
 }
 const info=panel('top:3%;left:2%;border-left:3px solid #65eed2'),goal=panel('right:2%;top:3%;max-width:45%;color:#ffe29b'),hint=panel('bottom:max(11%,54px);left:50%;width:max-content;max-width:96%;transform:translateX(-50%);text-align:center'),cross=panel('top:50%;left:50%;width:5px;height:5px;padding:0;background:white;box-shadow:0 0 3px #000')
 const belt=panel('bottom:1.6%;left:50%;transform:translateX(-50%);display:flex;gap:3px;background:none;padding:0')
 const icons=['M8 21V9H16V21M5 21H19M12 9V4L3 6M12 4L21 2M8 12H3V16','M5 4Q12 1 19 4V20Q12 23 5 20ZM5 7H19M5 17H19M12 10V14','M3 19H21M6 17A6 6 0 1 1 12 7H21V16H12M6 11H2V7M16 10V13','M3 6H21V20H3ZM7 6V3H17V6M13 8L10 13H14L11 18','M3 5H21M6 5V2M18 5V2M5 8H10V19L8 21L5 19ZM14 8H19V19L17 21L14 19Z','M3 4H21V20H3ZM7 9H17M8 15H16M13 12L16 15L13 18']
 const slots=types.map((k,i)=>{
  const slot=document.createElement('span')
  slot.style.cssText='display:flex;align-items:center;gap:3px;font:700 11px monospace;padding:4px;border:2px solid #fff6;border-radius:4px;background:#102936df'
  slot.innerHTML=(i+1)+'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="'+icons[i]+'"/></svg>'
  belt.append(slot);return slot
 })
 f.ui=storeUI(f,hud)
 f.label=()=>{
  const canvas=document.createElement('canvas');canvas.width=512;canvas.height=112
  const ctx=canvas.getContext('2d'),map=new T.CanvasTexture(canvas);map.colorSpace=T.SRGBColorSpace
  const tag=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}))
  tag.update=(a,b='')=>{
   if(tag.last===a+b)return;tag.last=a+b
   ctx.clearRect(0,0,512,112);ctx.fillStyle='#102734ee';ctx.fillRect(0,0,512,112);ctx.fillStyle='#fff4c9';ctx.font='bold 41px Arial';ctx.textAlign='center';ctx.fillText(a,256,b?46:70,493)
   ctx.fillStyle='#76f3da';ctx.font='bold 37px Arial';ctx.fillText(b,256,95,490);map.needsUpdate=true
  };tag.scale.set(2.4,.53,1);return tag
 }
 const updateWater=reservoir(f),updateWorks=waterworks(f)
 const dash=new T.InstancedMesh(new T.BoxGeometry(2,.012,.14),new T.MeshStandardMaterial({color:0xe6cc8b}),60)
 for(let i=0;i<60;i++)dash.setMatrixAt(i,new T.Matrix4().makeTranslation((i%30-15)*4.3,.04,i<30?54:-54))
 root.add(dash)
 const terrain=new T.InstancedMesh(new T.DodecahedronGeometry(1),new T.MeshStandardMaterial({color:0x9a8b7a,flatShading:true}),130)
 for(let j=0;j<130;j++){
  const m=new T.Object3D(),k=j%4,u=((j*19)%131)/131
  m.scale.set(3.2+Math.cos(j),2.3+Math.sin(j)*1.3,3.8)
  m.position.set(k<2?(k?1:-1)*71:u*138-69,-.85,k<2?u*120-60:(k===2?1:-1)*62)
  m.rotation.y=j;m.updateMatrix();terrain.setMatrixAt(j,m.matrix)
 }
 root.add(terrain)
 const rock=f.make('rock')
 for(let j=0;j<90;j++){
  const t=j*2.399,r=102+18*Math.sin(j),m=rock.clone()
  m.position.set(Math.sin(t)*r,-15,Math.cos(t)*r);m.scale.set(32,14+10*Math.sin(j*1.7)**2,30);root.add(m)
 }
 const marks=[]
 for(const {n,p} of f.ground)if(p.kind==='ramp'){
  const pos=n.root.position
  for(const side of [-1,1])for(let i=-2;i<=2;i++){
   const h=pos.y+.14+i*.5
   marks.push(new T.Matrix4().makeTranslation(pos.x+side*2.85,h+.48,pos.z+Math.sign(pos.z)*i))
  }
 }
 const posts=new T.InstancedMesh(new T.CylinderGeometry(.065,.08,1,7),new T.MeshStandardMaterial({color:0xf9b735}),marks.length)
 const caps=new T.InstancedMesh(new T.CylinderGeometry(.08,.08,.17,7),new T.MeshStandardMaterial({color:0x283544}),marks.length)
 marks.forEach((m,j)=>{posts.setMatrixAt(j,m);caps.setMatrixAt(j,m.clone().premultiply(new T.Matrix4().makeTranslation(0,.35,0)))})
 root.add(posts,caps)
 const wet=[]
 for(const {n,p} of f.ground)if(['step','bank'].includes(p.kind)){
  const mat=n.mesh.material
  mat.onBeforeCompile=shader=>{
   shader.uniforms.level={value:g.height};wet.push(shader.uniforms.level)
   shader.vertexShader='varying vec3 pit;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\npit=(modelMatrix*vec4(position,1.)).xyz;')
   shader.fragmentShader='varying vec3 pit;uniform float level;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
    float grit=fract(sin(dot(floor(pit*12.),vec3(13.71,32.1,78.2)))*4453.7);
    diffuseColor.rgb*=.992+.015*grit;
    float band=max(abs(pit.x)-48.,abs(pit.z)-36.);
    if(pit.y>-.005){
     float meadow=sin(.7*pit.x+sin(pit.z))*cos(.86*pit.z)+.4*sin(2.5*pit.x-pit.z);
     diffuseColor.rgb*=1.+.085*step(.23,meadow)-.08*step(meadow,-.6);
     if(band<1.6||abs(pit.x+6.)<10.&&pit.z>36.&&pit.z<43.){
      diffuseColor.rgb=vec3(.46,.473,.468)*(.94+.05*grit);
      if(min(fract(pit.x*.47),fract(pit.z*.47))<.007)diffuseColor.rgb*=.71;
      if(band<.2)diffuseColor.rgb=mix(vec3(.048,.075,.09),vec3(.96,.54,.04),step(.5,fract((pit.x+pit.z)*.65)));
     }
    }
    if(pit.y<-.01)diffuseColor.rgb*=mix(vec3(.29,.46,.54),vec3(.92),smoothstep(level,level+1.6+grit*.17,pit.y));`)
  }
 }
 for(const d of f.props){
  const {p,n}=d;const model=d.model=f.make(p.kind)
  n.mesh.visible=false;root.add(model);model.position.copy(n.root.position);model.position.y-=n.root.scale.y/2;model.rotation.copy(n.root.rotation)
  model.scale.copy(n.root.scale).divide(V(...({gauge:[3.2,2.25,.25],cup:[.38,.55,.38],market:[1.6,2,1.35],finish:[3,14,3],truck:[5,3,2.6],gate:[6,4,.65],lamp:[.4,6,.4],ladder:[.5,3.5,1.6],part:[1,1,1]}[p.kind]||[1,1,1])))
  if(g.bottle&&p.kind==='market')model.rotateY(model.position.x<-48?Math.PI/2:Math.PI)
  if(p.kind==='gauge')d.update=installGauge(d,g)
  if(['market','cup','part','finish'].includes(p.kind)){
   const tag=d.tag=f.label();root.add(tag);tag.position.copy(model.position);tag.position.y+=p.kind==='cup'?.62:p.kind==='part'?1.9:2.9
   tag.update(n.a.name)
  }
 }
 const updateCarry=vessels(f,hud)
 const hoses=new T.Group;root.add(hoses)
 const pipeMat=new T.MeshStandardMaterial({color:0x183445,roughness:.5}),dotGeo=new T.SphereGeometry(.095,7,5),dotMat=new T.MeshBasicMaterial({color:0x59ffcd})
 let paths=[]
 function route(u,a,b,intake){
  const mid=a.clone().lerp(b,.5)
  mid.y=intake?a.y+.25:Math.max(a.y,b.y)+.38
  const curve=new T.CatmullRomCurve3([a,mid,b])
  const m=new T.Mesh(new T.TubeGeometry(curve,20,.075,7,false),pipeMat);hoses.add(m)
  const dot=new T.Mesh(dotGeo,dotMat);hoses.add(dot);paths.push({u,curve,m,dot,intake})
 }
 function rebuild(){
  for(const p of paths)p.m.geometry.dispose()
  paths=[];hoses.clear()
  for(const u of g.units){
   const n=g.next(u)
   if(n)route(u,port(u,1),port(n,-1))
   if(['hand','motor'].includes(u.kind)&&g.waterDistance(u)<=g.range.reach)route(u,port(u,-1),f.shore(u),true)
  }
 }
 const spray=Array.from({length:10},()=>{const m=new T.Mesh(dotGeo,dotMat);m.scale.setScalar(.46);root.add(m);return m})
 let audio,hum,volume,now=0,oldHeight=1
 f.sound=k=>{
  if(!window.AudioContext)return
  if(!audio){audio=new AudioContext;hum=audio.createOscillator();volume=audio.createGain();volume.gain.value=0;hum.frequency.value=73;hum.connect(volume).connect(audio.destination);hum.start()}
  if(audio.state==='suspended')audio.resume()
  if(k!=='water')return

  const osc=audio.createOscillator(),gain=audio.createGain(),t=audio.currentTime
  osc.frequency.value=175;osc.frequency.exponentialRampToValueAtTime(810,t+.21);gain.gain.value=.08;gain.gain.exponentialRampToValueAtTime(.001,t+.25);osc.connect(gain).connect(audio.destination);osc.start();osc.stop(t+.26)
 }
 f.cleanup=()=>{hud.remove();audio?.close();f.previewMaterial.dispose()}
 f.draw=(dt,paused)=>{
  const s=g.s,a=w.player.root.position;now+=dt
  updateWater(now);updateWorks(now)
  for(const u of wet)u.value=g.height
  if(f.redraw||Math.abs(oldHeight-g.height)>.075){rebuild();oldHeight=g.height;f.redraw=false}
  if(f.stroke>0)f.stroke-=dt
  let outlet,nearest=100
  for(const {u,dot,curve,intake} of paths){
   dot.visible=!!(u.active||f.lever===u&&f.stroke>0)
   if(dot.visible){dot.position.copy(curve.getPoint((now*1.35)%1));if(!intake&&dist(u,a)<nearest){nearest=dist(u,a);outlet=curve.getPoint(1)}}
  }
  if(volume)volume.gain.setTargetAtTime(paused?0:.04*Math.max(0,1-nearest/26),audio.currentTime,.08)

  spray.forEach((m,j)=>{m.visible=!!outlet;if(outlet){const t=(now*2+j*.146)%1;m.position.copy(outlet).add(V(Math.cos(j*2.4)*t*.25,.92*t*(1-t),Math.sin(j*2.4)*t*.25))}})
  for(const [u,{group,tag}] of f.units){
   const l=dist(u,a);tag.visible=l<8&&!s.won;tag.scale.setScalar(Math.max(.68,l/8));tag.scale.x*=2.18;tag.scale.y*=.47
   if(tag.visible)tag.update(titles[u.kind],g.status(u))
   const lever=group.getObjectByName('lever'),lamp=group.getObjectByName('lamp'),fill=group.getObjectByName('fill')
   if(lever)lever.rotation.z=.45-(f.lever===u&&f.stroke>0?Math.sin(f.stroke/(g.goalsL?1.2:.6)*Math.PI)*1.12:0)
   if(lamp)lamp.material.emissive.set(u.active?0x32ff64:0xff4200)
   if(fill)fill.scale.y=Math.max(.001,u.litres/g.max)
  }
  for(const {model,p,n,tag,update} of f.props){
   update?.();const k=p.kind
   model.visible=k==='cup'?!s.cup:k==='part'?!s.part&&g.gate:k==='gate'?!g.gate:true
   if(k==='gate')n.collider?.setEnabled(model.visible)
   if(tag){const l=dist(model.position,a);tag.visible=model.visible&&l<24&&!s.won;tag.scale.set(2.1,.46,1).multiplyScalar(Math.max(.24,l/9))}
   if(k==='finish'&&s.won){
    model.getObjectByName('glass').material.emissive.set(0xffed85).multiplyScalar(5)
    w.camera.position.copy(model.position).add(V(14,11,15));w.camera.lookAt(model.position.clone().add(V(2,8,0)))
   }
  }
  updateCarry(dt,now)
  const d=f.closest(2.9),kind=d?.p?.kind,unit=d?.kind,byWater=dist(a,f.shore(a))<2.9
  let text=unit?(unit==='tank'?'E продать   ':unit==='hand'?'Удерживай E · качать   ':'')+'F порт   M перенос   X разобрать':kind==='market'?(s.carry?'E   Продать воду':s.big?'Терминал · продажа воды':'E   '+g.nextSize.name+' · '+g.nextSize.litres+' л · '+g.nextSize.cost+' ₽'):kind?'E   '+d.n.a.name:byWater?'E   Зачерпнуть':'WASD   идти     Shift   бег     B   сборка     Z   домой     Esc   пауза'
  if(f.wire)text='F   Выбери вход · повтор на выходе отсоединит шланг   /   T отмена'
  if(f.ghost){const v=f.spot();text=titles[f.pending]+' · '+(f.moving?'перенос':g.costs[f.pending]+' ₽')+'  /  '+(v.error||'E поставить')+'   ·   R поворот   G сетка '+(f.grid?'вкл':'выкл')+'   T отмена'}
  belt.style.display=!s.cup||paused||s.won?'none':'flex'
  slots.forEach((slot,i)=>{const k=types[i];slot.style.color=f.pending===k?'#ffcd58':!g.locked&&!g.requirement(k)&&g.costs[k]<=s.money?'#9bffca':'#c3d1db';slot.style.borderColor=f.pending===k?'#ffcd58':'#ffffff65'})
  info.textContent=Math.floor(s.money)+' ₽    /    '+Math.ceil(s.level[1])+' л    /    '+Math.round(g.speed)+' л/с\n'+(s.cup?g.vessel+'   '+Math.round(s.carry)+' / '+g.capacity+' л':'Пустые руки')+'    ·    B   Строить'
  const has=k=>g.units.some(u=>u.kind===k)
  goal.textContent=s.won?'Маяк зажжён · Смена завершена':s.part?(s.installed?'E у маяка · включить':'Z на берег · установи линзу'):g.gate?'Пройди под шлюзом за линзой':!s.cup?'E · Подбери стаканчик':!s.big?(s.carry?'К синему терминалу справа':s.money>=g.upgrade?'Ещё E у терминала · ведро':'E у кромки воды'):!has('hand')&&!has('motor')?'1 · Ручной насос у воды':!has('tank')?'2 · Бак для накопления':!has('motor')?(s.money>=g.costs.motor?'3 · Электронасос · отключи ручной порт':'F насос → F бак · E качать и продавать'):!has('gen')?'4 · Генератор рядом с насосом':!g.speed?(g.status(g.units.find(u=>u.kind==='motor'))+' · F выход → F вход'):!has('sale')?'6 · Автосбыт · F бак → F сбыт':g.goals[1]+' · '+Math.ceil(g.ratio(1)*100)+'%'
  if(s.cup&&g.bottle&&!s.won&&!g.gate&&!has('motor')&&!has('hand')&&s.big){
   goal.textContent=s.carry?'К синему терминалу у дороги':s.money<g.costs.hand?'До ручного насоса · '+Math.ceil(g.costs.hand-s.money)+' ₽ · E у воды':'1 · Ручной насос у воды'
  }
  if(s.cup&&!s.big&&g.bottle&&!s.won){
   const n=g.nextSize,left=Math.max(0,Math.ceil((n.cost-s.money)/(g.capacity*g.price)))
   goal.textContent=n.name+' · '+n.litres+' л · '+n.cost+' ₽'+(left?'   /   Рейсов осталось '+left:'')+'\n'+(s.carry?'К синему терминалу у дороги':!left?'E у терминала · купить':'E у воды · зачерпнуть')
  }
  if(s.cup&&g.bottle&&!s.won&&!g.gate&&(!s.big||(!has('motor')&&!has('hand')))){
   if(s.carry&&kind!=='market'){
    const target=f.props.filter(d=>d.p.kind==='market').map(d=>d.model.position).sort((v,b)=>dist(v,a)-dist(b,a))[0]
    if(target){
     const angle=Math.atan2(a.x-target.x,a.z-target.z)-w.yaw
     goal.textContent+='  '+['↑','↖','←','↙','↓','↘','→','↗'][(Math.round(angle*4/Math.PI)%8+8)%8]+' '+Math.round(dist(target,a))+' м'
    }
   }
  }
  if(g.goalsL&&s.big&&!s.won&&!g.gate&&has('tank')&&(has('hand')||has('motor'))){
   const next=!has('motor')?'motor':!has('gen')?'gen':!has('filter')?'filter':!has('sale')?'sale':null
   if(next){
    const missing=Math.max(0,Math.ceil(g.costs[next]-s.money))
    const pump=g.units.find(u=>u.kind===(has('motor')?'motor':'hand'))
    const status=g.status(pump)
    goal.textContent=titles[next]+' · '+(g.requirement(next)||(missing?'ещё '+missing+' ₽':'B · Купить'))+'\n'+
     (status==='Бак полон'?'E у бака · продать':!g.next(pump)?'F на насосе → F на фильтре или баке':status)
   }
  }
  f.ui.update(paused);cross.hidden=paused||s.won
  hint.textContent=paused?'Пауза   ·   P продолжить   ·   R начать заново':s.won?'Продано '+Math.floor(s.sold)+' л   ·   Esc меню':f.transferJob?(f.transferJob.kind==='fill'?'Набор воды':'Продажа')+'   '+Math.floor(100*(1-f.transferJob.left/f.transferJob.seconds))+'%':performance.now()<f.until?f.note:text
 }
}
