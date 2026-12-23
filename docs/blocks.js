const game=new Tetris();
const mainCtx=$('gameCanvas').getContext('2d');
const nextCtx=$('nextCanvas').getContext('2d');
const BLOCK_SIZE=30, NEXT_BLOCK_SIZE=24;
let best=localRead('blocks',0), timer=null;
function drawBlock(ctx, x, y, color) {
    const size = ctx === mainCtx ? BLOCK_SIZE : NEXT_BLOCK_SIZE;
    const padding = 1;

    ctx.fillStyle = color;
    ctx.fillRect(x * size + padding, y * size + padding, size - padding * 2, size - padding * 2);

    // 高光效果
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(x * size + padding, y * size + padding, size - padding * 2, 3);
    ctx.fillRect(x * size + padding, y * size + padding, 3, size - padding * 2);

    // 阴影效果
    ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
    ctx.fillRect(x * size + padding, (y + 1) * size - 3, size - padding * 2, 3);
    ctx.fillRect((x + 1) * size - 3, y * size + padding, 3, size - padding * 2);
}

function drawPiece(piece,ghost=false){
  const ctx=mainCtx;
  ctx.save();
  ctx.strokeStyle=piece.color;
  ctx.globalAlpha=ghost ? 0.65 : 1;
  ctx.setLineDash([4,3]);
  ctx.lineWidth=2;
  piece.shape.forEach((row,r)=>row.forEach((v,c)=>{
    if(!v)return;
    const x=piece.x+c,y=piece.y+r;
    if(ghost)ctx.strokeRect(x*BLOCK_SIZE+3,y*BLOCK_SIZE+3,BLOCK_SIZE-6,BLOCK_SIZE-6);
    else drawBlock(ctx,x,y,piece.color);
  }));
  ctx.restore();
}
function drawBoard(){
  const ctx=mainCtx;
  ctx.clearRect(0,0,300,600);
  ctx.strokeStyle='#233347';
  ctx.lineWidth=1;
  ctx.beginPath();
  for(let r=1;r<ROWS;r++){ctx.moveTo(0,r*BLOCK_SIZE+.5);ctx.lineTo(300,r*BLOCK_SIZE+.5);}
  for(let c=1;c<COLS;c++){ctx.moveTo(c*BLOCK_SIZE+.5,0);ctx.lineTo(c*BLOCK_SIZE+.5,600);}
  ctx.stroke();
  game.board.forEach((row,r)=>row.forEach((color,c)=>{if(color)drawBlock(ctx,c,r,color);}));
  if(game.state==='running'){
    drawPiece(game.landing(),true);
    drawPiece(game.currentPiece);
  }
}
function drawNext(){
  const p=game.nextPiece;
  nextCtx.clearRect(0,0,120,120);
  if(!p)return;
  const x=(5-p.shape[0].length)/2, y=(5-p.shape.length)/2;
  p.shape.forEach((row,r)=>row.forEach((v,c)=>{if(v)drawBlock(nextCtx,x+c,y+r,p.color);}));
}
function updateInfo(){
  if(game.score>best){best=game.score;localSave('blocks',best);}
  $('record').textContent=best;
  $('scoreDisplay').textContent=game.score;
  $('linesDisplay').textContent=game.lines;
  $('levelDisplay').textContent=game.level;
  $('pauseBtn').disabled=!['running','paused'].includes(game.state);
  $('pauseBtn').textContent=game.state==='paused'?'继续':'暂停';
  $('restartBtn').disabled=game.state==='ready';
  $('veil').hidden=game.state==='running';
  $('state').textContent={paused:'已暂停',ready:'准备就绪',over:'游戏结束'}[game.state]||'';
  $('result').textContent=game.state==='over'?'得分 '+game.score:'';
  $('action').textContent=game.state==='paused'?'继续游戏':game.state==='over'?'再来一局':'开始游戏';
  for(const b of document.querySelectorAll('[data-move]'))b.disabled=game.state!=='running';
  drawNext();
}
// 所有状态变化共用一个下落计时器，手动横移和旋转不重置下落时间。
function schedule(){
  clearTimeout(timer);
  if(game.state==='running')timer=setTimeout(()=>move('down',true),game.speed);
}
function move(action,automatic=false){
  if(game.state!=='running')return;
  const previousNext=game.nextPiece;
  game.move(action);
  if(previousNext!==game.nextPiece)updateInfo();
  drawBoard();
  if(automatic||previousNext!==game.nextPiece)schedule();
}
function changeState(action){
  if(action==='new')game.startGame();
  else game.togglePause();
  schedule();updateInfo();drawBoard();
}
$('action').onclick=()=>changeState(game.state==='paused'?'pause':'new');
$('restartBtn').onclick=()=>changeState('new');
$('pauseBtn').onclick=()=>changeState('pause');
document.querySelectorAll('[data-move]').forEach(button=>{
  button.onclick=()=>move(button.dataset.move);
});
const keys={ArrowLeft:'left',ArrowRight:'right',ArrowDown:'down',ArrowUp:'rotate',' ':'slam'};
document.addEventListener('keydown',e=>{
  if(e.metaKey||e.altKey||e.ctrlKey)return;
  if(e.key.toLowerCase()==='p'&&!e.repeat){changeState('pause');return;}
  if(game.state!=='running'||!Object.hasOwn(keys,e.key))return;
  e.preventDefault();
  const action=keys[e.key];
  if(e.repeat&&['slam','rotate'].includes(action))return;
  move(action);
});
document.addEventListener('visibilitychange',()=>{
  if(document.hidden&&game.state==='running')changeState('pause');
});
updateInfo();
drawBoard();
