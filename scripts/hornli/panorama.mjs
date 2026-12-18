import * as T from 'three'

// Continuous ridges around the valley. Coordinates stay in the same frame as the route.
function sample(x,z) {
 let n=Math.imul(x,1597334677)^Math.imul(z,3812015801)
 n=Math.imul(n^(n>>>16),2246822519)
 return ((n^(n>>>13))>>>0)/2147483648-1
}
function noise(x,z){
 const a=Math.floor(x),b=Math.floor(z)
 let u=x-a,v=z-b
 u*=u*(3-2*u);v*=v*(3-2*v)
 return (1-v)*((1-u)*sample(a,b)+u*sample(a+1,b))+v*((1-u)*sample(a,b+1)+u*sample(a+1,b+1))
}
function massif(x,z) {
 let h=0,amp=1
 x/=370;z/=370
 const warp=noise(x*.81,z*.81)
 x+=.41*warp;z+=.29*warp
 for(let k=0;k<7;k++){
  const r=1-Math.abs(noise(x,z))
  h+=amp*r*r
  amp*=.475
  ;[x,z]=[1.64*x-1.19*z+8.5,1.19*x+1.64*z+2.7]
 }
 return h
}
export function panorama(world,uniforms){
 const N=1152,M=62,pos=[],indices=[],values=[]
 for(let j=0;j<=M;j++){
  const r=450+16*j+.32*j*j
  for(let i=0;i<N;i++){
   const a=i*Math.PI*2/N,x=r*Math.sin(a),z=r*Math.cos(a)
   const mask=Math.min(1,Math.max(0,(r-540)/440))
   const ridge=massif(x,z)
   const y=-485+mask*(ridge*325+noise(x/570+3,z/570)*294+(r-800)*.22)
   pos.push(x,y,z-325)
   values.push(ridge)
   if(j===0)continue
   const c=j*N+i,d=j*N+(i+1)%N
   indices.push(c-N,d-N,c,c,d-N,d)
  }
 }
 const g=new T.BufferGeometry()
 g.setIndex(indices);g.setAttribute('position',new T.Float32BufferAttribute(pos,3))
 g.setAttribute('crest',new T.Float32BufferAttribute(values,1));g.computeVertexNormals()
 const mat=new T.ShaderMaterial({side:T.DoubleSide,uniforms,
  vertexShader:`
    varying vec3 p,n;varying float peak;
    attribute float crest;
    void main(){p=position;n=normal;peak=crest;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,
  fragmentShader:`
    uniform float day,mist;
    varying vec3 p,n;varying float peak;
    float hash(vec2 p){vec3 a=fract(p.xyx*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
    float noise2(vec2 p){
      vec2 i=floor(p),u=fract(p);u=u*u*(3.-2.*u);
      return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),u.x),u.y);
    }
    void main(){
      vec3 normal=normalize(n);if(normal.y<0.)normal=-normal;
      vec2 st=vec2(p.x*.9+p.z*.61,p.y*.46-p.x*.13+p.z*.17);
      float crags=noise2(st*.042)*.52+noise2(st*.115)*.28+noise2(st*.32)*.14+noise2(st*.62)*.06;
      float sun=dot(normal,normalize(vec3(.82,.43,.36)))+.42*(crags-.5);
      float lit=smoothstep(.03,.46,sun)*smoothstep(.48,1.34,peak);
      float line=normal.y+(crags-.5)*.81+clamp(p.y*.0011,-.28,.39);
      float snow=smoothstep(.59,.71,line);
      vec3 rock=mix(vec3(.085,.15,.25),vec3(.46,.382,.37),lit)*(.6+crags*.72);
      vec3 cap=mix(vec3(.42,.55,.72),vec3(1.,.884,.756),lit)*(.86+.24*crags);
      vec3 color=mix(rock,cap,snow);
      float dist=length(cameraPosition-p);
      float air=clamp(.06+dist*.00019-p.y*.00025,.1,.76);
      color=mix(color,vec3(.60,.746,.895),air);
      vec2 vapour=(p.xz-cameraPosition.xz)*(.77+max(0.,-p.y)*.002);
      float clouds=noise2(vapour*.005)*.53+noise2(vapour*.021)*.32+noise2(vapour*.065)*.15;
      color=mix(color,vec3(.59,.7,.815)+.31*clouds,1.-smoothstep(-275.,-90.,p.y-140.*clouds));
      color*=mix(vec3(.16,.23,.395),vec3(1.),day);
      gl_FragColor=vec4(mix(color,vec3(.43,.51,.63),smoothstep(.0,.54,mist)),1.);
    }
  `})
 world.add(new T.Mesh(g,mat))
}