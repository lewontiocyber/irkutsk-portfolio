'use strict';
function previewAlpine(source){
 const panel=document.createElement('dialog'),frame=document.createElement('iframe'),close=document.createElement('button')
 panel.className='vehicle-preview';frame.title=source.title;frame.src='alpine/?preview&quality='+displaySettings().quality
 close.textContent='×  В редактор';close.onclick=()=>panel.close()
 async function send(e){
  if(e.source!==frame.contentWindow||e.origin!==location.origin||e.data!=='orbiz-ready')return
  await connectScene(frame,source);
  if(!frame.isConnected)return;
  frame.contentWindow.postMessage({orbiz:source},location.origin==='null'?'*':location.origin)
 }
 window.addEventListener('message',send)
 panel.onclose=()=>{window.removeEventListener('message',send);panel.remove()}
 panel.append(frame,close);document.body.append(panel);panel.showModal();frame.focus()
}

function selectAlpineScripts(){
 if(!usesAlpine3(p))return
 selected=p.sprites.find(a=>a.scripts.some(stack=>stack.some(b=>b.type==='alpinePlayer'))).id
 category='alpine3';selectWorldMode('scene')
}
templateProjects.unshift([alpineExample.title,'Альпинизм · выбери альпиниста и меняй блоки маршрута, страховки и погоды.','monitor',()=>{const copy=validated(alpineExample);copy.id=uid();return copy}])
async function exportAlpine(source){
 const read=async name=>{const r=await fetch('alpine/'+name);if(!r.ok)throw Error('Не удалось собрать плеер');return r}
 const inline=async name=>{const blob=await(await read(name)).blob();return new Promise((ok,no)=>{const reader=new FileReader();reader.onload=()=>ok(reader.result);reader.onerror=no;reader.readAsDataURL(blob)})}
 const files={'relief.bin':await inline('relief.bin')}
 for(const id of ['cliff_side','rock_face','rocky_terrain','snow_02'])for(const kind of ['diff','nor_gl']){
  const name='surfaces/'+id+'-'+kind+'.jpg';files[name]=await inline(name)
 }
 const html=await(await read('index.html')).text(),css=await(await read('summit.css')).text(),js=await(await read('play.js')).text()
 const data=JSON.stringify(source).replaceAll('<','\\u003c')
 const page=html.replace(/<link rel="stylesheet".*?>/,()=>'<style>'+css+'</style>').replace(/<nav>.*?<\/nav>/,'').replace(/<script src=.*?<\/script>/,()=>'<script>window.bundledProject='+data+';window.alpineFiles='+JSON.stringify(files)+';'+js.replaceAll('</script','<\\/script')+'</script>')
 downloadBlob(new Blob([page],{type:'text/html'}),source.title+'.html')
}
