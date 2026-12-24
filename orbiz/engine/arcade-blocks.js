'use strict';
Object.assign(worldCategories,{vehicle3:'Транспорт',market3:'Магазин',score3:'Награды'})
Object.assign(categories,worldCategories)
{
 const num=(key,n,max=10000,min=0)=>field(key,n,min,max)
 Object.assign(definitions,{
  sceneReady3:['events','при сборке 3D-сцены'],
  impact3:['events','при столкновении транспорта'],
  vehicle3:['vehicle3','Этот объект — транспорт','скорость',num('speed',14,60,1),'торможение',num('brake',5,20,1)],
  seat3:['vehicle3','Этот объект — пилот'],
  prefab3:['vehicle3','Внешность объекта',choice('kind','box',{box:'Базовая',skip:'Только в редакторе',house:'Дом',small:'Малый дом',car:'Авто',toy:'Игрушка',tower:'Башня',hall:'Ангар'})],
  scenery3:['vehicle3','Добавить',choice('pack','streets',{streets:'Улицы и парк',room:'Квартиру',people:'Прохожих'})],
  bind3:['vehicle3','Удерживать',choice('code','KeyW',{...keys,Space:'Пробел',ShiftLeft:'Левый Shift',ShiftRight:'Правый Shift'}),'→',choice('action','KeyW',{KeyW:'Вперёд',KeyS:'Назад',KeyA:'Влево',KeyD:'Вправо',Space:'Вверх',KeyC:'Вниз',KeyQ:'Крен влево',KeyR:'Крен вправо',ShiftLeft:'Ускорение'})],
  purchase3:['events','после покупки в магазине'],
  credit3:['market3','Изменить баланс на',num('delta',1,1e6,-1e6)],
  update3:['market3','Применить купленную модель и улучшения'],
  prompt3:['vehicle3','Подсказка',field('text','Готово')],
  steer3:['vehicle3','Полёт по взгляду · отклик',num('response',6.5,20,1),'крен',num('roll',4.6,12),'ускорение ×',num('boost',1.38,3,1)],
  arena3:['vehicle3','Граница X',num('x',79,500,2),'Z',num('z',87,500,2),'потолок',num('height',56,400,2),'удар',num('hard',4,80)],
  switch3:['vehicle3','Передать управление пилот ↔ транспорт'],
  lens3:['vehicle3','Переключить камеру'],
  wobble3:['vehicle3','Переключить качание'],
  restore3:['vehicle3','Восстановить сцену и позиции'],
  inspect3:['vehicle3','Показывать цену под прицелом',onOff],
  shop3:['market3','Открыть магазин'],
  bank3:['market3','На старте монет',num('coins',15,1e6),'запас',num('stock',1,99),'ремонт, с',num('wait',15,600)],
  product3:['market3','Модель',field('label','Мини'),'класс',num('rank',1,99,1),'цена',num('cost',10,1e6,1),'скорость +',num('extra',0,50)],
  style3:['market3','Вид модели',num('slot',1,32,1),'корпус',num('skin',1,8,1),field('color','#2ddac9'),'масштаб',num('scale',.6,2,.25)],
  room3:['market3','Интерьер',field('label','Студия'),'цена',num('cost',140,1e6,1),'описание',field('info','Неон')],
  upgrade3:['market3','Апгрейд',choice('stat','speed',{speed:'Скорость',stop:'Торможение',income:'Доход, %'}),'шаг',num('step',2.5,100),'цена',num('price',105,1e6,1),'уровней',num('cap',5,5,1)],
  prize3:['score3','Объект содержит',field('match','Дерево'),'класс',num('rank',1,99,1),'монеты',num('coins',14,1e6)],
  scored3:['score3','Если режим с наградами'],
  enough3:['score3','Если хватает класса для объекта'],
  spend3:['score3','Списать одну модель'],
  pay3:['score3','Начислить награду за объект'],
  break3:['score3','Разобрать объект на части'],
  flash3:['score3','Вспышка при неудаче'],
  home3:['score3','Вернуть на старт через',num('sec',.92,10,.05),'с']
 })
 containers.add('scored3');containers.add('enough3')
}
function usesVehicle3(project){
 return project?.mode==='3d'&&project.space&&project.sprites.some(s=>s.scripts.some(stack=>stack[0]?.type==='sceneReady3'))
}
