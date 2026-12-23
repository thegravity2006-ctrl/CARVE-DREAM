'use strict';
(()=>{
  const events=[
    ['破块对阵','场地对抗','击碎对手脚下的方块，留意自己的退路。场地越来越小，能留在场上的人越来越少。','M3 4h8v8H3ZM14 4h7v7h-7ZM3 15h7v6H3Zm11 0 6-2 2 6-6 2Z'],
    ['PVP','玩家对战','一边判断对方的攻击距离，一边寻找出手的时机。近身交锋和远程压制都考验走位。','m4 3 4 1 12 13-3 3L4 7Zm10 17 6-6M20 3l-4 1-4 5m-3 3-5 5 3 3 5-5M4 14l6 6'],
    ['PVE','协作挑战','面对一波波怪物，分配好前排、远程和补给任务。队伍要互相掩护，才能走得更远。','M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6Zm0 5v10M7 12h10'],
    ['跑酷','技巧竞速','沿着悬空平台连续起跳，控制每次落脚的位置。起跳早半步，就可能错过下一个方块。','M2 20h6v-5h6V9h7V4M3 11l6-6m-5 0h5v5'],
    ['冰船滑行','冰道竞速','把船开上冰道，在进弯前调整船头，借助惯性滑出弯心，沿直道加速。','M2 11h20l-4 6H6Zm5-1 6-7m2 7 5-6M2 21q3-3 6 0 3-3 6 0 3-3 7 0']
  ];
  for(const [i,[name,kind,description,path]] of events.entries()){
    const link=document.createElement('a');link.href='#event-'+i;
    link.innerHTML='<small>0'+(i+1)+'</small><strong>'+name+'</strong><span>'+kind+'</span><span>待公布</span>'+icon('right');
    $('schedule-list').append(link);
    const card=document.createElement('article');card.id='event-'+i;
    card.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+path+'"/></svg><h3>'+name+'</h3><p>'+description+'</p>';
    $('disciplines').append(card);
  }
  const select=$('rank-edition');
  function ranks(){
    const edition=select.value;
    if(edition==='3'){
      $('result').innerHTML='<h3>第三届 · 拾光杯系列赛事</h3><table><caption>拾光汽车拉力赛</caption><thead><tr><th>名次</th><th>选手</th><th>成绩</th></tr></thead><tbody>'+
        ['Meng_Xia','htz_han','HongSha__'].map((name,i)=>'<tr><td><b>0'+(i+1)+'</b></td><td>'+name+'</td><td>'+['冠军','亚军','季军'][i]+'</td></tr>').join('')+
        '</tbody></table><p class="intro">名次据拉力赛颁奖合影整理，其他项目成绩待补充。</p>';
    }else{
      $('result').textContent=({1:'第一届 · 躲猫猫大赛的名次待补充。',2:'第二届 · 新春贺岁杯系列赛事的名次待补充。',4:'第四届服运会尚未开赛，暂无比赛排名。'})[edition];
    }
  }
  select.onchange=ranks;ranks();
  for(const btn of document.querySelectorAll('[data-edition]'))btn.onclick=()=>{
    select.value=btn.dataset.edition;ranks();location.hash='rankings';$('rankings').scrollIntoView();select.focus({preventScroll:true});
  };
})();
