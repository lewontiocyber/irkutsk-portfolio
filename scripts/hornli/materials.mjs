import * as T from 'three';
export function surfaces(rand){
 const load=new T.TextureLoader();
 function sample(name,base){
  const file='surfaces/'+name+'-'+(base?'diff':'nor_gl')+'.jpg';let tex=load.load(window.alpineFiles?.[file]||file);
  tex.wrapS=tex.wrapT=T.RepeatWrapping;tex.anisotropy=8;
  if(base)tex.colorSpace=T.SRGBColorSpace;
  return tex
 }
 function pbr(name,strength,roughness){
  return new T.MeshStandardMaterial({side:T.DoubleSide,map:sample(name,true),normalMap:sample(name,false),normalScale:new T.Vector2(strength,strength),roughness})
 }
 const rock=pbr('rock_face',1.14,.91),trail=pbr('rock_face',1.15,.96),snow=pbr('snow_02',.59,.78);
 const ice=pbr('snow_02',.44,.24);

 const c=document.createElement('canvas');c.width=c.height=1024;
 const q=c.getContext('2d');q.fillStyle='#38758b';q.fillRect(0,0,1024,1024);
 for(let i=0;i<750;i++){
  const x=rand()*1024,y=rand()*1024,r=rand()*89+3;
  let g=q.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,'#a8e7ff42');g.addColorStop(1,'#a8e7ff00');
  q.fillStyle=g;q.fillRect(x-r,y-r,r*2,r*2)
 }
 function fracture(x,y,theta,n,width){
  q.lineWidth=width;q.strokeStyle='rgba(220,251,255,'+(.35+rand()*.45)+')';
  for(let i=0;i<n;i++){
   let l=rand()*15;theta+=rand()*.92-.46;q.beginPath();q.moveTo(x,y);
   x+=Math.cos(theta)*l;y+=Math.sin(theta)*l;q.lineTo(x,y);q.stroke();
   if(width>.6&&rand()<.072){q.save();fracture(x,y,theta+1,12,width*.47);q.restore()}
  }
 }
 for(let i=0;i<95;i++)fracture(rand()*1024,rand()*1024,rand()*6.28,27,rand()*1.7);
 for(let i=0;i<3500;i++){q.fillStyle='#f7ffff6c';q.fillRect(rand()*1024,rand()*1024,1,1+rand()*2)}
 ice.map.dispose();ice.map=new T.CanvasTexture(c);ice.map.colorSpace=T.SRGBColorSpace;ice.map.wrapS=ice.map.wrapT=T.RepeatWrapping;
 ice.bumpMap=ice.map;ice.bumpScale=.055;
 rock.color.setScalar(1.35);trail.color.setScalar(1.35);
 const list=[rock,trail,snow,ice,pbr('cliff_side',.9,.88),pbr('rocky_terrain',.85,.96)]
 ice.color.setRGB(.69,.94,1.14);ice.roughness=.22;ice.bumpScale=.038
 snow.color.setRGB(.91,.97,1.05);snow.normalScale.set(.49,.49)
 for(const m of list){
  // Break up tiling with a second, rotated sampling scale.
  m.onBeforeCompile=shader=>{
   shader.fragmentShader=shader.fragmentShader.replace('#include <map_fragment>',`
    #include <map_fragment>
    vec2 uv2=mat2(.8,.6,-.6,.8)*vMapUv;
    vec3 detail=texture2D(map,uv2*3.23).rgb;
    float alpineTint=texture2D(map,uv2*.27).g;
    diffuseColor.rgb=mix(diffuseColor.rgb,detail*diffuse, .21)*(.91+.17*alpineTint);
   `)
  }
 }
 return list
}