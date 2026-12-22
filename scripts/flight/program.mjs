export const fleet=[],decor=[],prizes=[],styles=[],packs=new Set()
export const bindings=new Map(),prefabs=new Map()
export const options={coins:0,stock:1,wait:15,speed:14,brake:5,inspect:false}
export const mods=['speed','stop','income'].map(stat=>({stat,step:0,price:0,cap:0}))
export const prize=name=>prizes.find(row=>row.match.split('|').some(token=>token.trim()&&name.includes(token.trim())))
export const rankOf=name=>prize(name)?.rank??0
export const flightSpeed=(base,i,level)=>base+fleet[i].extra+level*mods[0].step
export function configure(type,p,actor){
 switch(type){
  case 'prefab3':prefabs.set(actor.id,p.kind);break
  case 'bind3':bindings.set(p.code,p.action);break
  case 'vehicle3':Object.assign(options,{vehicle:actor.id,speed:p.speed,brake:p.brake});break
  case 'seat3':options.seat=actor.id;break
  case 'scenery3':packs.add(p.pack);break
  case 'bank3':Object.assign(options,p);break
  case 'inspect3':options.inspect=p.enabled==='yes';break
  case 'steer3':case 'arena3':Object.assign(options,p);break
  case 'product3':if(fleet.length<32)fleet.push({...p,name:p.label,rank:Math.round(p.rank),cost:Math.round(p.cost)});break
  case 'style3':styles[Math.round(p.slot)-1]={color:/^#[0-9a-f]{6}$/i.test(p.color)?p.color:'#34aaff',scale:p.scale,skin:Math.round(p.skin)-1};break
  case 'prize3':if(prizes.length<100)prizes.push(p);break
  case 'room3':if(decor.length<3)decor.push([p.label,p.info,Math.round(p.cost)]);break
  case 'upgrade3':Object.assign(mods.find(m=>m.stat===p.stat),p);break
  default:return false
 }
 return true
}
export function ready(){
 if(!options.vehicle)throw Error('Добавь блок «Этот объект — транспорт» под событием сборки сцены.')
 if(!fleet.length)fleet.push({name:'Базовая',rank:1,cost:1,extra:0})
 fleet.forEach((v,i)=>Object.assign(v,{skin:i%8,scale:.7,color:'#36decb'},styles[i],{desc:prizes.filter(r=>r.rank===v.rank).map(r=>r.match.split('|').join(', ')).join(', ')}))
}
