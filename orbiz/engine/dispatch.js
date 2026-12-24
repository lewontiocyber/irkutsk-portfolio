(()=>{
const proto=window.OrbizWorld.prototype,draw=proto.draw;
proto.draw=function(...args){
 const result=draw.apply(this,args),f=this.flow;
 if(f?.ready&&f.net.goalsL&&!f.dispatch&&f.key?.startsWith('orbiz:pit:1:'))install(f);
 return result
};
function install(f){
 const g=f.net, sheet=f.w.canvas.parentElement.querySelector('.pit-sheet')
 if(!sheet)return
 f.dispatch=true
 const state=()=>g.s.dispatch??={wallet:0}
 // Settle already bottled stock once, then leave all new water in the tanks.
 const prior=state()
 if(prior.grade!=null){
  const stock=(prior.packs||0)*72+(prior.count||0)*6+(prior.litres||0)
  g.s.sold+=stock;g.s.money+=stock*g.price*g.factor
  g.s.dispatch={wallet:prior.wallet||0}
  f.save()
 }
 state();window.installBasin?.(f)
 const nav=sheet.querySelector('nav')
 nav.style.flexWrap='wrap'
 function button(el,title,action,disabled=false){
  const b=document.createElement('button');b.textContent=title;b.disabled=disabled
  if(disabled)b.style.opacity='.58'
  b.onclick=e=>{e.stopPropagation();action();f.save();render()}
  el.append(b);return b
 }
 let tab
 button(nav,'Кошелёк',()=>{tab='Кошелёк'})
 function render(){
  f.menu=false
  const s=g.s,d=state(),c=sheet.querySelector('.content')
  sheet.querySelector('header strong').textContent=tab
  sheet.querySelector('header span').textContent=Math.floor(s.money)+' ₽'
  for(const b of nav.children)b.setAttribute('aria-pressed',String(b.textContent===tab))
  c.replaceChildren();c.className='content'
  function row(title,note){
   const el=document.createElement('div')
   el.style.cssText='display:flex;align-items:center;gap:12px;flex-wrap:wrap;background:#10395dea;border-left:3px solid #6be4db;padding:10px 14px;margin:6px 0;color:white'
   const label=document.createElement('div');label.style.flex='1 1 155px'
   const strong=document.createElement('strong');strong.textContent=title
   const sub=document.createElement('div');sub.style.cssText='font-size:13px;color:#c0dcec';sub.textContent=note
   label.append(strong,sub);el.append(label);c.append(el);return el
  }
  const footer=sheet.querySelector('footer span')
  if(tab==='Кошелёк'){
   footer.textContent='Средства в кошельке защищены от покупок до возврата на счёт.'
   for(const take of [true,false]){
    const balance=take?s.money:d.wallet
    const el=row(take?'Счёт станции':'Личный кошелёк',balance.toFixed(2)+' ₽')
    for(const n of [25,50,100])button(el,(take?'Снять ':'Внести ')+n+'%',()=>{
     const amount=Math.floor(balance*n+1e-7)/100*(take?1:-1)
     s.money=Math.max(0,s.money-amount);d.wallet=Math.max(0,d.wallet+amount)
    },balance*n<1)
   }
  }
 }
}
})();
