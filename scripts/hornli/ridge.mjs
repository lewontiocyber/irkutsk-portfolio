import {surfaces} from './materials.mjs';
import * as T from 'three';
export function ridge(world,s,rand,mesh,box,dem,gray=false){
 const solids=[],materials=surfaces(rand);
 const rows=s.rows;
 // Blend wind-packed snow into the adjacent rock in world space.
 for(const i of [0,1,4]){
  const mat=materials[i]
  mat.color.setRGB(.66,.73,.81)
  const detailPass=mat.onBeforeCompile;mat.onBeforeCompile=shader=>{
   detailPass(shader)
   shader.uniforms.driftMap={value:materials[2].map}
   shader.vertexShader='varying vec3 terrain;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nterrain=position;')
   shader.fragmentShader='varying vec3 terrain;uniform sampler2D driftMap;\n'+shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec3 n=normalize(cross(dFdx(terrain),dFdy(terrain)));
    vec3 p=terrain;
    vec3 weights=pow(abs(n),vec3(4.));
    weights/=max(.001,weights.x+weights.y+weights.z);
    vec3 stone=texture2D(map,p.zy*.21).rgb*weights.x
              +texture2D(map,p.xz*.21).rgb*weights.y
              +texture2D(map,p.xy*.21).rgb*weights.z;
    diffuseColor.rgb=stone*diffuse;
    float farMask=smoothstep(8.,39.,length(cameraPosition-p));
    float layer=mix(.14*sin(p.y*1.76+p.x*.72)+.16*sin(p.z*.82-p.x*.47)+.06*cos(p.y*6.+p.z*2.),.13*sin(p.y*.12+p.x*.091)+.08*cos(p.z*.073-p.x*.04),farMask);
    float dust=smoothstep(.53,.97,mix(abs(n.y),.58,farMask*.38)+layer+min(.19,p.y*.00065));
    vec3 packed=texture2D(driftMap,vec2(p.x,p.y*.54-p.z)*.31).rgb;
    diffuseColor.rgb=mix(diffuseColor.rgb,packed,dust);
    diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.073,.113,.17),vec3(.51,.62,.77),dust),farMask*.61);
   `)
  }
 }
 if(gray)materials.forEach((m,i)=>{m.map=m.normalMap=m.bumpMap=null;m.roughness=1;m.color.setHex(0x90949a)})
 const height=(x,d)=>{
  const u=Math.min(279.99,Math.max(0,(560+x)/4)),v=Math.min(369.99,Math.max(0,(240+d)/4))
  const i=Math.floor(u)+281*Math.floor(v),a=u%1,b=v%1
  return ((dem[i]*(1-a)+dem[i+1]*a)*(1-b)+(dem[i+281]*(1-a)+dem[i+282]*a)*b)*.1
 }
 let prev
 const buckets=materials.map(()=>({xyz:[],uv:[]}));
 function batch(){
  buckets.forEach(({xyz,uv},idx)=>{
   if(!xyz.length)return;
   let g=new T.BufferGeometry();
   for(let [key,data] of Object.entries({position:xyz,uv}))g.setAttribute(key,new T.Float32BufferAttribute(data,key==='uv'?2:3));
   g.computeVertexNormals();let m=new T.Mesh(g,materials[idx]);world.add(m);solids.push(m);m.castShadow=m.receiveShadow=true;
   xyz.length=uv.length=0
  })
 }
 function tri(a,b,c,idx,wall){
  const {xyz,uv}=buckets[idx];
  for(let p of [a,b,c]){
   xyz.push(...p);
   const scale=idx===0?(wall?.28:.119):.31;
   let u=p[0]+(wall?0:p[1]*.135),v=p[1]*(wall?1:.54)-p[2];if(idx===1)[u,v]=[.8*u-.6*v,.6*u+.8*v];uv.push(u*scale,v*scale)
  }
 }
 const widths=[.19,.43,.78,1.18,1.72,2.45,3.45,4.7,6.1,8,11,15,20,26,34,44,55,68,82,98,117,138,161,188,220,254,293,336,388,445,505]
 const all=rows.slice()
 for(let d=rows[0].d-4;d>=-236;d-=4)all.unshift({d,x:0,y:height(0,d),r:1})
 for(let d=rows.at(-1).d+2;d<1239;d+=3)all.push({d,x:-29,y:height(-29,d),r:1})
 for(const [j,a] of all.entries()){
  const d=a.d,fin=d>18&&d<620?Math.max(0,1-Math.abs(d%39-19)/4):0
  const center=a.nodes||Array.from({length:7},(_,i)=>[a.x+(i-3)/3,height(a.x+(i-3)/3,d),-d])
  const line=center.slice()
  for(let sign of [-1,1]){
   const edge=center[sign<0?0:6]
   for(let q of widths){
    const ripple=.12*Math.sin(d*1.17+sign)+.095*Math.sin(d*.39+q*.5)
    const x=edge[0]+q*sign*(1+ripple/(1+q*.22))
    const vein=Math.sin(d*.39+q*.5+sign*3)+.48*Math.sin(d*1.72-q*.56)+.24*Math.cos(d*4.3+q)
    const ledge=sign<0?fin*Math.min(q*6,5.4)*Math.max(0,1-q/11):0
    const spur=Math.max(0,sign*Math.cos(.26*d+sign)-.32)*1.7
    // Continuous falloff from the lip into broken flanks, with no fixed-depth shelf.
    const rib=.28*Math.sin(d*.32+sign+q*.43)+.19*Math.sin(q*.94-d*.51)
    const lip=1-Math.exp(-q*2.9)
    const flank=q*(1.16+rib)+lip*(1.44+.36*vein+spur*.42)
    const crag=Math.min(q*(1.98+rib),10+q*.31)+lip*(.76*vein+spur)
    const bank=sign*a.cliff
    // One face blends into the massif, the other falls into the valley.
    const ribWave=-sign*(Math.cos(.051*d)+.32*Math.cos(.42*d+.33*q))
    const uphill=Math.max(0,Math.min(1,.20+ribWave*.77))*Math.min(1,Math.max(0,(d-4)*.43))
    const fold=uphill*Math.min(1,(q+.24)*.95)*(1.4+.68*vein+Math.min(11,q*2.55))
    const base=-flank*(1-uphill*.94)+fold+ledge*.42+lip*.24*Math.cos(d*2.41+q*1.72)
    const side=bank<0?crag:-flank-.57*q
    let y=edge[1]+base+(side-base)*Math.abs(bank)
    const f=Math.min(1,Math.max(0,(q-4)/45))
    const z=height(x,d)
    y+=((Math.min(z,edge[1]-q*.11)-y)*f*f*(3-2*f))
    const g=Math.min(1,Math.max(0,(q-45)/56,(-8-d)/48,(d-640)/12))
    y+=(z-y)*g
    if(!a.nodes)y=z
    const v=[x,y,-d]
    if(sign<0)line.unshift(v);else line.push(v)
   }
  }
  if(prev)for(let k=0;k<line.length-1;k++){
   let tread=k>=widths.length&&k<widths.length+6,wall=all[j-1].d===d
   const rough=Math.abs((line[k+1][1]-line[k][1])/(line[k+1][0]-line[k][0]))
   const snow=a.snow&&rough<1.38&&Math.abs(line[k][0]-a.x)<a.r+3+2*Math.cos(.83*d+k*.15)||rough<.89&&line[k][1]>160+43*Math.sin(d*.057+k*.5)+50*Math.cos(.24*d+k)
   const shoulder=Math.abs((line[k][0]+line[k+1][0])*.5-a.x)-a.r
   const frost=a.ice&&shoulder<.31+.24*Math.sin(d*1.6)+.19*Math.cos(d*.59+k)
   const drift=Math.sin(d*.95+line[k][0]*2.1)*.26+.26*Math.cos(d*1.75-k*.54)
   const bareEdge=shoulder>-.43+drift&&rough>.25+drift
   const idx=shoulder>9?0:frost?3:tread&&a.nodes?(a.snow&&!bareEdge?2:1):snow?2:(rough>1.3?4:0)
   tri(prev[k],prev[k+1],line[k+1],idx,wall);tri(prev[k],line[k+1],line[k],idx,wall)
  }
  prev=line;if(j%36===35||j===all.length-1)batch()
 }
 // Keep small fragments in one draw call.
 const scree=new T.InstancedMesh(new T.DodecahedronGeometry(1,0),materials[5],3200);
 const mtx=new T.Object3D();let total=0;
 for(let a of rows){
  if(a.ice)continue;
  for(let j=0;j<3;j++){
   let x=a.x+(j%2?1:-1)*a.r*(a.snow?.72+rand()*.28:.28+rand()*.72),size=.023+rand()**3*(a.snow?.078:.114);
   mtx.position.set(x,s.floor(a.d,x).y-.022,-a.d);
   mtx.scale.set(size,.55*size,size*.86);mtx.rotation.set(rand(),rand()*4,rand()*.3);mtx.updateMatrix();
   scree.setMatrixAt(total++,mtx.matrix)
  }
 }
 scree.count=total;scree.castShadow=scree.receiveShadow=true;world.add(scree);
 for(let a of s.huts){
  let {x,y,d,w,h,l}=a;
  solids.push(box(world,a.color,x,y,-d,w,h,l));
  for(let i of [-1,1]){
   let roof=box(world,0xc0cddb,x+i*w*.25,y+h*.5+.33,-d,w*.61,.18,l+.47);roof.rotation.z=-i*.34;solids.push(roof)
  }
  for(let j=0;j<3;j++){
   let z=-d+(j-1)*l*.28;box(world,0xffbd63,x+w/2+.03,y,z,.06,.87,.82,false);
   box(world,0x422c24,x+w/2+.07,y,z,.04,.89,.05);
   box(world,0x422c24,x+w/2+.07,y,z,.04,.045,.84)
  }
  for(let i=0;i<12;i++)box(world,0x392824,x+w/2,y-h/2+h*i/12,-d,.02,.018,l);
  if(a.role==="home"){
   box(world,0x542a1b,x+w/2+.065,y-.32,-d,.16,2.46,1.3)
   box(world,0xffcf84,x+w/2+.16,y+.14,-d,.08,.72,.92,false)
 }
 const lamp=new T.PointLight(0xff9f41,13,8);lamp.position.set(x+w/2+.62,y,-d);world.add(lamp)
 }
 const peak=s.floor(s.scene.end,0).x;box(world,0x575258,peak,s.summit+1.53,-s.scene.end,.14,3.14,.14);box(world,0x575258,peak,s.summit+2.38,-s.scene.end,1.58,.13,.14);
 for(let hut of solids)hut.castShadow=hut.receiveShadow=true;
 const ray=new T.Raycaster();
 return (origin,desired)=>{
  const dir=desired.clone().sub(origin),length=dir.length();ray.set(origin,dir.normalize());ray.far=length+.19;
  const hit=ray.intersectObjects(solids,false)[0];
  return hit?origin.clone().addScaledVector(dir,Math.max(.05,hit.distance-.19)):desired
 }
}