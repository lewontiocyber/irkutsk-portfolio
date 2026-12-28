import * as T from 'three'

const cache=new Map()

function hash(x,y,s=0){
 const n=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453123
 return n-Math.floor(n)
}
function noise(x,y,s=0){
 const x0=Math.floor(x),y0=Math.floor(y),fx=x-x0,fy=y-y0
 const u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy)
 const a=hash(x0,y0,s),b=hash(x0+1,y0,s),c=hash(x0,y0+1,s),d=hash(x0+1,y0+1,s)
 return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v
}
function fbm(x,y,s=0){
 let v=0,a=.5,f=1
 for(let i=0;i<5;i++){v+=a*noise(x*f,y*f,s+i*19);a*=.5;f*=2.03}
 return v
}
function canvasTex(n,paint,{srgb=true,repeat=3}={}){
 const c=document.createElement('canvas');c.width=c.height=n
 const ctx=c.getContext('2d',{willReadFrequently:true})
 const img=ctx.createImageData(n,n)
 paint(img.data,n)
 ctx.putImageData(img,0,0)
 const t=new T.CanvasTexture(c)
 t.wrapS=t.wrapT=T.RepeatWrapping
 t.repeat.set(repeat,repeat)
 t.anisotropy=4
 t.colorSpace=srgb?T.SRGBColorSpace:T.NoColorSpace
 t.needsUpdate=true
 return t
}
function pack(kind){
 if(cache.has(kind))return cache.get(kind)
 const n=256
 let maps
 if(kind==='concrete'){
  const albedo=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=x/N,v=y/N
    const seam=Math.min(Math.abs((u*4)%1-.5),Math.abs((v*4)%1-.5))
    const joint=seam<.018?0.72:1
    const grit=fbm(u*18,v*18,2)
    const stain=fbm(u*3.2,v*2.4,7)
    const wet=Math.max(0,.42-v)*(.55+stain)
    const base=168+grit*28-stain*22-wet*38
    const i=(x+y*N)*4
    d[i]=base*joint;d[i+1]=(base+4)*joint;d[i+2]=(base+2)*joint;d[i+3]=255
   }
  },{repeat:2.4})
  const bump=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=x/N,v=y/N
    const seam=Math.min(Math.abs((u*4)%1-.5),Math.abs((v*4)%1-.5))
    const h=Math.round(118+fbm(u*22,v*22,3)*70-(seam<.02?48:0))
    const i=(x+y*N)*4;d[i]=d[i+1]=d[i+2]=h;d[i+3]=255
   }
  },{srgb:false,repeat:2.4})
  const rough=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=x/N,v=y/N
    const wet=Math.max(0,.38-v)
    const h=Math.round(168+fbm(u*9,v*9,4)*50-wet*70)
    const i=(x+y*N)*4;d[i]=d[i+1]=d[i+2]=h;d[i+3]=255
   }
  },{srgb:false,repeat:2.4})
  maps={albedo,bump,rough}
 }else if(kind==='rock'){
  const albedo=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=x/N,v=y/N,g=fbm(u*11,v*11,11),c=fbm(u*27,v*27,5)
    const i=(x+y*N)*4
    d[i]=78+g*52+c*18;d[i+1]=74+g*46+c*12;d[i+2]=68+g*38;d[i+3]=255
   }
  },{repeat:3.2})
  const bump=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const h=Math.round(70+fbm(x/N*16,y/N*16,8)*140)
    const i=(x+y*N)*4;d[i]=d[i+1]=d[i+2]=h;d[i+3]=255
   }
  },{srgb:false,repeat:3.2})
  maps={albedo,bump,rough:null}
 }else if(kind==='silt'){
  const albedo=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=x/N,v=y/N,g=fbm(u*8,v*8,13),ripple=Math.sin((u*22+fbm(u*4,v*4,1)*3)*Math.PI)
    const i=(x+y*N)*4
    d[i]=92+g*28+ripple*6;d[i+1]=78+g*22;d[i+2]=58+g*16;d[i+3]=255
   }
  },{repeat:4})
  const bump=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const h=Math.round(90+fbm(x/N*10,y/N*10,6)*80+Math.sin(x*.18)*12)
    const i=(x+y*N)*4;d[i]=d[i+1]=d[i+2]=h;d[i+3]=255
   }
  },{srgb:false,repeat:4})
  maps={albedo,bump,rough:null}
 }else if(kind==='gravel'){
  const albedo=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=x/N,v=y/N,g=fbm(u*20,v*20,17),p=hash(Math.floor(u*48),Math.floor(v*48),3)
    const i=(x+y*N)*4
    d[i]=110+g*40+p*30;d[i+1]=104+g*34+p*22;d[i+2]=92+g*28;d[i+3]=255
   }
  },{repeat:5})
  maps={albedo,bump:null,rough:null}
 }else if(kind==='steel'){
  const albedo=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const u=x/N,v=y/N
    const brush=Math.sin((v*180+fbm(u*3,v*40,2)*4)*Math.PI)*.5+.5
    const rust=Math.max(0,fbm(u*6,v*6,21)-.62)*2.4
    const i=(x+y*N)*4
    d[i]=118+brush*36+rust*70;d[i+1]=124+brush*32-rust*20;d[i+2]=128+brush*28-rust*40;d[i+3]=255
   }
  },{repeat:2})
  const rough=canvasTex(n,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const brush=Math.sin(y*.9)*.5+.5
    const h=Math.round(70+brush*50+fbm(x/N*8,y/N*8,9)*40)
    const i=(x+y*N)*4;d[i]=d[i+1]=d[i+2]=h;d[i+3]=255
   }
  },{srgb:false,repeat:2})
  maps={albedo,bump:null,rough}
 }else{
  const albedo=canvasTex(256,(d,N)=>{
   for(let y=0;y<N;y++)for(let x=0;x<N;x++){
    const g=fbm(x/N*14,y/N*14,29)
    const i=(x+y*N)*4
    d[i]=28+g*22;d[i+1]=62+g*38;d[i+2]=34+g*18;d[i+3]=255
   }
  },{repeat:2})
  maps={albedo,bump:null,rough:null}
 }
 cache.set(kind,maps)
 return maps
}

export function surfaceMaps(kind){return pack(kind)}

export function applyMaps(mat,kind,opts={}){
 if(!mat)return mat
 const m=pack(kind)
 if(m.albedo){mat.map=m.albedo;mat.map.repeat.set(opts.repeat??m.albedo.repeat.x,opts.repeat??m.albedo.repeat.y)}
 if(m.bump){mat.bumpMap=m.bump;mat.bumpScale=opts.bump??.045}
 if(m.rough)mat.roughnessMap=m.rough
 mat.needsUpdate=true
 return mat
}

export function pbr(kind,opts={}){
 const mat=new T.MeshStandardMaterial({
  color:opts.color??0xffffff,
  roughness:opts.roughness??(kind==='steel'?.38:.86),
  metalness:opts.metalness??(kind==='steel'?.72:.04),
  vertexColors:!!opts.vertexColors,
  side:opts.side??T.FrontSide
 })
 return applyMaps(mat,kind,opts)
}
