
  (()=>{const q=new URLSearchParams(location.search),theme=q.get('theme');
    if(q.get('play')==='1'&&['dark','light'].includes(theme))document.documentElement.dataset.shell=theme;
  })()
  