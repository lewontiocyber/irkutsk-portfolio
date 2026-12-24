'use strict';

// A view cube for the editor. No scene nodes, exported objects or game controls.
(() => {
  if (typeof playingFile === 'undefined' || playingFile) return;
  const canvas = $('worldCanvas'), stage = canvas.closest('.stage-viewport');
  const compass = document.createElement('div');
  compass.id = 'viewCompass';
  compass.style.display = 'none'; // Invisible if the editor DOM is cloned for standalone playback.
  compass.hidden = true;
  compass.setAttribute('role','group');
  compass.setAttribute('aria-label','Ракурс редактора');
  const directions = [
    ['front', 'Спереди', 'Z', [0,0,1]], ['right', 'Справа', 'X', [1,0,0]],
    ['up', 'Сверху', 'Y', [0,1,.0001]], ['back', 'Сзади', '−Z', [0,0,-1]],
    ['left', 'Слева', '−X', [-1,0,0]], ['down', 'Снизу', '−Y', [0,-1,.0001]]
  ];
  const cube = document.createElement('div');
  cube.className = 'view-cube';
  const space = document.createElement('div');
  space.className = 'view-space';
  space.append(cube);
  const control = (label, text, action) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.title = label;
    b.setAttribute('aria-label', label);
    b.textContent = text;
    b.addEventListener('click',action);
    return b;
  };
  const dropdown = document.createElement('div');
  dropdown.id = 'viewDirections';
  dropdown.hidden = true;
  function showMenu(open) {
    dropdown.hidden = !open;
    toggle.setAttribute('aria-expanded', String(open));
  }
  const toggle = control('Выбрать ракурс', 'Вид', () => showMenu(dropdown.hidden));
  toggle.className = 'view-trigger';
  toggle.setAttribute('aria-controls',dropdown.id);
  toggle.setAttribute('aria-expanded','false');
  for (const [name, title, axis, vector] of directions) {
    const face = control(title,axis,()=>align(vector));
    face.className = 'view-face';
    face.dataset.view = name;
    // The accessible dropdown also exposes the faces on the far side.
    face.tabIndex = -1;
    face.setAttribute('aria-hidden','true');
    cube.append(face);
    const action = control(title,title,()=>align(vector));
    action.dataset.look = name;
    const letter = document.createElement('span');
    letter.textContent = axis;
    action.prepend(letter);
    dropdown.append(action);
  }
  dropdown.append(
    control('Диагональный ракурс','По диагонали',()=>align([1,1,1])),
    control('Фокус на выделении','В фокусе',()=>{dismiss();if(available())focusKit()}),
    control('Сохранить или вернуть ракурс','Мои ракурсы',()=>{dismiss();if(available())cameraMenu()})
  );
  compass.append(space,toggle,dropdown);
  stage.append(compass);

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let orbit, animation = 0, pending = 0;
  function available() {
    return document.body.matches('.world-mode[data-world-tab=scene]') &&
      !canvas.hidden && $('worldUnavailable').hidden && !runtime.active &&
      !$('stageWrap').matches('.large-window,:fullscreen') && !document.hidden &&
      !!worldView?.orbit && !worldView.playing;
  }
  function stop() {
    if(animation)cancelAnimationFrame(animation);
    animation=0;
  }
  function dismiss() {
    showMenu(false);
    stop();
  }
  function paint() {
    if(compass.hidden || !worldView?.camera || runtime.active)return;
    const cam = worldView.camera;
    cam.updateMatrixWorld();
    // Invert the Y basis on both sides to transform Three's view rotation to CSS.
    const m = cam.matrixWorldInverse.elements;
    cube.style.transform='matrix3d('+[m[0],-m[1],m[2],0,-m[4],m[5],-m[6],0,m[8],-m[9],m[10],0,0,0,0,1].join(',')+')';
  }
  function refresh() {
    pending=0;
    const show = available();
    compass.hidden=!show;
    const next = show ? worldView.orbit : null;
    if(orbit!==next) {
      dismiss();
      orbit?.removeEventListener('change',paint);
      orbit?.removeEventListener('start',dismiss);
      orbit=next;
      orbit?.addEventListener('change',paint);
      orbit?.addEventListener('start',dismiss);
    }
    if(show)paint();
  }
  function schedule() {
    if(!pending)pending=requestAnimationFrame(refresh);
  }
  function align(vector) {
    dismiss();
    if(!available())return;
    if(compass.contains(document.activeElement))toggle.focus({preventScroll:true});
    const camera=worldView.camera, project=p, scene=runtime.sceneKey;
    const target=orbit.target.clone();
    const from=camera.position.clone().sub(target);
    const radius=from.length();
    if(radius<1e-6)return;
    from.normalize();
    const to=from.clone().fromArray(vector).normalize();
    const axis=from.clone().cross(to);
    if(axis.lengthSq()<1e-12)axis.set(0,Math.abs(from.y)<.99?1:0,Math.abs(from.y)<.99?0:1).cross(from);
    axis.normalize();
    const angle=from.angleTo(to), start=performance.now();
    const step=time=>{
      animation=0;
      if(!available() || p!==project || runtime.sceneKey!==scene || worldView.camera!==camera || !orbit)return;
      const t=reduced.matches || angle<.002 ? 1 : Math.min(1,Math.max(0,(time-start)/310));
      if(t===1)camera.position.copy(to);
      else camera.position.copy(from).applyAxisAngle(axis,angle*t*t*(3-2*t));
      camera.position.multiplyScalar(radius).add(target);
      orbit.update();
      if(t<1)animation=requestAnimationFrame(step);
      else worldView.ui.savePose(camera.position.toArray(),orbit.target.toArray());
    };
    step(start);
  }
  // React before the next paint when the play state changes. A second check
  // lets the first scene frame initialise its renderer on slower devices.
  function sync() {
    if(pending)cancelAnimationFrame(pending);
    refresh();
    if(compass.hidden && !runtime.active && !canvas.hidden && !document.hidden &&
      document.body.matches('.world-mode[data-world-tab=scene]'))schedule();
  }
  const observer=new MutationObserver(sync);
  for(const node of [document.body,canvas,$('stageWrap'),$('worldUnavailable'),$('run'),$('stop'),$('runState')]) {
    if(node)observer.observe(node,{attributes:true,attributeFilter:['class','hidden','data-world-tab','disabled','aria-pressed']});
  }
  document.addEventListener('visibilitychange',sync);
  document.addEventListener('fullscreenchange',schedule);
  document.addEventListener('pointerdown',event=>{
    if(!dropdown.hidden&&!compass.contains(event.target))showMenu(false);
  },true);
  compass.addEventListener('focusout',event=>{
    if(!compass.contains(event.relatedTarget))showMenu(false);
  });
  compass.addEventListener('keydown',event=>{
    if(event.key==='Escape'&&!dropdown.hidden) {
      event.stopPropagation();
      showMenu(false);
      toggle.focus({preventScroll:true});
    }
  });
  schedule();
})();
