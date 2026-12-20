(() => {
  const page = document.body.dataset.page;
  const base = document.body.dataset.base || '';
  const icon = (path, size=20) => `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;
  const paths = {
    search:'<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
    sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
    moon:'<path d="M21 13A9 9 0 0 1 11 3a9.1 9.1 0 1 0 10 10Z"/>',
    github:'<path fill="currentColor" stroke="none" d="M12 .8A11.5 11.5 0 0 0 8.4 23.2c.6.1.8-.2.8-.5v-2.1c-3.3.7-4-1.4-4-1.4-.5-1.3-1.3-1.7-1.3-1.7-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1.1 1.8 2.8 1.3 3.5 1 .1-.7.4-1.2.8-1.5-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.4 11.4 0 0 1 6 0C17.4 5 18.4 5.3 18.4 5.3c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.5-2.7 5.5-5.4 5.8.5.4.8 1.1.8 2.2v3c0 .3.2.6.8.5A11.5 11.5 0 0 0 12 .8Z"/>',
    left:'<path d="m14.5 6-6 6 6 6"/>',right:'<path d="m9 6 6 6-6 6"/>',arrow:'<path d="M4 12h16m-7-7 7 7-7 7"/>',
    menu:'<path d="M3 5h18M3 12h18M3 19h18"/>',
    close:'<path d="m6 6 12 12m0-12L6 18"/>',
    map:'<path d="m3 5 6-2 6 3 6-2v15l-6 2-6-3-6 2zm6-2v15m6-12v15"/>'
  };
  const links = [['home','首页'],['classes','源码检索'],['mechanisms','机制研究'],['objects','注册对象'],['tests','实验室'],['method','关于']];
  document.body.insertAdjacentHTML('afterbegin', `<header class="topbar"><div class="wrap top-inner">
    <a class="brand" href="${base}index.html"><img src="${base}assets/art/mark.svg" alt="">MC<span>Atlas</span></a>
    <nav id="nav" class="nav" aria-label="主导航">${links.map(([id,label])=>`<a ${page===id?'aria-current="page"':''} href="${base}${id==='home'?'index':id}.html">${label}</a>`).join('')}</nav>
    <div class="top-actions">
      <a class="gtmc" target="_blank" rel="noopener" href="https://www.techmc.wiki/zh">GTMC ↗</a>
      <button class="icon-btn" id="themeBtn" aria-label="切换明暗主题" title="切换明暗主题"><span class="sun">${icon(paths.sun)}</span><span class="moon">${icon(paths.moon)}</span></button>
      <a class="icon-btn" href="https://github.com/FILLYLIN/mc-atlas" target="_blank" rel="noopener" aria-label="GitHub 仓库">${icon(paths.github,21)}</a>
      <button type="button" class="icon-btn menu" aria-label="导航菜单" aria-controls="nav" aria-expanded="false">${icon(paths.menu)}${icon(paths.close)}</button>
    </div></div></header>`);
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('nav');
  const isOpen = () => nav.classList.contains('open');
  function toggle(show) {
    menu.setAttribute('aria-expanded',show);
    nav.classList.toggle('open',show);
  }
  // Keep the tap target attached while the click bubbles from the icon.
  menu.addEventListener('click',()=>toggle(!isOpen()));
  function closeOutside(e) {
    if (isOpen() && !menu.contains(e.target) && !nav.contains(e.target)) toggle(false);
  }
  document.addEventListener('pointerdown',closeOutside);
  document.addEventListener('click',closeOutside);
  nav.addEventListener('click',e=>{
    if (isOpen() && e.target.closest('a')) toggle(false);
  });
  document.addEventListener('keydown',e=>{
    if (e.key==='Escape' && isOpen()) {
      toggle(false);
      menu.focus();
    }
  });
  matchMedia('(max-width:850px)').addEventListener('change',()=>toggle(false));
  document.body.insertAdjacentHTML('beforeend',`<footer><div class="wrap"><span>MC Atlas &nbsp; / &nbsp; Minecraft Java 26.3</span><div><a href="${base}method.html">数据与方法</a><a href="${base}method.html#credits">实拍来源</a><a href="https://www.techmc.wiki/zh" target="_blank" rel="noopener">techmc.wiki ↗</a></div></div></footer>`);
  document.querySelectorAll('[data-icon],.search .ico').forEach(el=>el.innerHTML=icon(paths[el.dataset.icon||'search']));
})();
