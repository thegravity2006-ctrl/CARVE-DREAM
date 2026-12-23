const reader=$('reader');
wireDialog(reader);
const saved = new Set(localRead('bookmarks',[]));
const groups=['全部',...new Set(materials.map(m=>m.category)),'已收藏'];
let active='全部', reading;
for(const category of groups){
  const button=document.createElement('button');
  button.textContent=category;
  button.onclick=()=>{active=category;render();};
  $('filters').append(button);
}
function download(item){
  if(item.pdf){
    const link=document.createElement('a');
    link.href=item.pdf;
    link.download=item.filename;
    link.click();
    return;
  }
  const text=[item.title,'CARVE DREAM · 学习资料 · '+item.category,item.content].join('\n\n');
  const link=document.createElement('a');
  link.href=URL.createObjectURL(new Blob(['\uFEFF',text.replaceAll('\n','\r\n')],{type:'text/plain;charset=utf-8'}));
  link.download=item.title+'.txt';
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),30000);
}
function preview(item){
  if(item.pdf){
    window.open(item.pdf,'_blank','noopener');
    return;
  }
  reading=item;
  $('subject').textContent=item.category+' · 原创资料';
  $('reading-title').textContent=item.title;
  $('content').textContent=item.content;
  reader.showModal();
  reader.scrollTop=0;
}
function render(){
  [...$('filters').children].forEach(btn=>btn.setAttribute('aria-pressed',btn.textContent===active));
  const key=$('query').value.toLowerCase().trim();
  const found=materials.filter(m=>
    (active==='全部'||m.category===active||(active==='已收藏'&&saved.has(m.id)))&&
    [m.title,m.category,m.summary,m.content].join(' ').toLowerCase().includes(key));
  $('count').textContent='共 '+found.length+' 份资料';
  $('empty').hidden=!!found.length;
  $('resources').replaceChildren();
  for(const item of found){
    const row=document.createElement('article');
    row.className='resource';
    row.innerHTML='<span class="badge">'+icon('file')+'</span><button class="inspect"><b></b><span></span></button><span class="kind"></span>'+
      '<div class="tools"><button class="icon-btn bookmark">'+icon('save')+'</button><button class="btn soft">预览</button><button class="btn primary">下载 TXT</button></div>';
    row.querySelector('b').textContent=item.title;
    row.querySelector('.inspect span').textContent=item.summary;
    row.querySelector('.kind').textContent=item.category;
    if(item.pdf){
      row.classList.add('featured');
      const cover=document.createElement('img');
      cover.src=item.cover;
      cover.alt='';
      row.querySelector('.badge').replaceWith(cover);
      const meta=document.createElement('small');
      meta.textContent=item.info;
      row.querySelector('.inspect').append(meta);
      row.querySelector('.soft').textContent='在线阅读';
      row.querySelector('.primary').textContent='下载 PDF';
    }
    const star=row.querySelector('.bookmark');
    const refresh=()=>{
      star.setAttribute('aria-pressed',saved.has(item.id));
      star.title=saved.has(item.id)?'取消收藏':'收藏';
      star.setAttribute('aria-label',star.title+item.title);
    };
    refresh();
    star.onclick=()=>{
      saved.has(item.id)?saved.delete(item.id):saved.add(item.id);
      const ok=localSave('bookmarks',[...saved]);
      if(active==='已收藏') render(); else refresh();
      if(!ok) $('count').textContent='浏览器限制存储，收藏仅在当前页面有效';
    };
    row.querySelector('.inspect').onclick=row.querySelector('.soft').onclick=()=>preview(item);
    row.querySelector('.primary').onclick=()=>download(item);
    $('resources').append(row);
  }
}
$('query').oninput=render;
$('download').onclick=()=>download(reading);
$('print').onclick=()=>window.print();
$('clear').onclick=()=>{active='全部';$('query').value='';render();};
render();
