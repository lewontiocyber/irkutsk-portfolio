'use strict';
Object.assign(worldCategories,{alpine3:'Альпинизм'})
Object.assign(categories,worldCategories)
{
 const n=(key,val,min=0,max=2000)=>field(key,val,min,max)
 const side=choice('side','right',{right:'вправо',left:'влево'})
 const zone=[n('from',10), 'до',n('to',24)]
 Object.assign(definitions,{
  alpinePlayer:['alpine3','Этот объект — альпинист','рост склона от',n('grade',76,10,200),'%'],
  alpinePoint:['alpine3','Профиль горы через этот объект'],
  alpineHut:['alpine3','Построить здесь',choice('role','home',{home:'стартовую хижину',rest:'приют'})],
  alpineMaterial:['alpine3','Покрытие',choice('kind','snow',{snow:'снег',ice:'лёд',rock:'камень'}),'от',...zone],
  alpineCut:['alpine3','Траверс',side,'от',...zone,'сдвиг',n('offset',10,1,25),'ширина',n('width',1.76,1,6)],
  alpineGoal:['alpine3','Вершина на',n('end',638,5),'высоты',n('base',3260,0,9999),'и',n('top',4478,0,9999),choice('win','return',{return:'вернуться домой',summit:'финиш на вершине'})],
  alpineWeather:['alpine3','Метель через',n('delay',72),'с · период',n('period',238,30),'с · длительность',n('length',59,10),'с'],
  alpineLight:['alpine3','Рассвет за',n('sunrise',74,1),'с · фонарь',n('power',18,0,80)],
  alpineStyle:['alpine3','Цвет куртки',field('coat','#eb6014'),'трос',field('rope','#ff7733'),'размер ледоруба %',n('scale',65,35,100)],
  alpineControls:['alpine3','Страховка',choice('anchor','KeyE',{KeyE:'E',KeyQ:'Q',KeyT:'T'}),'камера',choice('camera','KeyV',{KeyV:'V',KeyB:'B',KeyZ:'Z'})],
  alpineMotion:['alpine3','Шаг по снегу',n('snow',1.48,.3,4),'льду',n('ice',.99,.3,4),'с опорой',n('ascent',1.42,.3,4)],
  alpineTitle:['alpine3','Заголовок',field('title','Восхождение'),'подзаголовок',field('subtitle','До рассвета')],
  alpineHint:['alpine3','Подсказка от',...zone,field('text','Вперёд')],
  alpineRegion:['alpine3','Участок от',...zone,field('text','Гребень')],
 alpineAxes:['alpine3','Ледорубы · шаг вверх, см',n3(108,40,150)],
 alpineHold:['alpine3','Время хвата, с',n3(2.4,1,6)],
 alpineSlide:['alpine3','Скольжение, м/с',n3(2.6,1,5)],
 alpineClip:['alpine3','Установка страховки, с',n3(1.8,1,4)],
 alpineRope:['alpine3','Длина страховки, м',n3(6,3,12)]
 })
}
function usesAlpine3(project){
 return project.mode==='3d'&&project.sprites.some(a=>a.scripts.some(stack=>stack[0]?.type==='start'&&stack.some(b=>b.type==='alpinePlayer')))
}
