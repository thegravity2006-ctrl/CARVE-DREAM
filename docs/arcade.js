function drawIconGrid(id, rows, colors) {
  const art = $(id);
  for(const code of rows.join('')){
    const tile=document.createElement('span');
    if(code!=='.'){
      tile.style.setProperty('--tile',colors[code]);
      if(code==='M'||code==='F') tile.innerHTML=icon(code==='M'?'mine':'flag');
      if(Number(code)) tile.textContent=code;
    } else tile.className='gap';
    art.append(tile);
  }
}
drawIconGrid('mine-art', ['.GGGFGG.','GG12GGGG','G2101M2G','GF10111G','GG211GGG','.GGGFGG.'],
  {G:'#38c7b1',F:'#ffa848',M:'#fd6b7a',0:'#c8eee8',1:'#c8eee8',2:'#c8eee8'});
drawIconGrid('block-art',['....P...','...PPP..','CC....YY','CC..B.YY','ROOOBBGG','RRO.BGG.'],
  {C:'#25d5e9',R:'#fb6586',O:'#ff8e44',Y:'#ffdb54',B:'#548fff',G:'#50df9d',P:'#ce80ff'});
window.addEventListener('pageshow',()=>{
  const easy=localRead('mines.easy',null);
  const blocks=localRead('blocks',null);
  if(easy!==null) $('mine-record').textContent='初级最佳 '+easy+' 秒';
  if(blocks!==null) $('block-record').textContent='最高 '+blocks+' 分';
});
