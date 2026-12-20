export function locker(f,items,icons,inv,sheet){
 const g=f.net,panel=document.createElement('section')
 panel.className='locker';panel.hidden=true;sheet.parentElement.append(panel)
 const style=document.createElement('style');style.textContent=`
 .pit-layer:has(.locker:not([hidden])) .pit-sheet{display:none!important}
 .locker{position:absolute;inset:0;margin:auto;padding:20px;border:1px solid #507a8d;background:#102732;color:#e5f6ff;border-radius:14px;width:min(92%,640px);height:fit-content;max-height:90%;overflow:auto;font:600 15px/1.3 "Segoe UI",sans-serif}
 .locker h3{margin:0 0 12px;font-size:21px}.locker p{color:#93cdde;margin:10px 0}
 .locker div{display:grid;grid-template-columns:repeat(auto-fit,minmax(112px,1fr));gap:5px}
 .locker div button{display:flex!important;flex-direction:column;justify-content:center;align-items:center;min-height:94px;white-space:normal;overflow-wrap:anywhere;gap:4px;line-height:1.2}.locker button{font:inherit;font-size:12px;border:1px solid #407082;background:#1f4153;color:inherit;padding:5px;border-radius:7px;cursor:pointer}
 .locker button:disabled{opacity:.55;cursor:default}.locker button:hover:enabled{background:#1b7569}
 .locker img{width:38px;height:38px;display:block;margin:auto;object-fit:contain}
 .locker header{display:flex;justify-content:space-between;align-items:start}
 .locker output{display:block;color:#78f3b4;margin-top:8px}
 `;sheet.parentElement.append(style)
 const resume=f.ui.resume
 f.ui.resume=()=>{panel.hidden=true;resume()}
 panel.onclick=e=>e.stopPropagation()
 return u=>{
  const merge=(slots,item)=>{
   if(!item||items[item.id].liters||item.litres)return false
   for(const a of slots)if(a&&a.id===item.id&&a.energy===item.energy&&a.life===item.life&&a.count<25){
    const n=Math.min(25-a.count,item.count);a.count+=n;item.count-=n
    if(!item.count)return true
   }
   return false
  }
  const capacity=u.sku==='storage_box_m'?16:6
  u.slots??=[]
  const ownerId=u.id
  f.pause(true);f.ui.show('pause');f.menu=true;panel.hidden=false
  function render(msg=''){
   u=g.units.find(x=>x.id===ownerId)
   if(!u){f.ui.resume();return}
   u.slots??=[]
   const p=inv.state()
   panel.innerHTML='<header><h3>'+items[u.sku].title+' · '+u.slots.length+' / '+capacity+'</h3><button>Закрыть ×</button></header><p>Забрать в инвентарь</p><div></div><p>Положить в ящик</p><div></div><output></output>'
   panel.querySelector('button').onclick=()=>f.ui.resume()
   const [stored,bag]=panel.querySelectorAll('div')
   const add=(parent,x,click)=>{
    const b=document.createElement('button')
    b.disabled=!x||!click
    if(x){
     const img=document.createElement('img');img.src=icons[items[x.id].icon];img.alt='';b.append(img)
     b.append(document.createTextNode(items[x.id].title+(x.count>1?' ×'+x.count:'')+(x.litres?' · '+(x.litres<1?Math.floor(x.litres*1000+1e-7)+' мл':Math.floor(x.litres+1e-8)+' л'):'')))
    }else b.textContent='—'
    b.onclick=click;parent.append(b)
   }
   for(let i=0;i<capacity;i++){
    const slot=u.slots[i]
    add(stored,slot,()=>{
     if(merge(p.bag,slot)){u.slots.splice(i,1);f.save();return render('Перенесено')}
     const free=p.order.find(n=>n>0&&n!==5&&!p.bag[inv.idx(n)])
     if(!free){f.save();return render('Освободи слот на панели')}
     inv.putStored(u.slots.splice(i,1)[0],free);f.save();render('Перенесено')
    })
   }
   for(const n of p.order.slice(0,-1)){
    const slot=n?p.bag[inv.idx(n)]:{id:'v'+p.v,count:1,litres:g.s.carry,bonus:p.bonus,clean:p.clean}
    add(bag,slot,()=>{
     if(n&&merge(u.slots,slot)){p.bag[inv.idx(n)]=null;f.save();return render('В ящике')}
     if(u.slots.length>=capacity){f.save();return render('Ящик заполнен')}
     if(!n){
      const swap=p.bag.findIndex(x=>items[x?.id]?.liters)
      if(swap<0)inv.emptyHand();else{inv.chooseSlot(swap===5?7:swap+1);p.bag[swap]=null}
     }else p.bag[inv.idx(n)]=null
     u.slots.push(slot);inv.chooseSlot(0);f.save();render('В ящике')
    })
   }
   panel.querySelector('output').textContent=msg
  }
  render()
 }
}
