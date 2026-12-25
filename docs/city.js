'use strict';

const scenes = [
  { id:'cbd', name:'中央商务区', text:'三座玻璃高楼矗立在林荫道和草坪之间，幕墙映出云层，金色的阳光正落在塔楼一侧。' },
  { id:'sunset', name:'滨河落日', text:'灯带沿着河岸一盏盏亮起，路边的彩色方块和晚霞一起倒映在水中。' },
  { id:'aurora', name:'极光之夜', text:'夜幕下的商务区，路灯勾勒出街道，绿色极光从球形地标背后掠过。' },
  { id:'gate', name:'城市之门', text:'抬头能看到横跨街道的字母标志。沿着门楼下的主干道望去，两旁的高楼与路灯一直排到视线尽头。' },
  { id:'canal', name:'水岸街景', text:'站在河道中央，白色窗格和深色石墙在两边相对。微风把它们的倒影切成了细碎的色块。' },
  { id:'galaxy', name:'蓝色星群', text:'换到水面附近的视角，一颗蓝色球体被散开的方块包围。深蓝、青色和紫色由疏到密，拼成一整片星云。' },
  { id:'hall', name:'城市中央公园', text:'绿瓦层层向上收拢，朱红的门柱正对石阶。从正面看，建筑左右的树冠刚好衬出屋顶的轮廓。' },
  { id:'venue', name:'萤州市政务中心', text:'红色外墙前立着两件巨大的工具雕塑，楼梯两侧的灯带把街道和入口连了起来。' },
  { id:'letters', name:'城市灯牌', text:'在山坡下回望，浅蓝色的 YINGZHOU CITY 字样沿着山脊伸展开来。' },
  { id:'tower', name:'星夜高塔', text:'沿着街口向上看，金色灯带顺着高塔的棱角一直伸入夜空。' },
  { id:'windows', name:'万家灯火', text:'白色方格错落相接，窗内的暖光把一间间屋子勾勒出来。' },
  { id:'cdr', name:'暮色中的 CDR', text:'夕阳透过玻璃幕墙，照亮了红、黄、蓝三色方块拼成的 CDR 字样。' },
  { id:'photo-1', name:'极光与花树', text:'树冠里藏着一片暖光。' },
  { id:'photo-4', name:'天水之间', text:'日光在地平线与倒影相遇。' },
  { id:'photo-6', name:'夜樱廊桥', text:'一座亮着灯的桥，从花树间穿过。' },
  { id:'photo-2', name:'落日余晖', text:'夕阳把树冠染成了金色。' },
  { id:'photo-5', name:'灯下花径', text:'沿着花丛中的小灯走向石阶。' },
  { id:'photo-3', name:'仰望花海', text:'站在开花的树下，看云从枝头掠过。' }
];

scenes.push(
  {id:'rally',name:'拾光汽车拉力赛',text:'冲过终点之后，三位选手站上了灯笼下的领奖台。'},
  {id:'awards',name:'摄影大赛',text:'这一次，镜头转向了平时记录风景的玩家。'},
  {id:'seek',name:'躲猫猫',text:'不用再躲了。大家在长街的红毯上集合，拍下这张颁奖合影。'}
);

const conferenceScenes = [
  {id:'conference-01', name:'春樱与车流', text:'一辆蓝色巴士驶过会议中心。沿街的樱花开在白色飘带下，入口就在树影之间。'},
  {id:'conference-02', name:'盛夏全景', text:'从街角望去，深色玻璃幕墙外，两道白色飘带交错起伏，末端在广场上围成圆环。'},
  {id:'conference-03', name:'迎宾大厅', text:'地面的深色方格勾出一条中轴线。沿着这条线向前，越过两侧的绿植，远处就能看见一轮金色的太阳。'},
  {id:'conference-04', name:'一层会场侧景', text:'从会场一侧望向舞台，红毯把座席分成几片。两侧的楼座在灯光下延伸到台前。'},
  {id:'conference-05', name:'一层会场中轴', text:'红毯从座席中央铺到舞台前。抬头是层层相叠的环形灯，前方是青绿山峦与一轮金日。'},
  {id:'conference-06', name:'二层日光', text:'阳光斜穿过二层的高窗，在浅色地面上投下长影。木色长桌旁，一排排青蓝色方凳格外醒目。'},
  {id:'conference-07', name:'仰望玻璃穹顶', text:'仰头看，深蓝色的格架将玻璃穹顶分成一格格天窗。几条明亮的灯带从会场两侧向上延伸。'},
  {id:'conference-08', name:'穹顶鸟瞰', text:'从上方俯瞰，玻璃穹顶的椭圆轮廓清晰可见。层层白色屋面环抱着中央的蓝色网格。'},
  {id:'conference-09', name:'秋日暮色', text:'橙红的树冠围住广场。夕阳照在屋檐两端，玻璃穹顶从低垂的中段露出来。'},
  {id:'conference-10', name:'冬夜灯火', text:'入夜后，暖白色灯带沿屋檐亮起。两道圆环一左一右，框住了通往正门的广场。'}
];

// 区域、首页和规划分别引用稳定的图片编号，新增图片不会改变其他板块的顺序。
const cityCatalog = (() => {
  const photos = scenes.filter(scene => scene.id.startsWith('photo-'));
  const awards = scenes.filter(scene => ['rally','awards','seek'].includes(scene.id));
  const byId = new Map([...scenes, ...conferenceScenes].map(scene => [scene.id, scene]));
  const select = ids => ids.map(id => byId.get(id));
  const albums = [
    {slug:'business', name:'中央商务区', cover:'cbd',
      items:select(['cbd','sunset','aurora','gate','canal','tower','windows'])},
    {slug:'civic', name:'萤州市政务中心', cover:'venue',
      items:select(['venue','galaxy','cdr','letters'])},
    {slug:'conference', name:'萤州国际会议中心', cover:'conference-02', items:conferenceScenes},
    {slug:'park', name:'城市中央公园', cover:'hall', items:select(['hall'])}
  ];
  const all = albums.flatMap(album => album.items);
  const area = new Map(albums.flatMap(album => album.items.map(item => [item.id,album.name])));
  const covers = select(['conference-10','cbd','aurora','conference-02','sunset']);
  const planning = select(['gate','canal','galaxy','hall','venue','letters','tower','windows','cdr']);
  function appearance(item) {
    if (photos.includes(item)) return {style:'', credit:'摄影比赛作品'};
    if (awards.includes(item)) return {style:'festival-light', credit:'乌托邦服运会 · 2024.10.05'};
    const label = area.get(item.id);
    if (conferenceScenes.includes(item)) return {style:'',credit:label+' · 精选渲染图'};
    if (planning.includes(item)) return {style:'graded '+item.id, credit:label+' · 网页光影渲染'};
    return {style:'',credit:label+' · 游戏截图 · AI 渲染'};
  }
  return {byId, albums, all, covers, planning, photos, awards, appearance};
})();

function initCity() {
  const {byId, albums, all, covers, planning, photos, awards, appearance} = cityCatalog;
  const url = item => 'assets/'+item.id+'.jpg';
  const hero = document.querySelector('.hero');
  const dialog = $('lightbox');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pad = n => String(n).padStart(2,'0');
  const cycle = (index, length) => ((index % length) + length) % length;
  let current = 0, opened = 0, timer, heroVisible = !!hero;
  let playing = !reduced.matches, cycling = !reduced.matches, sequence = [];

  function autoButton(button, active, label) {
    if (!button) return;
    button.innerHTML = icon(active ? 'pause' : 'play');
    button.title = (active ? '暂停' : '播放')+label;
    button.setAttribute('aria-label',button.title);
  }
  function schedule() {
    clearTimeout(timer);
    autoButton($('auto-hero'),playing,'轮播');
    autoButton($('auto-gallery'),cycling,'图集');
    if (document.hidden) return;
    if (dialog?.open) {
      if (cycling && sequence.length > 1) timer = setTimeout(() => openScene(opened+1),5200);
    } else if (heroVisible && playing) timer = setTimeout(() => selectCover(current+1),6500);
  }
  const slides = hero ? covers.map((item, i) => {
    const img = i ? new Image() : $('sky');
    if (i) {
      img.className = 'city-pic';
      img.fetchPriority = 'low';
      img.decoding = 'async';
      img.src = url(item);
      $('sky').after(img);
    }
    img.alt = item.name;
    img.dataset.scene = item.id;
    const thumb = document.createElement('button');
    thumb.setAttribute('aria-label','切换至'+item.name);
    thumb.title = item.name;
    thumb.innerHTML = '<img src="'+url(item)+'" alt="">';
    thumb.onclick = () => selectCover(i);
    $('views').append(thumb);
    return img;
  }) : [];
  function selectCover(i) {
    current = cycle(i,covers.length);
    slides.forEach((img,j) => {
      img.classList.toggle('visible',j === current);
      img.setAttribute('aria-hidden',String(j !== current));
      $('views').children[j].setAttribute('aria-pressed',String(j === current));
    });
    const item = covers[current];
    $('where').textContent = (conferenceScenes.includes(item) ? '萤州国际会议中心 · ' : '')+item.name;
    $('slide-no').textContent = pad(current+1)+' / '+pad(covers.length);
    schedule();
  }
  if (hero) {
    $('auto-hero').onclick = () => {playing = !playing; schedule();};
    selectCover(0);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(([entry]) => {heroVisible = entry.isIntersecting; schedule();}).observe(hero);
    }
  }

  function openScene(index) {
    if (!dialog || !sequence.length) return;
    opened = cycle(index,sequence.length);
    const item = sequence[opened];
    const {style,credit} = appearance(item);
    $('large').src = url(item);
    $('large').alt = item.name;
    $('large').className = style;
    $('scene-name').textContent = item.name;
    $('story').textContent = item.text;
    $('credit').textContent = (opened+1)+' / '+sequence.length+' · '+credit;
    $('prev').parentElement.hidden = sequence.length === 1;
    if (!dialog.open) dialog.showModal();
    schedule();
  }
  if (dialog) {
    wireDialog(dialog);
    $('auto-gallery').onclick = () => {cycling = !cycling; schedule();};
    $('next').onclick = () => openScene(opened+1);
    $('prev').onclick = () => openScene(opened-1);
    dialog.addEventListener('close',schedule);
  }
  function makeCard(item, album) {
    const card = document.createElement(album ? 'a' : 'button');
    card.className = album ? 'place area-card' : 'place';
    const image = new Image();
    image.alt = '';
    image.loading = 'lazy';
    image.decoding = 'async';
    image.className = appearance(item).style;
    image.src = url(item);
    const label = document.createElement('span');
    const title = document.createElement('b');
    title.textContent = album ? album.name : item.name;
    label.append(title);
    if (album) {
      card.href = '#'+album.slug;
      const count = document.createElement('small');
      count.textContent = album.items.length+' 张';
      label.append(count);
      label.insertAdjacentHTML('beforeend',icon('outward'));
    } else {
      card.setAttribute('aria-haspopup','dialog');
      card.onclick = () => openScene(sequence.indexOf(item));
    }
    card.append(image,label);
    return card;
  }

  if ($('gallery-page')) {
    const places = $('places');
    const heading = $('gallery-title');
    const play = $('gallery');
    function showAlbum(event) {
      const [slug, imageId] = location.hash.slice(1).split('/');
      const album = albums.find(a => a.slug === slug);
      if (dialog.open) dialog.close();
      sequence = album ? album.items : all;
      heading.textContent = album ? album.name : '城市图集';
      document.title = (album ? album.name+' · ' : '')+'城市图集 · 萤州市 Yingzhou City&琢光绮梦 Carve Dream';
      $('gallery-home').hidden = !album;
      $('gallery-tag').hidden = !!album;
      $('gallery-count').textContent = (album ? '' : albums.length+' 个区域 · ')+sequence.length+' 张';
      $('gallery-play-label').textContent = album ? '播放本区' : '播放图集';
      play.hidden = sequence.length < 2;
      places.classList.toggle('areas',!album);
      places.classList.toggle('single',sequence.length === 1);
      places.replaceChildren(...(album
        ? sequence.map(item => makeCard(item))
        : albums.map(a => makeCard(byId.get(a.cover),a))));
      if (event) {
        heading.focus({preventScroll:true});
        window.scrollTo({top:0,behavior:'instant'});
      }
      const imageIndex = sequence.findIndex(item => item.id === imageId);
      if (album && imageIndex >= 0) {
        history.replaceState(null,'','#'+album.slug);
        cycling = false;
        openScene(imageIndex);
      }
    }
    play.onclick = () => {cycling = true; openScene(0);};
    window.addEventListener('hashchange',showAlbum);
    showAlbum();
  }

  if ($('podium')) {
    sequence = [...photos,...awards];
    $('entries').append(...photos.map(item => makeCard(item)));
    $('podium').append(...awards.map(item => makeCard(item)));
  }
  if ($('routes')) {
    const plans = [
      ['城市中轴','从城市之门到中央商务区','规划构想是沿主干道串联门楼、塔楼与广场，给第一次来萤州的玩家一条清晰的步行路线。',['gate','tower','cdr']],
      ['滨水空间','沿河走到星群下','规划构想是在河岸补齐步道，沿途设置面向水景和蓝色星群的观景点。',['canal','galaxy','windows']],
      ['文化街区','从城市中央公园到萤州市政务中心','规划构想是把城市中央公园、萤州市政务中心和山坡上的城市灯牌串成一条夜游路线。',['hall','venue','letters']]
    ];
    const cards = new Map(planning.map(item => [item.id, makeCard(item)]));
    function choosePlan(index) {
      const [,name,description,ids] = plans[index];
      $('plan-name').textContent = name;
      $('plan-text').textContent = description;
      [...$('routes').children].forEach((el,i) => el.setAttribute('aria-pressed',String(index===i)));
      sequence = [...planning.filter(item => ids.includes(item.id)), ...planning.filter(item => !ids.includes(item.id))];
      $('places').replaceChildren(...sequence.map(item => cards.get(item.id)));
    }
    plans.forEach(([label], i) => {
      const button = document.createElement('button');
      button.textContent = label;
      button.onclick = () => choosePlan(i);
      $('routes').append(button);
    });
    choosePlan(0);
  }
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',() => {playing = cycling = !reduced.matches; schedule();});
  function stepBy(step) {
    if (dialog?.open) {
      if (sequence.length > 1) openScene(opened+step);
    } else if (hero) selectCover(current+step);
  }
  document.addEventListener('keydown',event => {
    if (event.altKey || event.metaKey || event.ctrlKey || event.defaultPrevented || !$('chapters').hidden) return;
    const step = {ArrowRight:1,ArrowLeft:-1}[event.key];
    if (step && (dialog?.open || (heroVisible && (hero.contains(event.target) || event.target === document.body)))) {
      event.preventDefault();
      stepBy(step);
    }
  });
  for (const el of [hero,$('large')].filter(Boolean)) {
    let start;
    el.addEventListener('touchstart',event => {
      start = event.touches.length === 1 ? event.touches[0] : null;
    },{passive:true});
    el.addEventListener('touchend',event => {
      if (!start) return;
      const dx = event.changedTouches[0].clientX - start.clientX;
      const dy = event.changedTouches[0].clientY - start.clientY;
      start = null;
      if (Math.abs(dx) > Math.max(55,Math.abs(dy)*1.5)) stepBy(dx>0 ? -1 : 1);
    },{passive:true});
  }
}

if (typeof document !== 'undefined') initCity();
