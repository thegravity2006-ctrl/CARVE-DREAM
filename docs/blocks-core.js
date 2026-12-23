const COLS = 10;
const ROWS = 20;

// 七种标准方块形状
const SHAPES = [
    // I
    [[1, 1, 1, 1]],
    // O
    [[1, 1],
     [1, 1]],
    // T
    [[0, 1, 0],
     [1, 1, 1]],
    // S
    [[0, 1, 1],
     [1, 1, 0]],
    // Z
    [[1, 1, 0],
     [0, 1, 1]],
    // J
    [[1, 0, 0],
     [1, 1, 1]],
    // L
    [[0, 0, 1],
     [1, 1, 1]]
];

const COLORS = ['#24d7ed','#ffe456','#cb88ff','#6ceb90','#ff6177','#6095ff','#ff994e'];

class Tetris {
  constructor(random=Math.random){
    this.random=random;
    this.state='ready';
    this.initBoard();
    this.score=this.lines=0;
    this.level=1;
  }
  initBoard() {
      this.board = [];
      for (let r = 0; r < ROWS; r++) {
          this.board.push(new Array(COLS).fill(0));
      }
  }

  // 生成随机方块
  getRandomPiece() {
      const index = Math.floor(this.random() * SHAPES.length);
      return {
          shape: SHAPES[index].map(row => [...row]),
          color: COLORS[index],
          x: Math.floor((COLS - SHAPES[index][0].length) / 2),
          y: 0
      };
  }

  // 碰撞检测
  isValidMove(piece, board = this.board) {
      const shape = piece.shape;
      for (let r = 0; r < shape.length; r++) {
          for (let c = 0; c < shape[r].length; c++) {
              if (shape[r][c]) {
                  const newX = piece.x + c;
                  const newY = piece.y + r;
                  if (newX < 0 || newX >= COLS || newY >= ROWS || newY < 0) {
                      return false;
                  }
                  if (board[newY][newX] !== 0) {
                      return false;
                  }
              }
          }
      }
      return true;
  }
  get speed(){return Math.max(100,800-(this.level-1)*80);}
  startGame(){
    this.initBoard();
    this.score=this.lines=0;
    this.level=1;
    this.currentPiece=this.getRandomPiece();
    this.nextPiece=this.getRandomPiece();
    this.state='running';
  }
  togglePause(){
    if(this.state==='running')this.state='paused';
    else if(this.state==='paused')this.state='running';
  }
  landing(){
    const p={...this.currentPiece};
    while(this.isValidMove({...p,y:p.y+1}))p.y++;
    return p;
  }
  lockPiece(){
    const p=this.currentPiece;
    p.shape.forEach((row,y)=>row.forEach((v,x)=>{
      if(v)this.board[p.y+y][p.x+x]=p.color;
    }));
    this.clearLines();
    this.currentPiece=this.nextPiece;
    this.nextPiece=this.getRandomPiece();
    if(!this.isValidMove(this.currentPiece))this.state='over';
  }
  clearLines(){
    const remaining=this.board.filter(row=>row.includes(0));
    const cleared=ROWS-remaining.length;
    if(!cleared)return;
    while(remaining.length<ROWS)remaining.unshift(Array(COLS).fill(0));
    this.board=remaining;
    this.score+=[0,100,300,500,800][cleared]*this.level;
    this.lines+=cleared;
    this.level=Math.floor(this.lines/10)+1;
  }
  // 旋转时依次检查当前位置、靠墙的水平修正以及贴地的上移修正。
  rotate(){
    const p=this.currentPiece;
    const shape=p.shape[0].map((_,x)=>p.shape.map(row=>row[x]).reverse());
    for(const [dx,dy] of [[0,0],[-1,0],[1,0],[-2,0],[2,0],[-3,0],[0,-1],[0,-2],[0,-3]]){
      const next={...p,shape,x:p.x+dx,y:p.y+dy};
      if(this.isValidMove(next)){this.currentPiece=next;return;}
    }
  }
  move(action){
    if(this.state!=='running')return;
    if(action==='rotate')return this.rotate();
    if(action==='slam'){
      this.currentPiece=this.landing();
      return this.lockPiece();
    }
    const delta={left:-1,right:1,down:0}[action];
    if(delta===undefined)return;
    const p=this.currentPiece;
    const next={...p,x:p.x+delta,y:p.y+(action==='down'?1:0)};
    if(this.isValidMove(next))this.currentPiece=next;
    else if(action==='down')this.lockPiece();
  }
}
if(typeof module!=='undefined')module.exports={Tetris,SHAPES,COLS,ROWS};
