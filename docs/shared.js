const glyphs = {
  city: '<path d="M2 21h20M4 21V9l6-3v15M10 21V3h8v18M18 12h3v9M7 11v1m0 3v1m7-9v1m0 3v1m0 3v1"/>',
  book: '<path d="M12 6C9 4 6 4 2 4v15c4 0 7 0 10 2 3-2 6-2 10-2V4c-4 0-7 0-10 2Zm0 0v15"/>',
  game: '<path d="M7 5h10c3 0 4 3 5 11 .4 4-2 5-5 2l-2-2H9l-2 2c-3 3-5.4 2-5-2C3 8 4 5 7 5Zm-2 6h5m-2.5-2.5v5M15 12h.5m2-3h.5"/>',
  git: '<path fill="currentColor" stroke="none" d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.5-1.4-1.3-1.8-1.3-1.8-1.1-.7.1-.7.1-.7 1.2.1 1.8 1.3 1.8 1.3 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.8-1.6-2.6-.3-5.4-1.3-5.4-5.8 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.6 11.6 0 0 1 5.9 0C17.2 5 18.2 5.3 18.2 5.3c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.9 1.2 3.2 0 4.5-2.8 5.5-5.4 5.8.4.4.8 1.1.8 2.2v3.2c0 .3.2.7.8.6A11.7 11.7 0 0 0 12 .6Z"/>',
  compass: '<circle cx="12" cy="12" r="9.5"/><path d="m16.5 7.5-3 6-6 3 3-6Z"/>',
  photos: '<rect x="5" y="3" width="16" height="16" rx="2.5"/><path d="m6 15 4-4 3 3 3-4 5 5M2 7v12q0 3 3 3h12"/><circle cx="10" cy="7.5" r="1"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  cube: '<path d="m12 1 9.5 5.4v11.2L12 23l-9.5-5.4V6.4ZM2.5 6.4 12 12l9.5-5.6M12 12v11"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  save: '<path d="M6 3h12v18l-6-4-6 4Z"/>',
  file: '<path d="M5 2h9l5 5v15H5ZM13 2v6h6M9 12h6m-6 4h5"/>',
  play: '<path d="M6 3v18l14-9Z" fill="currentColor"/>',
  clock: '<circle cx="12" cy="12" r="9.5"/><path d="M12 6v6l4 2"/>',
  flag: '<path d="M5 22V3m0 1c4-5 8 4 15 0v10c-6 4-9-5-15 0"/>',
  mine: '<circle cx="12" cy="12" r="7" fill="currentColor"/><path d="M1 12h22M12 1v22M4 4l16 16m0-16L4 20"/><circle cx="10" cy="10" r="1" fill="white" stroke="white"/>',
  rotate: '<path d="M20 9a8.5 8.5 0 1 0 0 6M20 3v6h-6"/>',
};
function icon(key) {
  return '<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + glyphs[key] + '</svg>';
}
const $ = id => document.getElementById(id);
const nav = [['index','city','我的世界'], ['study','book','学习资料'], ['games','game','小游戏']];
const brand = '<a class="brand" href="index.html"><img src="assets/cube.svg" width="35" height="38" alt=""><span>CARVE DREAM</span></a>';
const repo = 'https://github.com/thegravity2006-ctrl/CARVE-DREAM';
$('site-header').innerHTML = '<div class="wrap bar">'+ brand + '<nav aria-label="主导航">' +
  nav.map(([page, symbol, label]) => '<a href="'+page+'.html" '+ (document.body.dataset.page===page ? 'aria-current="page"' : '') + '>'+icon(symbol)+label+'</a>').join('') +
  '</nav><a href="'+repo+'" class="github" aria-label="GitHub 仓库" target="_blank" rel="noopener noreferrer">'+icon('git')+'<span>GitHub</span></a></div>';
if ($('footer')) $('footer').innerHTML='<div class="wrap"><b>琢光绮梦团队出品</b><span>'+($('footer').dataset.note || 'CARVE DREAM')+'</span></div>';
for (const el of document.querySelectorAll('[data-icon]')) el.innerHTML=icon(el.dataset.icon);
function localRead(key, fallback) {
  try { return JSON.parse(localStorage.getItem('tg.'+key)) ?? fallback; } catch { return fallback; }
}
function localSave(key, value) {
  try { localStorage.setItem('tg.'+key, JSON.stringify(value)); return true; } catch { return false; }
}
function wireDialog(dialog) {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close();});
}
