// Alpine component system. Only connected start stacks instantiate components.
export function assemble(project){
 const nodes=[],huts=[],cuts=[],surfaces=[],regions=[],hints=[],cfg={},components={}
 let player
 for(const a of project.sprites){
  if(!a.world||a.visible===false)continue
  const [w,h,l]=a.world.scale
  const part={x:a.x/12,y:a.y/12,d:-a.modelDepth/12,w,h,l,name:a.name,color:a.world.color}
  for(const stack of a.scripts||[]){
   if(stack[0]?.type!=='start')continue
   for(const {type,params:p} of stack){
    switch(type){
     case 'alpinePoint':nodes.push({...part});break
     case 'alpineHut':huts.push({...part,role:p.role});break
     case 'alpinePlayer':player=p;break
     case 'alpineCut':if(p.to>p.from)cuts.push([p.from,p.to,p.side==='left'?-1:1,p.offset,p.width]);break
     case 'alpineMaterial':surfaces.push(p);break
     case 'alpineRegion':regions.push(p);break
     case 'alpineHint':hints.push(p);break
     default:
      if(type.startsWith('alpine')||type==='viewMode'||type==='viewRange'){
       components[type]=p;cfg[type]=+p.n
      }
    }
   }
  }
 }
 if(!player)throw Error('Добавь к старту блок «Этот объект — альпинист»')
 nodes.sort((a,b)=>a.d-b.d)
 if(nodes.some(p=>!Number.isFinite(p.d)||Math.abs(p.d)>2200))throw Error("Глубина профиля должна быть в пределах 2200 м")
 if(nodes.length<2||nodes[0].d>0||nodes.at(-1).d<=0||nodes.some((a,i)=>i&&a.d===nodes[i-1].d))throw Error('Нужны точки профиля с разной глубиной по обе стороны старта Z = 0')
 const home=huts.find(h=>h.role==='home')
 const goal=components.alpineGoal||{end:nodes.at(-1).d,base:0,top:Math.round(nodes.at(-1).y),win:'summit'}
 const end=Math.min(goal.end,nodes.at(-1).d)
 const zone=(list,d)=>list.findLast(p=>p.from<=d&&d<p.to)
 return {player,home,goal,end,cfg,nodes,huts,cuts,zone,surfaces,regions,hints,
  weather:components.alpineWeather,style:components.alpineStyle||{coat:'#eb6014',rope:'#ff7733',scale:65},
  light:components.alpineLight||{sunrise:74,power:18},motion:components.alpineMotion||{snow:1.48,ice:.99,ascent:1.42},
  controls:components.alpineControls||{anchor:'KeyE',camera:'KeyV'},title:components.alpineTitle,
  third:components.viewMode?.mode!=='first',range:components.viewRange?.n||3.38}
}