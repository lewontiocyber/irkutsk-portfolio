'use strict';

// Pin only built-in block identifiers. Projects, editable values and procedure
// names never enter the favourites store or the standalone game.
(() => {
  if (typeof playingFile === 'undefined' || playingFile) return;
  const palette = $('palette'), heading = $('categoryName');
  const bar = document.createElement('div');
  bar.className = 'pins-head';
  heading.before(bar);
  bar.append(heading);
  const list = document.createElement('div');
  list.id = 'pinList';
  list.hidden = true;
  palette.after(list);
  const star = '<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="m12 2.8 2.95 6 6.62.97-4.8 4.65 1.14 6.59L12 17.9 6.09 21l1.14-6.58-4.8-4.65 6.62-.97z"/></svg>';
  const forbidden = new Set(['call','define','variableChip','drive']);
  const defined = type => typeof type === 'string' && Object.hasOwn(definitions,type) && !forbidden.has(type);
  const storage = 'orbiz-studio-favorite-blocks-v1';
  function load() {
    try {
      const value = JSON.parse(localStorage.getItem(storage));
      if(Array.isArray(value))return new Set(value.filter(defined));
    } catch {}
    return new Set();
  }
  let saved = load(), showing = false;
  function visible(type) {
    return defined(type) && (nativeWorld() || !Object.hasOwn(worldCategories,definitions[type][0]))
      && (!/^model[A-Z]/.test(type) || (!nativeWorld() && !!modelAsset(actor()?.asset)));
  }
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'pinsButton';
  button.setAttribute('aria-controls',list.id);
  const count = document.createElement('span');
  button.innerHTML = star;
  button.append(count);
  const title = document.createElement('h3');
  title.className = 'pins-title';
  title.textContent = 'Избранное';
  bar.append(title,button);
  function label(node, text, pressed) {
    node.title = text;
    node.setAttribute('aria-label', text);
    node.setAttribute('aria-pressed',String(pressed));
  }
  function updateButton() {
    const n = [...saved].filter(visible).length;
    count.textContent = n;
    count.hidden = !n;
    label(button,showing?'Вернуться к категории':'Избранные блоки · '+n,showing);
    title.hidden = !showing;
    heading.hidden = showing;
    list.hidden = !showing;
    palette.classList.toggle('pins-hidden',showing);
  }
  function rowFor(el,type) {
    const row = document.createElement('div');
    row.className = 'pin-row';
    const mark = document.createElement('button');
    mark.type = 'button';
    mark.className = 'pin-block';
    mark.innerHTML = star;
    const name=el.textContent.trim().replace(/\s+/g,' ') || categories[definitions[type][0]];
    function paint() {
      const active = saved.has(type);
      label(mark,(active?'Убрать из избранного · ':'В избранное · ')+name,active);
    }
    mark.addEventListener('click',()=>{
      const index = showing ? [...list.children].indexOf(row) : -1;
      if(saved.has(type))saved.delete(type);else saved.add(type);
      try {localStorage.setItem(storage, JSON.stringify([...saved]))}
      catch {toast('Избранное сохранится до закрытия страницы')}
      paint();
      if(showing){
        palette.querySelectorAll('.pin-row').forEach(r=>r.updatePin());
        renderPins();
        (list.children[Math.min(index,list.children.length-1)]?.querySelector('.pin-block') || button).focus({preventScroll:true});
      } else updateButton();
    });
    row.updatePin=paint;
    paint();
    if(el.parentElement)el.before(row);
    row.append(el,mark);
    return row;
  }
  function renderPins() {
    updateButton();
    list.replaceChildren();
    if(!showing)return;
    for(const type of saved) {
      if(visible(type))list.append(rowFor(makeBlock(block(type),true),type));
    }
    if(!list.childElementCount) {
      const tip=document.createElement('p');
      tip.className='pin-tip';
      tip.textContent='Нажми звезду рядом с блоком, чтобы он появился здесь.';
      const back=actionButton('К списку блоков',()=>setView(false),'outline');
      list.append(tip,back);
    }
  }
  function setView(value) {
    showing=value;
    renderPins();
    palette.closest('.palette-body').scrollTop=0;
  }
  function decorate() {
    for(const el of palette.querySelectorAll(':scope > [data-block-type]')) {
      const type=el.dataset.blockType;
      if(defined(type))rowFor(el,type);
    }
    if(showing)renderPins();else updateButton();
  }
  button.addEventListener('click',()=>setView(!showing));
  $('categories').addEventListener('click',()=>{if(showing)setView(false)},true);
  $('blockSearch').addEventListener('input',()=>{if(showing)setView(false)});
  addEventListener('storage',e=>{
    if(e.key!==storage&&e.key!==null)return;
    saved=load();
    palette.querySelectorAll('.pin-row').forEach(r=>r.updatePin());
    renderPins();
  });
  new MutationObserver(decorate).observe(palette,{childList:true});
  decorate();
})();
