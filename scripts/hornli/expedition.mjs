// The navigator is a view of the playable route. Never advance physics to forecast weather.
export const clock=t=>!Number.isFinite(t)?'—':Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')
export function forecast(weather,t){
 if(!(weather?.period>0&&weather.length>0))return null
 const {delay,length,period}=weather
 if(t<delay)return {active:false,left:delay-t}
 const phase=(t-delay)%period
 return phase<length?{active:true,left:length-phase}:{active:false,left:period-phase}
}
export function expedition(s,project,storage){
 const {end,goal,huts,home,weather,nodes,cfg,cuts,motion,surfaces,player}=s.scene
 const rest=huts.find(h=>h.role==='rest'&&h.d>0&&h.d<end)
 const back=goal.win!=='summit',base=home?.d||0
 const storm=project.variables?.find(v=>v.name==='Метель')?.value!==0&&weather
 // Routes with different profiles, physics or weather never share a best time.
 let hash=0
 for(const c of JSON.stringify([nodes,cfg,goal,huts,cuts,surfaces,motion,player.grade,storm]))hash=Math.imul(31,hash)+c.charCodeAt(0)|0
 const key='orbiz.hornli.time.1.'+(hash>>>0).toString(36)
 let best
 try{
  const result=JSON.parse(storage.getItem(key))
  if(Array.isArray(result?.times)&&Number.isFinite(result.total)&&result.total>0)best=result
 }catch{}
 const marks=[]
 if(rest)marks.push({name:'Сольве',d:rest.d})
 marks.push({name:'Вершина',d:end,summit:true})
 if(back){
  if(rest)marks.push({name:'Сольве ↓',d:rest.d,down:true})
  marks.push({name:home?'Хёрнли':'Старт',d:base,down:true,finish:true})
 }
 const times=[]
 let done=false,record=false
 function step(){
  if(done)return
  while(times.length<marks.length){
   const m=marks[times.length]
   if(!(m.finish?s.done:m.summit?s.down||s.done:m.down?s.down&&s.d<=m.d:s.d>=m.d||s.down))break
   times.push(s.time)
  }
  if(!s.done)return
  done=true
  record=!best||s.time<best.total
  if(record){
   try{storage.setItem(key,JSON.stringify({total:s.time,times,falls:s.falls}))}catch{}
  }
 }
 return {marks,best,times,step,get record(){return record},forecast:()=>forecast(storm,s.time)}
}

export function navigatorPanel(){
 const hud=document.getElementById('hud'),desc=document.getElementById('desc')
 const nav=document.createElement('div'),result=document.createElement('div')
 nav.id='expWatch';nav.hidden=true;hud.append(nav)
 result.id='expResult';result.hidden=true;desc.after(result)
 nav.innerHTML='<div class="expTop"><b>Хёрнли</b><time></time></div><svg viewBox="0 0 280 88" aria-hidden="true"><defs><linearGradient id="heightFog" x1="0" x2="0" y1="0" y2="1"><stop stop-color="#8bddff" stop-opacity=".42"/><stop offset="1" stop-color="#51baff" stop-opacity=".03"/></linearGradient></defs><path d="M8 18H272M8 45H272M8 72H272" stroke="#bce6ff" stroke-opacity=".15" stroke-dasharray="3 4"/><path class="silhouette" fill="url(#heightFog)"/><path class="outline" stroke-width="1.75" stroke="#b3e6ff" fill="none"/><g class="stops"></g><g class="pin"><path d="M0 0v92" stroke="#ffbc5f" stroke-dasharray="3 2"/><circle r="7" fill="#ffb143" opacity=".3"/><circle r="3.6" fill="#ffc16b" stroke="#fff4dd"/></g></svg><div class="forecast"></div><div class="splits"></div><small></small>'
 const $=q=>nav.querySelector(q),pin=$('.pin'),time=$('time'),sky=$('.forecast')
 let run,s,last=-1,splitCount=0,expanded=false,rows=[],stroke
 let store
 try{store=localStorage;expanded=store.getItem('orbiz.hornli.watch')==='1'}catch{}
 const show=()=>{nav.hidden=!expanded;hud.classList.toggle('watchOn',expanded)}
 function toggle(){
  expanded=!expanded;show()
  try{store.setItem('orbiz.hornli.watch',expanded?'1':'0')}catch{}
  last=-1
 }
 function reset(next,project){
  s=next;run=expedition(s,project,store);last=-1;splitCount=0
  show()
  const {end}=s.scene,route=s.rows.filter(row=>row.d>=0&&row.d<=end)
  const min=Math.min(...route.map(a=>a.y)),max=Math.max(...route.map(a=>a.y))
  stroke=d=>{
   const depth=Math.min(end,Math.max(0,d))
   return [8+264*depth/end,78-68*(s.floor(depth,s.floor(depth,0).x).y-min)/Math.max(1,max-min)]
  }
  const graph=Array.from({length:220},(_,i)=>stroke(end*i/219).map(x=>x.toFixed(1)).join(' ')).join('L')
  $('.outline').setAttribute('d','M'+graph);$('.silhouette').setAttribute('d','M8 84L'+graph+'V84Z')
  $('.stops').innerHTML=run.marks.filter(m=>!m.down).map(m=>{
   const [x,y]=stroke(m.d)
   return '<circle cx="'+x+'" cy="'+y+'" r="3.5" stroke="#cdf2ff" stroke-width="1.5" fill="#234260"/>'
  }).join('')
  $('.splits').replaceChildren()
  rows=run.marks.map(m=>{
   const row=document.createElement('div');row.innerHTML='<span></span><em></em><time>—</time>'
   row.firstChild.textContent=m.name;$('.splits').append(row);return row
  })
  $('small').textContent=run.best?'Лучшее время  '+clock(run.best.total):'Первый финиш сохранит время'
  result.textContent=run.best?'Личный рекорд  ·  '+clock(run.best.total):''
  result.hidden=!run.best
 }
 function tick(){
  const before=run.times.length
  run.step()
  if(before!==run.times.length)last=-1
  if((!expanded||s.time-last<.15)&&!s.done)return
  last=s.time
  const p=run.forecast()
  const weather=p?(p.active?'Метель ещё  ':'До метели  ')+clock(Math.ceil(p.left)):'Ясно'
  sky.textContent=weather+'   ·   Срывов '+s.falls
  sky.classList.toggle('alarm',!!p&&(p.active||p.left<18))
  $('.expTop b').textContent=s.down?'Спуск':'Подъём'
  time.textContent=clock(s.time)
  pin.setAttribute('transform','translate('+stroke(s.d).join(' ')+')')
  if(splitCount!==run.times.length||s.time<1||splitCount===0){
   splitCount=run.times.length
   rows.forEach((row,i)=>{
    const t=run.times[i],old=run.best?.times[i]
    row.className=i===splitCount?'now':i<splitCount?'passed':''
    row.lastChild.textContent=clock(t)
    if(t&&old){
     row.children[1].textContent=(t>old?'+':'−')+Math.abs(old-t).toFixed(1)+' с'
     row.children[1].className=t>old?'slow':''
    }
   })
  }
  if(s.done){
   result.textContent=(run.record?'Личный рекорд':'Лучшее  '+clock(run.best.total))+'   ·   '+run.marks.filter(m=>!m.down).map((m,i)=>m.name+' '+clock(run.times[i])).join('   ·   ')
   result.hidden=false
  }
 }
 return {reset,tick,toggle}
}
