import * as T from 'three'
import {V} from './foundry.mjs'

// A static bed-depth atlas, generated from the actual editable bank and ramp transforms.
function bedAtlas(f){
 const pool=f.pool.n.root,N=384,M=288,data=new Uint8Array(N*M)
 const p=V()
 for(const {n,p:spec} of f.ground){
  if(spec.kind==='road')continue
  const {position:b,rotation:r,scale:s}=n.root
  const cos=Math.cos(r.x),sin=Math.sin(r.x),cy=b.y+s.y*cos/2,cz=b.z+s.y*sin/2
  for(let j=0;j<M;j++){
   p.z=pool.position.z+(.5-(j+.5)/M)*pool.scale.z
   const dz=(p.z-cz)/cos
   if(Math.abs(dz)>s.z/2)continue
   const h=Math.round(255*T.MathUtils.clamp((cy-dz*sin+24)/24,0,1))
   for(let i=0;i<N;i++){
    p.x=pool.position.x+((i+.5)/N-.5)*pool.scale.x
    if(Math.abs(p.x-b.x)<=s.x/2)data[i+j*N]=Math.max(h,data[i+j*N])
   }
  }
 }
 const tex=new T.DataTexture(data,N,M,T.RedFormat)
 tex.magFilter=tex.minFilter=T.LinearFilter;tex.needsUpdate=true
 return tex
}

export function reservoir(f){
 const {pool,root,net:g,w}=f
 const sea=pool.n.mesh
 sea.material.dispose();sea.castShadow=false
 sea.geometry.dispose();sea.geometry=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2)
 sea.material=new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{t:{value:0},bed:{value:bedAtlas(f)},impact:{value:new T.Vector3(0,0,-12)}},
  vertexShader:`varying vec3 q;varying vec2 st;
   void main(){st=uv;q=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
  fragmentShader:`varying vec3 q;varying vec2 st;
   uniform sampler2D bed;
   uniform float t;uniform vec3 impact;
   float hash(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float noise(vec2 p){vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
    return mix(mix(hash(i),hash(i+vec2(1.,0.)),u.x),mix(hash(i+vec2(0.,1.)),hash(i+1.),u.x),u.y);}
   void main(){
    vec2 p=q.xz;vec3 eye=normalize(cameraPosition-q);
    float h=max(0.,q.y+24.-24.*texture2D(bed,st).r);
    float age=t-impact.z,rad=length(p-impact.xy);
    float pulse=exp(-4.*abs(rad-1.6*age))*exp(-1.6*age);
    float a=noise(p*vec2(.54,1.7)+vec2(.28,-.35)*t);
    float b=noise(p*vec2(1.7,5.3)+vec2(-.45,.32)*t+1.6*a);
    float c=noise(p*vec2(3.2,12.)+t*.53+b);
    vec3 n=normalize(vec3((a-.5)*.24,1.,(b-.5)*.29+(c-.5)*.12+pulse*.44));
    float fres=pow(1.-clamp(dot(n,eye),0.,1.),3.);
    vec3 refl=reflect(-eye,n);
    float highlight=pow(max(0.,dot(refl,normalize(vec3(.48,.4,-.78)))),128.);
    vec3 base=mix(vec3(.045,.55,.57),vec3(.025,.205,.30),smoothstep(.2,8.,h));
    float clouds=smoothstep(.57,.72,noise(refl.xz*5.+p*.021+t*.02));
    vec3 sky=mix(vec3(.25,.62,.86),vec3(.82,.94,1.),clouds);
    float edge=1.-smoothstep(.025,.21,h+.082*(b-.5));
    float white=clamp(highlight+smoothstep(.825,.93,b*.63+c*.37)*.63+edge*.72+pulse*.96,0.,1.);
    vec3 col=mix(base,sky,.1+fres*.69)+.078*(a+b-1.);
    col=mix(col,vec3(.86,1.,1.),white);
    float opacity=clamp(.24+.54*smoothstep(0.,6.,h)+fres*.51+white*.65,.2,.96);
    gl_FragColor=vec4(col,opacity);
   }`
 })
 const floaters=[]
 function buoy(x,z,index){
  const b=new T.Group()
  function cylinder(top,bot,h,y,color){
   const m=new T.Mesh(new T.CylinderGeometry(top,bot,h,12),new T.MeshStandardMaterial({color}))
   m.position.y=y;b.add(m)
  }
  cylinder(.48,.42,.24,.05,0x243b46);cylinder(.19,.42,.82,.55,0xfc722c)
  cylinder(.27,.34,.19,.52,0xfff7ce);cylinder(.08,.08,.42,1.12,0x243b46)
  cylinder(.12,.12,.17,1.37,0xffc549)
  const ring=new T.Mesh(new T.RingGeometry(.65,.68,40),new T.MeshBasicMaterial({color:0xd9ffff,transparent:true,opacity:.57,depthWrite:false}))
  ring.rotation.x=-Math.PI/2;ring.renderOrder=2;root.add(ring,b)
  floaters.push((time,h)=>{
   const y=.06*Math.sin(time*1.6+index)
   b.position.set(x,h+y,z);b.rotation.z=y*1.9;b.rotation.x=.06*Math.cos(time+index)
   const phase=(time*.58+index*.17)%1
   ring.position.set(x,h+.03,z);ring.scale.setScalar(1+phase*.99);ring.material.opacity=(1-phase)*.55
   ring.visible=b.visible=g.s.level[1]>0&&h>-[12,12,9,3,6][index]+.3
  })
 }
 ;[[-12,8],[10,-5],[22,15],[-11,27.2],[11,22]].forEach(([x,z],i)=>buoy(x,z,i))
 const litter=new T.InstancedMesh(new T.OctahedronGeometry(1),new T.MeshBasicMaterial(),42)
 const obj=new T.Object3D()
 for(let j=0;j<42;j++)litter.setColorAt(j,new T.Color([0xfbc141,0xd9752c,0x967451,0x87a846][j%4]))
 root.add(litter)
 return time=>{
  const h=g.height
  sea.position.y=(h-g.top)/pool.n.root.scale.y;sea.visible=g.s.level[1]>0;sea.material.uniforms.t.value=time
  for(const update of floaters)update(time,h)
  for(let j=0;j<42;j++){
   const jx=Math.sin(j*34.8)*42,jz=Math.cos(j*2.7)*33.6
   obj.position.set(jx+.42*Math.cos(.3*time+j),h+.014,jz+.34*Math.sin(time*.22+j))
   obj.rotation.set(.04,j*.7+Math.sin(j+time*.33)*.3,0)
   obj.scale.set(j%6?.15:.52,.014,.055);obj.updateMatrix();litter.setMatrixAt(j,obj.matrix)
  }
  litter.instanceMatrix.needsUpdate=true;litter.visible=sea.visible
 }
}
