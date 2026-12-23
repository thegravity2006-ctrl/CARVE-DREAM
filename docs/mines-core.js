const difficulties = {
    easy: { rows: 9, cols: 9, mines: 10 },
    medium: { rows: 16, cols: 16, mines: 40 },
    hard: { rows: 16, cols: 30, mines: 99 }
};

// 棋盘规则与页面分离，沿用原版三档布局和首击周围一圈安全的设定。
class Minefield {
  constructor(level='easy', random=Math.random) {
    const {rows,cols,mines}=difficulties[level];
    Object.assign(this,{rows,cols,mines,random});
    this.size=rows*cols;
    this.board=new Int8Array(this.size);
    this.revealed=new Uint8Array(this.size);
    this.flagged=new Uint8Array(this.size);
    this.left=this.size-mines;
    this.flags=0;
    this.state='ready';
    this.blast=-1;
    this.neighbors=Array.from({length:this.size},(_,i)=>{
      const r=Math.floor(i/cols), c=i%cols, ids=[];
      for(let y=Math.max(0,r-1);y<=Math.min(rows-1,r+1);y++){
        for(let x=Math.max(0,c-1);x<=Math.min(cols-1,c+1);x++){
          const id=y*cols+x;
          if(id!==i) ids.push(id);
        }
      }
      return ids;
    });
  }
  get over(){return this.state==='won'||this.state==='lost';}
  placeMines(id) {
    const safe=new Set([id,...this.neighbors[id]]);
    const pool=this.neighbors.map((_,i)=>i).filter(i=>!safe.has(i));
    // 部分洗牌，固定抽取次数，避免重复随机抽取。
    for(let i=0;i<this.mines;i++){
      const j=i+Math.floor(this.random()*(pool.length-i));
      [pool[i],pool[j]]=[pool[j],pool[i]];
      const mine=pool[i];
      this.board[mine]=-1;
      for(const n of this.neighbors[mine]) if(this.board[n]!==-1)this.board[n]++;
    }
    this.state='running';
  }
  mark(id) {
    if(this.over||this.revealed[id]||(!this.flagged[id]&&this.flags>=this.mines)) return [];
    this.flagged[id]^=1;
    this.flags+=this.flagged[id]?1:-1;
    return [id];
  }
  reveal(id) {
    if(this.over||this.flagged[id])return [];
    if(this.state==='ready')this.placeMines(id);
    let stack=[id];
    if(this.revealed[id]){
      const around=this.neighbors[id];
      if(!this.board[id]||around.filter(n=>this.flagged[n]).length!==this.board[id])return [];
      stack=around.slice();
    }
    // 迭代展开，返回变化的格子，界面只更新需要重绘的部分。
    const changed=[];
    while(stack.length){
      const i=stack.pop();
      if(this.revealed[i]||this.flagged[i])continue;
      if(this.board[i]===-1){
        this.state='lost';
        this.blast=i;
        break;
      }
      this.revealed[i]=1;
      changed.push(i);
      this.left--;
      if(this.board[i]===0)stack.push(...this.neighbors[i]);
    }
    if(!this.left&&this.state!=='lost'){
      this.state='won';
      this.flags=this.mines;
      this.board.forEach((value,i)=>{if(value===-1)this.flagged[i]=1;});
    }
    if(this.over)this.board.forEach((value,i)=>{if(value===-1||this.flagged[i])changed.push(i);});
    return changed;
  }
}
if(typeof module!=='undefined')module.exports={Minefield,difficulties};
