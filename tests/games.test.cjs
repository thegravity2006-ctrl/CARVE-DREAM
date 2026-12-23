const test=require('node:test');
const assert=require('node:assert/strict');
const {Minefield,difficulties}=require('../docs/mines-core');
const {Tetris,SHAPES}=require('../docs/blocks-core');

for(const [level,setup] of Object.entries(difficulties)){
  test('扫雷 '+level+'：首击、计数及胜利条件',()=>{
    for(const start of [0,Math.floor(setup.rows/2)*setup.cols+3,setup.rows*setup.cols-1]){
      const g=new Minefield(level);
      g.reveal(start);
      assert.equal(g.board[start],0);
      assert.equal(g.board.filter(x=>x===-1).length,setup.mines);
      assert.ok(g.neighbors[start].every(i=>g.board[i]!==-1));
      g.board.forEach((v,i)=>{
        if(v!==-1)assert.equal(v,g.neighbors[i].filter(j=>g.board[j]===-1).length);
      });
      g.board.forEach((v,i)=>{if(v>=0&&!g.revealed[i])g.reveal(i);});
      assert.equal(g.state,'won');
      assert.equal(g.flags,g.mines);
      assert.equal(g.left,0);
    }
  });
}
test('标记、取消和触雷后锁定',()=>{
  const g=new Minefield();
  g.mark(1);g.reveal(1);
  assert.equal(g.state,'ready');
  g.mark(1);g.reveal(1);
  g.reveal(g.board.indexOf(-1));
  assert.equal(g.state,'lost');
  assert.deepEqual(g.mark(0),[]);
});
test('方块：直落、暂停、重开、旋转',()=>{
  const g=new Tetris(()=>0);
  g.startGame();
  g.togglePause();
  g.move('slam');
  assert.equal(g.board.flat().filter(Boolean).length,0);
  g.togglePause();g.move('rotate');
  assert.equal(g.currentPiece.shape.length,4);
  for(let i=0;i<12;i++)g.move('left');
  assert.equal(g.currentPiece.x,0);
  g.move('slam');
  assert.equal(g.board.flat().filter(Boolean).length,4);
  g.startGame();
  assert.equal(g.board.flat().filter(Boolean).length,0);
  for(let i=0;i<24;i++)g.move('slam');
  assert.equal(g.state,'over');
  g.startGame();
  assert.equal(g.state,'running');
});
test('四行同时消除及升级',()=>{
  const g=new Tetris(()=>0);
  g.startGame();g.lines=6;
  for(const row of g.board.slice(-4))row.fill(1);
  g.clearLines();
  assert.deepEqual([g.score,g.lines,g.level,g.speed],[800,10,2,720]);
  assert.equal(g.board.length,20);
  assert.equal(SHAPES.length,7);
});
