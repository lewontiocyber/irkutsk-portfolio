import * as T from 'three'

const CAP=1.5

export function tunePlay(f){
 const w=f.w;if(!w||f._belowTuned)return
 f._belowTuned=true
 const r=w.renderer
 window.__belowPerf=()=>({
  calls:r?.info?.render?.calls, tris:r?.info?.render?.triangles,
  programs:r?.info?.programs?.length, pixelRatio:r?.getPixelRatio?.(),
  shadow:w.sun?.shadow?.mapSize?.x, tone:r?.toneMapping, hidden:document.hidden
 })
 if(r){
  const cap=()=>Math.min(window.devicePixelRatio||1,CAP)
  const orig=r.setPixelRatio.bind(r)
  r.setPixelRatio=v=>orig(Math.min(Number(v)||1,cap()))
  orig(cap())
  r.toneMapping=T.ACESFilmicToneMapping
  r.toneMappingExposure=1.08
  r.shadowMap.enabled=true
  r.shadowMap.type=T.PCFShadowMap
  r.shadowMap.autoUpdate=true
  r.outputColorSpace=T.SRGBColorSpace
 }
 const sun=w.sun
 if(sun){
  sun.color?.set(0xffe2b8)
  sun.intensity=Math.max(sun.intensity||2.2,2.55)
  sun.castShadow=true
  if(sun.shadow){
   const mapSize=sun.shadow.mapSize,setSize=mapSize.set.bind(mapSize)
   mapSize.set=(x,y)=>setSize(Math.min(x,512),Math.min(y||x,512))
   setSize(512,512)
   sun.shadow.map?.dispose();sun.shadow.map=null
   Object.assign(sun.shadow.camera,{left:-42,right:42,top:36,bottom:-36,near:4,far:120})
   sun.shadow.bias=-.00018
   sun.shadow.normalBias=.028
   sun.shadow.camera.updateProjectionMatrix()
  }
 }
 if(w.ambient){
  w.ambient.color?.set(0xd7ecff)
  w.ambient.groundColor?.set(0x6a5a42)
  w.ambient.intensity=Math.max(w.ambient.intensity||1.2,1.35)
 }
 if(w.scene){
  w.scene.background=new T.Color(0x8fb7c9)
  if(w.scene.fog){
   w.scene.fog.color?.set(0x9bb8c4)
   if('density' in w.scene.fog)w.scene.fog.density=.0036
  }else w.scene.fog=new T.FogExp2(0x9bb8c4,.0036)
 }
 if(w.draw&&!w._belowHiddenHook){
  w._belowHiddenHook=true
  const draw=w.draw.bind(w)
  w.draw=(...args)=>{
   if(document.hidden)return
   if(r){
    r.toneMapping=T.ACESFilmicToneMapping
    r.toneMappingExposure=1.08
    r.shadowMap.type=T.PCFShadowMap
   }
   return draw(...args)
  }
 }
}
