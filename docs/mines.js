const grid=$('game-board'), difficulty=$('difficulty'), mode=$('mark');
let field, start, tick, cursor, cellWidth;
const pad=n=>String(n).padStart(2,'0');
const clock=seconds=>pad(Math.floor(seconds/60))+':'+pad(seconds%60);
const recordKey=()=>'mines.'+difficulty.value;
function updateBest(){
  const best=localRead(recordKey(),null);
  $('best').textContent=best===null?'—':clock(best);
}
function flagMode(value){
  mode.setAttribute('aria-pressed',String(value));
  grid.classList.toggle('marking',value);
}
function time(){
  const elapsed=start===null?0:Math.floor((performance.now()-start)/1000);
  $('timer').textContent=clock(elapsed);
  return elapsed;
}
function fit(){
  const size=Math.floor(($('scrollboard').clientWidth+2)/field.cols)-2;
  cellWidth=Math.max(24,Math.min(40,size));
  grid.style.setProperty('--cell',cellWidth+'px');
  if(!field.over)$('message').textContent=grid.scrollWidth>$('scrollboard').clientWidth?'左右滑动查看完整棋盘。':field.state==='ready'?'任选一格开始，首击安全。':'';
}
function initGame(){
  clearInterval(tick);
  start=null;
  field=new Minefield(difficulty.value);
  time(); updateBest(); flagMode(false);
  cursor=0;
  $('mine-count').textContent=field.mines;
  $('message').className='';
  grid.style.setProperty('--cols',field.cols);
  const nodes=document.createDocumentFragment();
  for(let i=0;i<field.size;i++){
    const cell=document.createElement('button');
    cell.className='cell';
    cell.dataset.i=i;
    cell.tabIndex=i===0?0:-1;
    cell.setAttribute('aria-label',position(i)+'未翻开');
    nodes.append(cell);
  }
  grid.replaceChildren(nodes);
  $('scrollboard').scrollLeft=0;
  fit();
}
function position(id){
  return '第'+(Math.floor(id/field.cols)+1)+'行第'+(id%field.cols+1)+'列，';
}
function paint(i){
  const cell=grid.children[i], value=field.board[i], flag=field.flagged[i];
  let label='未翻开',content='',cls='';
  if(field.over&&flag&&value!==-1){label='错误标记';content='×';cls='wrong';}
  else if(flag){label='已插旗';content=icon('flag');cls='flag';}
  else if(field.over&&value===-1){label='地雷';content=icon('mine');cls=i===field.blast?'blast':'mine';}
  else if(field.revealed[i]){label=value?'周围有'+value+'个雷':'空白';content=value||'';cls='open n'+value;}
  cell.className='cell '+cls;
  cell.innerHTML=content;
  cell.setAttribute('aria-label',position(i)+label);
}
function act(id,mark){
  if(field.over)return;
  const ready=field.state==='ready';
  const changed=mark?field.mark(id):field.reveal(id);
  if(ready&&field.state!=='ready'){
    start=performance.now();
    tick=setInterval(time,250);
    fit();
  }
  changed.forEach(paint);
  $('mine-count').textContent=field.mines-field.flags;
  if(mark&&!changed.length&&!field.revealed[id]) $('message').textContent='旗帜已用完，请先取消一处标记。';
  else if(changed.length&&mark)fit();
  if(!field.over)return;
  clearInterval(tick);
  const seconds=time();
  if(field.state==='won'){
    const record=localRead(recordKey(),null);
    if(record===null||seconds<record)localSave(recordKey(),seconds);
    updateBest();
    $('message').textContent='排雷成功！用时 '+clock(seconds)+'。';
  }else $('message').textContent='踩到地雷了。红色格子是触雷位置，点新游戏再试一次。';
  $('message').className=field.state;
}
function focusCell(id){
  grid.children[cursor].tabIndex=-1;
  cursor=id;
  grid.children[id].tabIndex=0;
}
for(const event of ['click','contextmenu']){
  grid.addEventListener(event,e=>{
    const cell=e.target.closest('.cell');
    if(!cell)return;
    e.preventDefault();
    const id=Number(cell.dataset.i);
    focusCell(id);
    act(id,event==='contextmenu'||mode.getAttribute('aria-pressed')==='true');
  });
}
grid.addEventListener('keydown',e=>{
  if(e.key.toLowerCase()==='f'){e.preventDefault();if(!e.repeat)act(cursor,true);return;}
  const delta={ArrowLeft:-1,ArrowRight:1,ArrowUp:-field.cols,ArrowDown:field.cols}[e.key];
  if(!delta)return;
  e.preventDefault();
  if(delta===1&&cursor%field.cols===field.cols-1||delta===-1&&cursor%field.cols===0)return;
  const id=cursor+delta;
  if(id>=0&&id<field.size){focusCell(id);grid.children[id].focus();}
});
mode.onclick=()=>flagMode(mode.getAttribute('aria-pressed')!=='true');
$('new-game').onclick=difficulty.onchange=initGame;
window.addEventListener('resize',fit);
window.addEventListener('pageshow',updateBest);
initGame();
