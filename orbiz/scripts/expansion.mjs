export const variants={}
export function expand(items){
 const add=(id,base,title,cost,stats,color)=>{
  variants[id]={base,color}
  items[id]={...items[base],title,name:title,cost,...stats}
 }
 const colors=[0x169b84,0xeb7632,0xa766c4,0xd64450,0x263646]
 ;[120,250,500,1200,3000].forEach((liters,i)=>add('v'+(5+i),'v4',['Бочка «Риф»','Бочка «Тайга»','Бочка «Урал»','Мягкая цистерна','Складная цистерна'][i],[130,420,1300,5200,19000][i],{liters,scoop:2.6+i*.8},colors[i]))
 add('lever200','hand_pump_heavy','Рычажный насос',2450,{crank:200},colors[0])
 add('lever550','hand_pump_heavy','Поршневой насос',6200,{crank:550},colors[1])
 ;[180,420,1200,2800,5000].forEach((lps,i)=>add('turbo'+i,i<2?'pump_industrial':'pump_siphon',['Каскад','Вихрь','Тайфун','Шторм','Левиафан'][i],[29000,48000,92000,155000,240000][i],{lps,watts:[4500,6500,9500,15000,24000][i]},colors[i]))
 ;[20000,80000,250000,1000000].forEach((cap,i)=>add('silo'+i,'tank_poly',['Силос','Резервуар','Водохранилище','Гидропарк'][i],[2200,6400,15600,52000][i],{cap},colors[i]))
 ;[5000,12000,30000].forEach((watts,i)=>add('wind_farm'+i,'wind_turbine_big','Ветропарк '+watts/1000+' кВт',[3850,8500,20200][i],{watts},colors[i]))
}
export const skills={speed:'Скорость бега и ходьбы +12%',strength:'Сила ручного насоса +25%',quick:'Скорость набора воды +30%',swim:'Скорость плавания +20%'}
export function train(f,id){
 const s=f.net.s,n=s.skills?.[id]||0,cost=10*[25,120,600,3000,15000][n]
 if(!skills[id]||!(s.money>=cost))return false
 s.money-=cost;(s.skills??={})[id]=n+1;f.save();return true
}
