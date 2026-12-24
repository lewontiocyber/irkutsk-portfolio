'use strict';

// Editor chrome only. No UI handlers run in the standalone or embedded player.
(() => {
  if (typeof playingFile === 'undefined' || playingFile) return;

  const select = selector => document.querySelector(selector);
  const label = (node, text) => {
    node.title = text;
    node.setAttribute('aria-label', text);
  };
  function decorate(el, glyph) {
    if (!el) return;
    if (!el.querySelector('svg')) el.insertAdjacentHTML('afterbegin', icon(glyph));
    if (el.matches('button,a')) label(el, el.title || el.textContent.trim());
  }
  for (const [selector, glyph] of Object.entries({
    '[data-nav=studio]':'code', '[data-nav=projects]':'folder', '[data-nav=templates]':'blocks',
    '.ecosystem-link':'library', '#layoutSettings':'layers', '#varManager':'variable',
    '#customManager':'plus', '#projectMenu':'folder', '#drawAsset':'pencil',
    '#uploadAsset':'upload', '.community-library':'library', '#builtinAssetsOnly':'box',
    '#projectAssetsOnly':'folder', '.palette-panel h2':'blocks', '.script-panel h2':'code',
    '.sprites-panel h2':'layers', '.library-head h2':'library'
  })) decorate(select(selector), glyph);

  const create = actionButton('Создать', () => chooseProjectMode(), 'primary', 'plus');
  create.id = 'studioCreate';
  label(create, 'Создать проект');
  select('.top-end').append(create);
  select('.project-identity').after($('worldModes'), $('worldWide'));
  if ($('kitCommands')) {
    $('kitCommands').setAttribute('aria-label', 'Инструменты');
    $('kitCommands').insertAdjacentHTML('beforeend', '<kbd>Ctrl K</kbd>');
  }
  const status = document.createElement('span');
  status.className = 'studio-save';
  $('saveState').before(status);
  status.append($('saveState'));
  function showSaveState() {
    const savedHere = $('saveState').textContent === 'Сохранено';
    status.querySelector('svg')?.remove();
    if (savedHere) status.insertAdjacentHTML('afterbegin',icon('check'));
    status.title = $('saveState').title;
    status.classList.toggle('not-saved', !savedHere && !!$('saveState').textContent);
  }
  new MutationObserver(showSaveState).observe($('saveState'), {childList:true});
  showSaveState();

  // Keep the user's custom layout intact and leave focus mode on play or scene switch.
  const layout = select('.workarea');
  const focus = iconButton('Развернуть скрипты', 'expand', () => {
    setFocus(!document.body.classList.contains('script-focus'));
  });
  focus.id = 'focusScripts';
  focus.setAttribute('aria-pressed', 'false');
  select('.script-panel .panel-head').append(focus);
  function setFocus(active) {
    document.body.classList.toggle('script-focus', active);
    focus.setAttribute('aria-pressed', String(active));
    label(focus, active ? 'Вернуть панели (Esc)' : 'Развернуть скрипты');
  }
  const leaveFocus = () => {
    if (document.body.classList.contains('script-focus')) setFocus(false);
  };
  for (const el of [$('run'),$('layoutSettings'),$('worldSceneTab'),create,select('[data-nav=help]')]) {
    el.addEventListener('click', leaveFocus);
  }
  new MutationObserver(leaveFocus).observe(layout, {attributes:true, attributeFilter:['data-custom-layout']});
  new MutationObserver(leaveFocus).observe(document.body, {attributes:true, attributeFilter:['data-world-tab']});
  matchMedia('(max-width: 900px)').addEventListener('change', leaveFocus);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !$('dialog').open && !document.fullscreenElement &&
        !e.target.closest('input,textarea,select,[contenteditable=true]')) leaveFocus();
  });

  // When the stage shares a row with scripts, reveal scene tools on demand.
  const sceneTools = actionButton('Инструменты сцены', () => {
    const expanded = sceneTools.getAttribute('aria-expanded') === 'true';
    sceneTools.setAttribute('aria-expanded', String(!expanded));
  }, 'outline', 'sliders');
  sceneTools.id = 'sceneTools';
  sceneTools.setAttribute('aria-expanded','false');
  $('worldBar').prepend(sceneTools);

  // A phone has room for only one full panel per row. Keep the others one tap away.
  const shortcuts = document.createElement('nav');
  shortcuts.id = 'panelShortcuts';
  shortcuts.hidden = true;
  shortcuts.setAttribute('aria-label','Перейти к панели');
  for (const [title, selector] of [
    ['Сцена','.stage-panel'], ['Скрипты','.script-panel'],
    ['Блоки','.palette-panel'], ['Ассеты','#library']
  ]) {
    const jump = actionButton(title, () => {
      const target = select(selector);
      target.scrollIntoView({
        block:'start', behavior:matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
      });
      target.tabIndex = -1;
      target.focus({preventScroll:true});
    },'tab');
    shortcuts.append(jump);
  }
  select('.project-bar').after(shortcuts);
  $('worldBlocksTab').addEventListener('click', () => {
    if (matchMedia('(max-width: 900px)').matches) {
      select('.script-panel').scrollIntoView({block:'start',behavior:'instant'});
    }
  });

  // One search pattern for existing cards and lists. No project data is rewritten.
  function searchBox(placeholder, id) {
    const field = document.createElement('label');
    field.className = 'studio-search';
    field.innerHTML = icon('search');
    const input = document.createElement('input');
    input.type = 'search';
    input.id = id;
    input.autocomplete = 'off';
    input.placeholder = placeholder;
    input.setAttribute('aria-label', placeholder.replace('…',''));
    field.append(input);
    return {field, input};
  }
  function escapeSearch(input) {
    input.addEventListener('keydown', e => {
      if (e.key !== 'Escape' || !input.value) return;
      e.preventDefault();
      e.stopPropagation();
      input.value = '';
      input.dispatchEvent(new Event('input'));
    });
  }
  $('blockSearch').type = 'search';
  escapeSearch($('blockSearch'));
  const normalize = value => value.trim().toLocaleLowerCase('ru').replaceAll('ё','е');
  function filter(items, input, getName, empty) {
    const words = normalize(input.value).split(/\s+/);
    let count = 0;
    for (const item of items) {
      const title = normalize(getName(item));
      item.hidden = !words.every(word => title.includes(word));
      if (!item.hidden) count++;
    }
    empty.hidden = count > 0 || !items.length;
  }
  function emptyMessage(message) {
    const empty = document.createElement('div');
    empty.className = 'studio-empty';
    empty.setAttribute('role','status');
    empty.hidden = true;
    empty.textContent = message;
    return empty;
  }
  const dock = $('library');
  const cards = $('libraryCards');
  const {field, input} = searchBox('Найти ассет…','assetSearch');
  const empty = emptyMessage('Нет совпадений в этом разделе');
  const head = select('.library-head');
  $('libraryTabs').after(field);
  cards.after(empty);
  escapeSearch(input);

  const arrows = document.createElement('div');
  arrows.className = 'studio-arrows';
  head.append(arrows);
  const scroll = sign => cards.scrollBy({
    left: sign * Math.max(100, cards.clientWidth - 120),
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth'
  });
  const prev = iconButton('Предыдущие ассеты','chevronRight', () => scroll(-1));
  const next = iconButton('Следующие ассеты','chevronRight', () => scroll(1));
  arrows.append(prev, next);
  function updateArrows() {
    prev.disabled = cards.scrollLeft < 1;
    next.disabled = cards.scrollLeft >= cards.scrollWidth - cards.clientWidth - 1;
  }
  cards.addEventListener('scroll', updateArrows, {passive:true});
  new ResizeObserver(updateArrows).observe(cards);

  let listKey = '';
  let lastProject;
  function showAssets() {
    const key = libraryTab + ':' + $('projectAssetsOnly').getAttribute('aria-pressed');
    if (p?.id !== lastProject || key !== listKey) {
      if (lastProject && lastProject !== p?.id) leaveFocus();
      lastProject = p?.id;
      listKey = key;
      input.value = '';
      cards.scrollLeft = 0;
    }
    for (const placeholder of cards.querySelectorAll(':scope > .asset-card > svg:empty')) {
      placeholder.outerHTML = icon('sprite');
    }
    const items = cards.querySelectorAll(':scope > :is(.asset-box,.asset-card)');
    filter(items, input, item => (item.querySelector('.asset-card') || item).textContent, empty);
    dock.classList.toggle('no-match', !empty.hidden);
    updateArrows();
  }
  input.addEventListener('input', () => { cards.scrollLeft = 0; showAssets(); });
  new MutationObserver(showAssets).observe(cards, {childList:true});
  showAssets();

  const body = $('dialogBody');
  // Saving the name restores focus to the opener. Consume Enter before the
  // browser can activate that button a second time on keypress.
  body.addEventListener('keydown', event => {
    if (event.key === 'Enter' && event.target.matches('input.dialog-input') && event.target.onkeydown) {
      event.preventDefault();
    }
  });
  function updateDialog() {
    if (body.querySelector('#projectSearch')) return;
    const grid = body.querySelector(':scope > .template-grid');
    const mine = $('dialogTitle').textContent === 'Мои проекты';
    const items = grid ? grid.querySelectorAll('.template-card') :
      mine ? body.querySelectorAll('.asset-manage') : [];
    if (!mine && grid && items.length === 2 && items[0].querySelector('b')?.textContent === '2D') {
      grid.classList.add('mode-choice');
      const [flat, world] = items;
      flat.querySelector('svg')?.remove();
      world.querySelector('svg')?.remove();
      const art = (flat) => {
        const pane = document.createElement('span');
        pane.className = 'mode-art' + (flat ? ' flat' : '');
        pane.setAttribute('aria-hidden', 'true');
        const layers = document.createElement('span');
        for (let i=0; i<(flat?3:6); i++) layers.append(document.createElement('bdi'));
        if (flat) layers.lastChild.innerHTML = icon('landscape');
        pane.append(layers);
        return pane;
      };
      flat.prepend(art(true));
      world.prepend(art(false));
      return;
    }
    if (!items.length || (items.length < 4 && !mine)) return;
    const {field, input} = searchBox(mine ? 'Найти проект…' : 'Найти пример…','projectSearch');
    const empty = emptyMessage('Совпадений нет. Попробуйте другое название.');
    escapeSearch(input);
    input.oninput = () => filter(items, input, item => item.textContent, empty);
    body.prepend(field, empty);
  }
  new MutationObserver(updateDialog).observe(body, {childList:true});
  updateDialog();
})();
