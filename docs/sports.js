'use strict';

const sportsModel = (() => {
  const events = [
    ['spleef','破块对阵','场地对抗','击碎对手脚下的方块，留意自己的退路。场地越来越小，能留在场上的人越来越少。','M3 4h8v8H3ZM14 4h7v7h-7ZM3 15h7v6H3Zm11 0 6-2 2 6-6 2Z'],
    ['pvp','PVP','玩家对战','一边判断对方的攻击距离，一边寻找出手的时机。近身交锋和远程压制都考验走位。','m4 3 4 1 12 13-3 3L4 7Zm10 17 6-6M20 3l-4 1-4 5m-3 3-5 5 3 3 5-5M4 14l6 6'],
    ['pve','PVE','协作挑战','面对一波波怪物，分配好前排、远程和补给任务。队伍要互相掩护，才能走得更远。','M12 2 3 6v6c0 5 5 8 9 10 4-2 9-5 9-10V6Zm0 5v10M7 12h10'],
    ['parkour','跑酷','技巧竞速','沿着悬空平台连续起跳，控制每次落脚的位置。起跳早半步，就可能错过下一个方块。','M2 20h6v-5h6V9h7V4M3 11l6-6m-5 0h5v5'],
    ['iceboat','冰船滑行','冰道竞速','把船开上冰道，在进弯前调整船头，借助惯性滑出弯心，沿直道加速。','M2 11h20l-4 6H6Zm5-1 6-7m2 7 5-6M2 21q3-3 6 0 3-3 6 0 3-3 7 0']
  ].map(([id, name, kind, description, path]) => ({id, name, kind, description, path}));

  const projects = [
    ...events,
    {id:'rally', name:'汽车拉力赛'},
    {id:'photo', name:'摄影大赛'},
    {id:'seek', name:'躲猫猫大赛'}
  ];
  const schedule = [
    {name:'开幕式', kind:'典礼'},
    ...events,
    {name:'闭幕式', kind:'典礼'}
  ];
  // 每个项目依次记录冠军、亚军、季军。缺少成绩时不推测名次。
  const podiums = {
    1: {},
    2: {rally:['Meng_Xia','htz_han','HongSha__']},
    3: {}
  };

  function rankings(edition, project = 'all') {
    return projects
      .filter(item => project === 'all' || item.id === project)
      .map(({id, name}) => ({id, name, places:podiums[edition]?.[id] || []}))
      .sort((a, b) => b.places.length - a.places.length);
  }
  return {events, projects, schedule, rankings};
})();

function renderRankings(edition, project, title) {
  const rows = sportsModel.rankings(edition, project);
  const medals = ['冠军','亚军','季军'];
  const head = medals.map(label => '<th scope="col">'+label+'</th>').join('');
  const body = rows.map(({name, places}) => {
    const cells = places.length
      ? medals.map((medal, i) => '<td data-medal="'+medal+'">'+(places[i] || '暂无数据')+'</td>').join('')
      : '<td class="no-result" colspan="3">暂无数据</td>';
    return '<tr><th scope="row">'+name+'</th>'+cells+'</tr>';
  }).join('');
  const credit = rows.some(row => row.id === 'rally' && row.places.length)
    ? '<p class="rank-note">汽车拉力赛名次根据<a href="#memories">拾光杯颁奖合影</a>整理。</p>' : '';
  return '<table><caption>'+title+' · 比赛排名</caption><thead><tr><th scope="col">比赛项目</th>'+head+
    '</tr></thead><tbody>'+body+'</tbody></table>'+credit;
}

function initSports() {
  const {events, projects, schedule} = sportsModel;
  const edition = $('rank-edition');
  const project = $('rank-event');

  function refreshRankings() {
    $('result').innerHTML = renderRankings(edition.value, project.value, edition.selectedOptions[0].textContent);
  }
  function showRankings(number, id = 'all') {
    edition.value = number;
    project.value = id;
    refreshRankings();
    if (location.hash === '#rankings') $('rankings').scrollIntoView();
    else location.hash = 'rankings';
    edition.focus({preventScroll:true});
  }

  for (const [index, item] of schedule.entries()) {
    const row = document.createElement(item.id ? 'a' : 'div');
    if (item.id) row.href = '#event-' + events.indexOf(item);
    else row.className = 'ceremony';
    row.innerHTML = '<small>'+String(index + 1).padStart(2,'0')+'</small><strong>'+item.name+
      '</strong><span>'+item.kind+'</span><span>待公布</span>'+icon(item.id ? 'right' : 'flag');
    $('schedule-list').append(row);
  }
  for (const [index, item] of events.entries()) {
    const card = document.createElement('article');
    card.id = 'event-' + index;
    card.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+item.path+'"/></svg>'+
      '<h3>'+item.name+'</h3><p>'+item.description+'</p>';
    const button = document.createElement('button');
    button.textContent = '查看排名 ↗';
    button.setAttribute('aria-label', '查看第三届'+item.name+'排名');
    button.onclick = () => showRankings('3', item.id);
    card.append(button);
    $('disciplines').append(card);
  }
  for (const item of projects) project.append(new Option(item.name, item.id));
  for (const button of document.querySelectorAll('[data-edition]')) {
    button.onclick = () => showRankings(button.dataset.edition);
  }
  edition.onchange = project.onchange = refreshRankings;
  refreshRankings();
}

if (typeof document !== 'undefined') initSports();
