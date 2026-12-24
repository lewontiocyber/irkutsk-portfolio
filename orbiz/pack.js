'use strict';
// Наборы ассетов: собрать несколько ассетов, добавить их в движок одной кнопкой, скачать архивом или поделиться ссылкой.
const packKey='orbiz-pack',packLimit=24;
const packId=id=>typeof id==='string'&&/^[a-z0-9-]{1,60}$/.test(id);
let pack=readPack();
function readPack(){
 try{const v=JSON.parse(localStorage.getItem(packKey)||'null');if(v&&Array.isArray(v.ids))return {name:String(v.name||'Мой набор').slice(0,40),ids:[...new Set(v.ids.filter(packId))].slice(0,packLimit)}}catch{}
 return {name:'Мой набор',ids:[]}
}
function savePack(){try{localStorage.setItem(packKey,JSON.stringify(pack))}catch{}renderPack();syncPackToggles()}
const inPack=id=>pack.ids.includes(id);
function packToggle(item){
 const b=document.createElement('button');b.type='button';b.className='mini pack-toggle';b.dataset.pack=item.id;setPackToggle(b);
 b.onclick=e=>{e.stopPropagation();togglePack(item.id)};return b
}
function setPackToggle(b){
 const on=inPack(b.dataset.pack);b.setAttribute('aria-pressed',String(on));
 b.title=on?'Убрать из набора':'Добавить в набор';b.setAttribute('aria-label',b.title);
 b.innerHTML=on?'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="m5 12 5 5 9-10"/></svg>':'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5v14M5 12h14"/></svg>'
}
function syncPackToggles(){for(const b of document.querySelectorAll('.pack-toggle'))setPackToggle(b)}
function togglePack(id){
 if(inPack(id))pack.ids=pack.ids.filter(x=>x!==id);
 else{if(pack.ids.length>=packLimit)return toast('В наборе не больше '+packLimit+' ассетов');pack.ids.push(id);if(pack.ids.length===1)toast('Набор начат: добавляйте ассеты кнопкой «+»')}
 savePack()
}
const packItems=()=>pack.ids.map(id=>items.find(i=>i.id===id)).filter(Boolean);
function packEngineUrl(){const u=new URL($('engineLink').href);u.searchParams.set('pack',pack.ids.join(','));u.searchParams.set('packName',pack.name);return u.href}
function packShareUrl(){return location.origin+location.pathname+'#pack='+pack.ids.join(',')+'&name='+encodeURIComponent(pack.name)}

function renderPack(){
 const allowed=pack.ids.filter(id=>{const i=items.find(x=>x.id===id);return !id.startsWith('example-')&&(!i||(i.kind!=='project'&&!i.downloadOnly))});
 if(allowed.length!==pack.ids.length){pack.ids=allowed;try{localStorage.setItem(packKey,JSON.stringify(pack))}catch{}}
 let bar=$('packBar');
 if(!pack.ids.length){bar?.remove();return}
 if(!bar){bar=document.createElement('section');bar.id='packBar';bar.setAttribute('aria-label','Набор ассетов');document.body.append(bar)}
 const list=packItems(),missing=pack.ids.length-list.length;
 const head=document.createElement('div');head.className='pack-head';
 const name=document.createElement('input');name.value=pack.name;name.maxLength=40;name.setAttribute('aria-label','Название набора');
 name.oninput=()=>{pack.name=name.value.trim().slice(0,40)||'Мой набор';engine.href=packEngineUrl();try{localStorage.setItem(packKey,JSON.stringify(pack))}catch{}};
 const count=document.createElement('span');count.className='pack-count';count.textContent=units(pack.ids.length)+(missing?' · '+missing+' загружается':'');
 head.append(name,count);
 const chips=document.createElement('div');chips.className='pack-chips';
 for(const item of list){
  const chip=document.createElement('span');chip.className='pack-chip';chip.dataset.kind=item.kind;
  const label=document.createElement('button');label.type='button';label.textContent=item.title;label.title=names[item.kind]+' · '+item.title;label.onclick=()=>detail(item);
  const remove=document.createElement('button');remove.type='button';remove.className='pack-remove';remove.textContent='×';remove.setAttribute('aria-label','Убрать · '+item.title);remove.onclick=()=>togglePack(item.id);
  chip.append(label,remove);chips.append(chip)
 }
 const actions=document.createElement('div');actions.className='pack-actions';
 const engine=anchor('Выбрать проект',packEngineUrl(),'external','button primary');
 const archive=button('Скачать .zip',e=>downloadPack(e.currentTarget),'button outline','download');
 const share=button('Ссылка',async()=>{try{await navigator.clipboard.writeText(packShareUrl());toast('Ссылка на набор скопирована')}catch{prompt('Ссылка на набор',packShareUrl())}},'button outline');
 const clear=button('Очистить',()=>{pack.ids=[];savePack()},'text-link');
 actions.append(engine,archive,share,clear);
 bar.replaceChildren(head,chips,actions)
}

const crcTable=(()=>{const t=new Uint32Array(256);for(let n=0;n<256;n++){let c=n;for(let k=0;k<8;k++)c=c&1?0xedb88320^(c>>>1):c>>>1;t[n]=c>>>0}return t})();
function crc32(b){let c=~0;for(let i=0;i<b.length;i++)c=crcTable[(c^b[i])&255]^(c>>>8);return ~c>>>0}
// ZIP без сжатия: картинки и GLB уже сжаты, а архив открывается любым распаковщиком.
function zipFiles(files){
 const enc=new TextEncoder(),parts=[],central=[],d=new Date(),dosTime=(d.getHours()<<11)|(d.getMinutes()<<5)|(d.getSeconds()>>1),dosDate=((d.getFullYear()-1980)<<9)|((d.getMonth()+1)<<5)|d.getDate();
 let offset=0;
 for(const f of files){
  const name=enc.encode(f.name),crc=crc32(f.data),local=new DataView(new ArrayBuffer(30)),cen=new DataView(new ArrayBuffer(46));
  [[0,0x04034b50,4],[4,20,2],[6,0x800,2],[8,0,2],[10,dosTime,2],[12,dosDate,2],[14,crc,4],[18,f.data.length,4],[22,f.data.length,4],[26,name.length,2],[28,0,2]].forEach(([o,v,s])=>s===4?local.setUint32(o,v,true):local.setUint16(o,v,true));
  [[0,0x02014b50,4],[4,20,2],[6,20,2],[8,0x800,2],[10,0,2],[12,dosTime,2],[14,dosDate,2],[16,crc,4],[20,f.data.length,4],[24,f.data.length,4],[28,name.length,2],[30,0,2],[32,0,2],[34,0,2],[36,0,2],[38,0,4],[42,offset,4]].forEach(([o,v,s])=>s===4?cen.setUint32(o,v,true):cen.setUint16(o,v,true));
  parts.push(local,name,f.data);central.push(cen,name);offset+=30+name.length+f.data.length
 }
 const size=central.reduce((n,x)=>n+x.byteLength,0),end=new DataView(new ArrayBuffer(22));
 [[0,0x06054b50,4],[4,0,2],[6,0,2],[8,files.length,2],[10,files.length,2],[12,size,4],[16,offset,4],[20,0,2]].forEach(([o,v,s])=>s===4?end.setUint32(o,v,true):end.setUint16(o,v,true));
 return new Blob([...parts,...central,end],{type:'application/zip'})
}
async function packFile(item){
 if(item.artId&&!item.download){
  const canvas=item.kind==='background'?raster(item,960,540):raster(item,672,432);
  return {ext:'png',blob:await new Promise((ok,fail)=>canvas.toBlob(b=>b?ok(b):fail(Error('Не удалось нарисовать «'+item.title+'»')),'image/png'))}
 }
 const response=await fetchFile(item);
 return {ext:item.ext||new URL(item.download,location.href).pathname.split('.').pop()||'bin',blob:await response.blob()}
}
async function downloadPack(trigger){
 const list=packItems();if(!list.length)return toast('Набор ещё загружается');
 trigger.disabled=true;const label=trigger.lastChild.textContent;
 try{
  const files=[],used=new Set(),manifest={name:pack.name,created:new Date().toISOString(),source:location.origin+location.pathname,assets:[]};let total=0;
  for(const [i,item] of list.entries()){
   trigger.lastChild.textContent='Скачивание '+(i+1)+'/'+list.length;
   const {ext,blob}=await packFile(item);total+=blob.size;
   if(total>200e6)throw Error('Набор больше 200 МБ — скачайте файлы по отдельности');
   let base=String(item.title||item.id).replace(/[\\/:*?"<>|\x00-\x1f]+/g,'_').trim().slice(0,60)||item.id,file=base+'.'+ext,n=2;
   while(used.has(file.toLowerCase()))file=base+' ('+(n++)+').'+ext;used.add(file.toLowerCase());
   files.push({name:file,data:new Uint8Array(await blob.arrayBuffer())});
   manifest.assets.push({id:item.id,title:item.title,kind:item.kind,author:item.author||'Orbiz',license:item.license||'',file})
  }
  files.push({name:'orbiz-pack.json',data:new TextEncoder().encode(JSON.stringify(manifest,null,2))});
  const url=URL.createObjectURL(zipFiles(files)),a=document.createElement('a');
  a.href=url;a.download=(pack.name.replace(/[\\/:*?"<>|]+/g,'_')||'orbiz-pack')+'.zip';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
  toast('Архив готов · '+units(list.length))
 }catch(error){toast(error.message)}
 finally{trigger.disabled=false;trigger.lastChild.textContent=label}
}

(function openSharedPack(){
 const m=/^#pack=([a-z0-9,-]+)(?:&name=([^&]*))?$/.exec(location.hash);if(!m)return;
 const ids=[...new Set(m[1].split(',').filter(packId))].slice(0,packLimit);
 history.replaceState(null,'',location.pathname+location.search);
 if(!ids.length)return;
 let name='Набор';try{name=decodeURIComponent(m[2]||'Набор').slice(0,40)}catch{}
 pack={name,ids};savePack();toast('Открыт набор «'+name+'» · '+units(ids.length))
})();
{
 const renderBase=renderCatalog;
 renderCatalog=function(...args){const out=renderBase.apply(this,args);renderPack();syncPackToggles();return out};
}
renderCatalog();
