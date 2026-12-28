'use strict';
function previewVehicle3(source){
 const panel=document.createElement('dialog'),frame=document.createElement('iframe'),close=document.createElement('button')
 panel.className='vehicle-preview';frame.title=source.title;frame.src='arcade.html?quality='+displaySettings().quality
 close.textContent='×  В редактор';close.onclick=()=>panel.close()
 async function send(e){
  if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data!=='orbiz-ready')return
  const doc=frame.contentDocument
  if(doc&&!doc.querySelector('[data-orbiz-preview]')){
    frame.contentWindow.ORBIZ_CONFIG=window.ORBIZ_CONFIG
    for(const src of ['admin-tools.js?v=rift9','progress.js?v=rift9']){
      const script=doc.createElement('script');script.dataset.orbizPreview='';script.src=src;doc.body.append(script)
    }
  }
  await connectScene(frame,source);
  if(!frame.isConnected)return;
  frame.contentWindow.postMessage({orbiz:source},location.origin==='null'?'*':location.origin)
 }
 window.addEventListener('message',send)
 panel.onclose=()=>{window.removeEventListener('message',send);panel.remove()}
 panel.append(frame,close);document.body.append(panel);panel.showModal();frame.focus()
}
async function exportVehicle3(source){
 const [html,css,js]=await Promise.all(['arcade.html','arcade.css','arcade.js'].map(async url=>{
  const r=await fetch(url);if(!r.ok)throw Error('Не удалось загрузить плеер Orbiz');return r.text()
 }))
 const data=JSON.stringify({project:source}).replaceAll('<','\\u003c')
 const page=html.replace('<link rel="stylesheet" href="arcade.css">',()=>'<style>'+css+'</style>')
 .replace('<script src="arcade.js?v=scene-tools2"></script>',()=>'<script>window.orbizSource='+data+';<\/script><script>'+js.replace(/<\/script/gi,'<\\/script')+'<\/script>')
 .replace(/<a href="\/">[\s\S]*?<label>/,'<label>')
 downloadBlob(new Blob([page],{type:'text/html'}),source.title+'.html')
}

function selectVehicleScripts(){
 if(!usesVehicle3(p))return
 selected=p.sprites.find(a=>a.scripts.some(stack=>stack.some(b=>b.type==='vehicle3')))?.id||p.sprites[0]?.id
 category='vehicle3'
 selectWorldMode('scene')
}
