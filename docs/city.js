const scenes = [
  { id:'cbd', name:'中央商务区', lead:'三座玻璃高楼矗立在林荫道和草坪之间，幕墙映出云层，金色的阳光正落在塔楼一侧。', text:'三座玻璃高楼矗立在林荫道和草坪之间，幕墙映出云层，金色的阳光正落在塔楼一侧。' },
  { id:'sunset', name:'滨河落日', lead:'灯带沿着河岸一盏盏亮起，路边的彩色方块和晚霞一起倒映在水中。', text:'灯带沿着河岸一盏盏亮起，路边的彩色方块和晚霞一起倒映在水中。' },
  { id:'aurora', name:'极光之夜', lead:'夜幕下的商务区，路灯勾勒出街道，绿色极光从球形地标背后掠过。', text:'夜幕下的商务区，路灯勾勒出街道，绿色极光从球形地标背后掠过。' },
  { id:'gate', name:'城市之门', lead:'穿过 CARVE DREAM 门楼。', text:'抬头能看到横跨街道的字母标志。沿着门楼下的主干道望去，两旁的高楼与路灯一直排到视线尽头。' },
  { id:'canal', name:'水岸街景', lead:'沿着水面看建筑的倒影。', text:'站在河道中央，白色窗格和深色石墙在两边相对。微风把它们的倒影切成了细碎的色块。' },
  { id:'galaxy', name:'蓝色星群', lead:'一片悬浮在水上的星云。', text:'换到水面附近的视角，一颗蓝色球体被散开的方块包围。深蓝、青色和紫色由疏到密，拼成一整片星云。' },
  { id:'hall', name:'绿瓦红墙', lead:'藏在林间的传统屋檐。', text:'绿瓦层层向上收拢，朱红的门柱正对石阶。从正面看，建筑左右的树冠刚好衬出屋顶的轮廓。' },
  { id:'venue', name:'街角展馆', lead:'入夜后，像素剑点亮了广场。', text:'红色外墙前立着两件巨大的工具雕塑，楼梯两侧的灯带把街道和入口连了起来。' },
  { id:'letters', name:'城市灯牌', lead:'从夜色中读到萤州的名字。', text:'在山坡下回望，浅蓝色的 YINGZHOU CITY 字样沿着山脊伸展开来。' },
  { id:'photo-1', name:'极光与花树', lead:'树冠里藏着一片暖光。', text:'树冠里藏着一片暖光。' },
  { id:'photo-4', name:'天水之间', lead:'日光在地平线与倒影相遇。', text:'日光在地平线与倒影相遇。' },
  { id:'photo-6', name:'夜樱廊桥', lead:'一座亮着灯的桥，从花树间穿过。', text:'一座亮着灯的桥，从花树间穿过。' },
  { id:'photo-2', name:'落日余晖', lead:'夕阳把树冠染成了金色。', text:'夕阳把树冠染成了金色。' },
  { id:'photo-5', name:'灯下花径', lead:'沿着花丛中的小灯走向石阶。', text:'沿着花丛中的小灯走向石阶。' },
  { id:'photo-3', name:'仰望花海', lead:'站在开花的树下，看云从枝头掠过。', text:'站在开花的树下，看云从枝头掠过。' }
];
const covers=scenes.slice(0,3);
const url = s => 'assets/'+s.id+'.jpg';
let current = 0, opened = 0;
const dialog = $('lightbox');
wireDialog(dialog);
const photos = [$('sky')];
covers.forEach((s,i)=>{
  if(i) {
    const img = new Image();
    img.src = url(s);
    img.alt=s.name;
    img.className='city-pic';
    img.setAttribute('aria-hidden','true');
    $('sky').after(img);
    photos.push(img);
  }
  const thumb = document.createElement('button');
  thumb.setAttribute('aria-label','切换至'+s.name);
  thumb.setAttribute('aria-pressed',String(i===0));
  thumb.innerHTML='<img src="'+url(s)+'" alt="">';
  thumb.onclick=()=>select(i);
  $('views').append(thumb);
});
scenes.forEach((s,i)=>{
  if(i<3)return;
  const card=document.createElement('button');
  card.className='place';
  card.innerHTML='<img src="'+url(s)+'" alt="" loading="lazy"><span><b>'+s.name+'</b>'+s.lead+'</span>';
  card.onclick=()=>openScene(i);
  $(i<9?'places':'entries').append(card);
});
function select(index) {
  current=(index+covers.length)%covers.length;
  photos.forEach((photo,i)=>{
    photo.classList.toggle('visible',current===i);
    photo.setAttribute('aria-hidden',String(i!==current));
    $('views').children[i].setAttribute('aria-pressed',String(i===current));
  });
  $('where').textContent=scenes[current].name;
}
function openScene(index) {
  opened=(index+scenes.length)%scenes.length;
  const s=scenes[opened];
  $('large').src=url(s);
  $('large').alt=s.name;
  $('scene-name').textContent=s.name;
  $('story').textContent=s.text;
  $('credit').textContent=(opened+1)+' / '+scenes.length+' · '+(opened<3?'游戏截图 · AI 渲染':opened<9?'萤州市 · 游戏实景':'摄影比赛作品');
  if(!dialog.open) dialog.showModal();
}
$('gallery').onclick=()=>openScene(current);
$('next').onclick=()=>openScene(opened+1);
$('prev').onclick=()=>openScene(opened-1);
document.addEventListener('keydown',e=>{
  if($('cinema').open||e.altKey||e.metaKey||e.ctrlKey)return;
  const step={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(step) dialog.open ? openScene(opened+step) : select(current+step);
});
for (const el of [document.querySelector('.hero'),$('large')]){
  let start;
  el.addEventListener('touchstart',e=>{start=e.touches.length===1 ? e.touches[0]:null},{passive:true});
  el.addEventListener('touchend',e=>{
    if(!start)return;
    const dx=e.changedTouches[0].clientX-start.clientX;
    const dy=e.changedTouches[0].clientY-start.clientY;
    start=null;
    if(Math.abs(dx)>Math.max(55,Math.abs(dy)*1.5)){
      const step=dx>0?-1:1;
      dialog.open?openScene(opened+step):select(current+step);
    }
  },{passive:true});
}
const cinema=$('cinema'), movie=$('movie');
wireDialog(cinema);
$('film').onclick=()=>{
  cinema.showModal();
  if(!movie.getAttribute('src'))movie.src='files/yingzhou.mp4';
  movie.play().catch(()=>{ /* 浏览器可能要求再按一次播放键。 */ });
};
cinema.addEventListener('close',()=>movie.pause());
