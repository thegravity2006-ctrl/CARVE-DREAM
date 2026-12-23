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

scenes.push(
  {id:'rally',name:'拾光汽车拉力赛',text:'冲过终点之后，三位选手站上了灯笼下的领奖台。'},
  {id:'awards',name:'摄影大赛',text:'这一次，镜头转向了平时记录风景的玩家。'},
  {id:'seek',name:'躲猫猫',text:'不用再躲了。大家在长街的红毯上集合，拍下这张颁奖合影。'}
);
const covers=[scenes[2],scenes[0],scenes[1]];
const url=s=>'assets/'+s.id+'.jpg';
const dialog=$('lightbox'),hero=document.querySelector('.hero');
wireDialog(dialog);
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let current=0,opened=0,heroVisible=true,timer,playing=!reduced.matches,cycling=!reduced.matches;
const photos=covers.map((s,i)=>{
  const img=i?new Image():$('sky');
  if(i){img.src=url(s);img.alt=s.name;img.className='city-pic';$('sky').after(img);}
  const thumb=document.createElement('button');
  thumb.setAttribute('aria-label','切换至'+s.name);
  thumb.innerHTML='<img src="'+url(s)+'" alt="">';
  thumb.onclick=()=>select(i);
  $('views').append(thumb);
  return img;
});
function autoButton(button,active,label){
  button.innerHTML=icon(active?'pause':'play');
  button.title=(active?'暂停':'播放')+label;
  button.setAttribute('aria-label',button.title);
}
function schedule(){
  clearTimeout(timer);
  autoButton($('auto-hero'),playing,'轮播');
  autoButton($('auto-gallery'),cycling,'图集');
  if(document.hidden||$('cinema').open||$('notice-reader').open)return;
  if(dialog.open){
    if(cycling)timer=setTimeout(()=>openScene(opened+1),5200);
  }else if(heroVisible&&playing)timer=setTimeout(()=>select(current+1),6500);
}
function select(i){
  current=(i+covers.length)%covers.length;
  photos.forEach((img,j)=>{
    img.classList.toggle('visible',j===current);
    img.setAttribute('aria-hidden',String(j!==current));
    $('views').children[j].setAttribute('aria-pressed',String(j===current));
  });
  $('where').textContent=covers[current].name;
  $('slide-no').textContent='0'+(current+1)+' / 03';
  schedule();
}
function openScene(i){
  opened=(i+scenes.length)%scenes.length;
  const s=scenes[opened];
  $('large').src=url(s);
  $('large').alt=s.name;
  $('large').className=opened>=3&&opened<9?'graded '+s.id:'';
  $('scene-name').textContent=s.name;
  $('story').textContent=s.text;
  $('credit').textContent=(opened+1)+' / '+scenes.length+' · '+(opened<3?'游戏截图 · AI 渲染':opened<9?'萤州市 · 网页光影渲染':opened<15?'摄影比赛作品':'乌托邦服运会 · 2024.10.05');
  if(!dialog.open)dialog.showModal();
  schedule();
}
scenes.forEach((s,i)=>{
  if(i<3)return;
  const card=document.createElement('button');
  card.className='place';
  card.innerHTML='<img class="'+(i<9?'graded '+s.id:'')+'" src="'+url(s)+'" alt="" loading="lazy"><span><b>'+s.name+'</b></span>';
  card.onclick=()=>openScene(i);
  $(i<9?'places':i<15?'entries':'podium').append(card);
});
$('auto-hero').onclick=()=>{playing=!playing;schedule();};
$('auto-gallery').onclick=()=>{cycling=!cycling;schedule();};
$('gallery').onclick=()=>openScene(scenes.indexOf(covers[current]));
$('next').onclick=()=>openScene(opened+1);
$('prev').onclick=()=>openScene(opened-1);
dialog.addEventListener('close',schedule);
$('notice-reader').addEventListener('close',schedule);
document.addEventListener('visibilitychange',schedule);
reduced.addEventListener('change',()=>{playing=cycling=!reduced.matches;schedule();});
select(0);
if('IntersectionObserver' in window)new IntersectionObserver(([e])=>{heroVisible=e.isIntersecting;schedule();}).observe(hero);
document.addEventListener('keydown',e=>{
  if(e.altKey||e.metaKey||e.ctrlKey||e.defaultPrevented||!$('chapters').hidden||$('cinema').open||$('notice-reader').open)return;
  const step={ArrowRight:1,ArrowLeft:-1}[e.key];
  if(step&&dialog.open)openScene(opened+step);
  else if(step&&heroVisible&&(hero.contains(e.target)||e.target===document.body))select(current+step);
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
  cinema.showModal();schedule();
  if(!movie.getAttribute('src'))movie.src='files/yingzhou.mp4';
  movie.play().catch(()=>{ /* 浏览器可能要求再按一次播放键。 */ });
};
cinema.addEventListener('close',()=>{ movie.pause();schedule(); });

const plans=[
  ['城市中轴','从城市之门到中央商务区','规划构想是沿主干道串联门楼、塔楼与广场，给第一次来萤州的玩家一条清晰的步行路线。',[3,5]],
  ['滨水空间','沿河走到星群下','规划构想是在河岸补齐步道，沿途设置面向水景和蓝色星群的观景点。',[4,5]],
  ['文化街区','从绿瓦红墙到街角展馆','规划构想是把传统建筑、展馆和山坡上的城市灯牌串成一条夜游路线。',[6,7,8]]
];
function choosePlan(index){
  const [,name,description,ids]=plans[index];
  $('plan-name').textContent=name;
  $('plan-text').textContent=description;
  [...$('routes').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(index===i)));
  [...$('places').children].forEach((el,i)=>el.style.order=ids.includes(i+3)?-1:0);
}
plans.forEach(([label],i)=>{
  const b=document.createElement('button');b.textContent=label;
  b.onclick=()=>choosePlan(i);$('routes').append(b);
});
choosePlan(0);
async function getComments(){
  if($('refresh').disabled)return;
  $('refresh').disabled=true;
  const controller=new AbortController();
  const cancel=setTimeout(()=>controller.abort(),9000);
  try{
    const api='https://api.github.com/repos/thegravity2006-ctrl/CARVE-DREAM/issues/1/comments?per_page=30';
    const read=async address=>{
      const response=await fetch(address,{signal:controller.signal,cache:'no-store',credentials:'omit'});
      if(!response.ok)throw Error('unavailable');
      return response;
    };
    let response=await read(api);
    const last=response.headers.get('link')?.match(/<([^>]+)>; rel="last"/)?.[1];
    let data=await response.json();
    if(last&&new URL(last).origin==='https://api.github.com'){
      const lastPage=await (await read(last)).json();
      data=lastPage.length<3 ? [...await (await read(api+'&page='+(Number(new URL(last).searchParams.get('page'))-1))).json(),...lastPage] : lastPage;
    }
    $('feed').replaceChildren();
    for(const item of data.slice(-3).reverse()){
      const box=document.createElement('article'),author=document.createElement('b'),p=document.createElement('p');
      author.textContent=(item.user?.login||'玩家')+'  ·  '+new Date(item.created_at).toLocaleDateString('zh-CN');
      const body=String(item.body||'');
      p.textContent=body.slice(0,230)+(body.length>230?'…':'');
      box.append(author,p);$('feed').append(box);
    }
    if(!data.length)$('feed').textContent='还没有留言，来写下第一条吧。';
  }catch{
    $('feed').textContent='暂时无法读取留言，可以前往 GitHub 查看。';
  }finally{clearTimeout(cancel);$('refresh').disabled=false;}
}
$('refresh').onclick=getComments;
if('IntersectionObserver' in window){
  const observer=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting){observer.disconnect();getComments();}
  },{rootMargin:'260px'});
  observer.observe($('messages'));
}else getComments();
