// Reflow the public text into a responsive article or a locally typeset reading image.
(()=>{
  const reader=$('notice-reader'),body=$('notice-body');
  let active,page=0,illustrated=false;
  wireDialog(reader);
  function drawPage(lines){
    const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
    const font='34px "Songti SC","SimSun","Microsoft YaHei",serif';
    const rows=[];
    ctx.font=font;
    for(const p of lines){
      let row='';
      for(const letter of p){
        if(ctx.measureText(row+letter).width>976){rows.push(row);row='';}
        row+=letter;
      }
      rows.push(row,'');
    }
    canvas.width=1160;canvas.height=308+rows.reduce((n,t)=>n+(t?59:21),0);
    ctx.fillStyle='#fffdf6';ctx.fillRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle='#155956';ctx.fillRect(90,126,980,4);ctx.font='bold 31px sans-serif';
    ctx.fillText('CARVE DREAM     /     琢光绮梦',90,95);
    ctx.textAlign='right';ctx.fillText(active.category,1070,95);ctx.textAlign='left';
    ctx.font=font;ctx.fillStyle='#1b3336';
    let y=212;
    for(const line of rows){ctx.fillText(line,90,y);y+=line?59:21;}
    ctx.fillStyle='#51726e';ctx.font='26px sans-serif';
    ctx.fillText(active.date+'    /    网页阅读版',90,canvas.height-65);
    ctx.textAlign='right';ctx.fillText((page+1)+' / '+active.pages.length,1070,canvas.height-65);
    canvas.setAttribute('aria-label',active.title+' 第 '+(page+1)+' 页图文版，可切换到文字版阅读');
    canvas.setAttribute('role','img');
    canvas.onclick=()=>canvas.classList.toggle('zoom');
    body.append(canvas);
  }
  function display(n){
    page=Math.max(0,Math.min(n,active.pages.length-1));
    $('page-num').value=String(page);
    $('page-back').disabled=!page;
    $('page-next').disabled=page===active.pages.length-1;
    $('as-text').setAttribute('aria-pressed',String(!illustrated));
    $('as-page').setAttribute('aria-pressed',String(illustrated));
    body.replaceChildren();
    body.classList.toggle('visual',illustrated);
    const lines=active.pages[page];
    if(illustrated)drawPage(lines);
    else for(const [i,line] of lines.entries()){
      const match=line.match(/^(.*)　·　第 (\d+) 页$/);
      const tag=match?'button':(!page&&active.pages.length===1&&i===2)||/^[一二三四五六七八九十]+、/.test(line)?'h3':'p';
      const el=document.createElement(tag);el.textContent=line;
      if(match)el.onclick=()=>display(Number(match[2])-1);
      if(active.pages.length===1&&(i<3||i>=lines.length-2))el.className=i<3?'center':'signed';
      body.append(el);
    }
    body.scrollTop=body.scrollLeft=0;
  }
  function show(doc){
    active=doc;illustrated=false;
    $('notice-type').textContent=doc.category+'　/　'+doc.date;
    $('notice-title').textContent=doc.title;
    $('page-num').replaceChildren(...doc.pages.map((_,i)=>new Option((i+1)+' / '+doc.pages.length,i)));
    display(0);reader.showModal();
  }
  $('page-num').onchange=e=>display(Number(e.target.value));
  $('page-back').onclick=()=>display(page-1);
  $('page-next').onclick=()=>display(page+1);
  $('as-page').onclick=()=>{illustrated=true;display(page);};
  $('as-text').onclick=()=>{illustrated=false;display(page);};
  reader.addEventListener('keydown',e=>{
    if(e.target.tagName==='SELECT')return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();display(page+(e.key==='ArrowLeft'?-1:1));}
  });
  if($('bulletins'))for(const doc of notices){
    const btn=document.createElement('button');btn.className='notice-row';
    btn.innerHTML='<span>'+doc.category+'</span><strong>'+doc.title+'</strong><time>'+doc.date+'</time>'+icon('right');
    btn.onclick=()=>show(doc);$('bulletins').append(btn);
  }
  if($('read-history'))$('read-history').onclick=()=>show(notices.find(n=>n.id==='chronicle'));
})();
