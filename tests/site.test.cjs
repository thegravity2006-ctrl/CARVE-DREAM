const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const root=path.join(__dirname,'../docs');
const read=f=>fs.readFileSync(path.join(root,f),'utf8');
const files=fs.readdirSync(root,{recursive:true}).map(f=>f.split(path.sep).join('/'));
const html=files.filter(f=>f.endsWith('.html'));
test('站内页面引用、本地脚本语法与统一站名',()=>{
  for(const name of html){
    const body=read(name);
    assert.match(body,/<title>.*萤州市 Yingzhou City&amp;琢光绮梦 Carve Dream<\/title>/);
    assert.ok(body.includes('id="footer"')&&body.includes('src="shared.js'));
    for(const [,file] of body.matchAll(/(?:href|src|poster)="([^"#?]+)/g)){
      if(!file.startsWith('https://'))assert.ok(files.includes(file),name+' -> '+file);
    }
    const scripts=Array.from(body.matchAll(/<script defer src="([^"?]+)/g),m=>read(m[1]));
    new vm.Script(scripts.join('\n;\n'));
    const ids=Array.from(body.matchAll(/\sid="([^"]+)"/g),m=>m[1]);
    assert.equal(ids.length,new Set(ids).size,name);
  }
});
test('主页为独立页面的预览，赛事与城景分开',()=>{
  const home=read('index.html'),nav=read('shared.js');
  for(const page of ['news','notices','team','history','planning','messages','sports','gallery','film','study','games']){
    assert.ok(home.includes('href="'+page+'.html"'),page);
  }
  assert.doesNotMatch(home,/id="(?:bulletins|podium|feed|notice-reader|entries)"/);
  assert.ok(nav.indexOf('琢梦系列赛事')<nav.indexOf('学习资料'));
  assert.ok(nav.includes('https://xiaolan520hi.xyz')&&nav.includes('https://carvedreams.com/'));
  assert.ok(nav.includes('本站由玩家自建，不是 Minecraft 官方产品，与 Mojang 和 Microsoft 没有关联。'));
  assert.ok(read('sports.html').includes('id="entries"')&&!read('gallery.html').includes('id="entries"'));
  for(const [,id] of read('city.js').matchAll(/\bid:'([^']+)'/g))assert.ok(files.includes('assets/'+id+'.jpg'),id);
});
test('五份公示共十八页，源文件留在本地',()=>{
  const docs=vm.runInNewContext(read('notices.js')+'\nnotices');
  assert.equal(docs.length,5);
  assert.equal(docs.flatMap(d=>d.pages).length,18);
  assert.ok(docs.every(d=>d.pages.every(p=>p.length>0)));
  assert.deepEqual(files.filter(f=>f.endsWith('.pdf')),['files/tg-english-writing.pdf']);
  assert.doesNotMatch(read('reader.js'),/\.pdf|download=/);
});

const sports = vm.runInNewContext(read('sports.js')+'\n({ ...sportsModel, renderRankings })');
test('首页和赛事页同步展示前三届，拾光杯为第二届',()=>{
  const home=read('index.html'), page=read('sports.html');
  assert.match(home,/CARVE DREAM GAMES\s*\/\s*03.*第三届服运会即将举办/);
  assert.doesNotMatch(home+page+read('sports.js'),/第四届|GAMES\s*(?:<i><\/i>|\/)\s*04/);
  const cards=[...page.matchAll(/<h3>(第.届服运会)<\/h3><p>(.*?)<\/p>/g)].map(m=>m.slice(1));
  assert.deepEqual(cards,[['第一届服运会','新春贺岁杯'],['第二届服运会','拾光杯'],['第三届服运会','即将举办']]);
  assert.match(page,/第二届 · 拾光杯颁奖合影/);
  assert.deepEqual([...page.matchAll(/<option value="(\d)"[^>]*>([^<]+)/g)].map(m=>m.slice(1)),
    [['3','第三届 · 即将举办'],['2','第二届 · 拾光杯'],['1','第一届 · 新春贺岁杯']]);
  assert.match(read('sports.css'),/\.event-hero h1\{[^}]*font-style:normal/);
  assert.doesNotMatch(read('sports.css'),/italic|skew\(/);
});

test('开幕式与闭幕式分列第三届赛程首尾，不计入比赛排名',()=>{
  assert.deepEqual(Array.from(sports.schedule,item=>item.name),
    ['开幕式','破块对阵','PVP','PVE','跑酷','冰船滑行','闭幕式']);
  const names=Array.from(sports.projects,item=>item.name);
  assert.deepEqual(names,['破块对阵','PVP','PVE','跑酷','冰船滑行','汽车拉力赛','摄影大赛','躲猫猫大赛']);
  assert.equal(new Set(sports.projects.map(item=>item.id)).size,8);
});

test('三届八个项目均可查分，空缺统一显示暂无数据，成绩不会跨届串用',()=>{
  for(const edition of ['1','2','3']){
    const all=sports.renderRankings(edition,'all','全部项目');
    assert.equal((all.match(/scope="row"/g)||[]).length,8);
    assert.equal((all.match(/暂无数据/g)||[]).length,edition==='2'?7:8);
    for(const {id,name} of sports.projects){
      const html=sports.renderRankings(edition,id,'项目排名');
      assert.equal((html.match(/scope="row"/g)||[]).length,1);
      assert.ok(html.includes('scope="row">'+name+'</th>'));
      if(edition==='2'&&id==='rally'){
        assert.match(html,/冠军">Meng_Xia.*亚军">htz_han.*季军">HongSha__/);
        assert.doesNotMatch(html,/暂无数据/);
      }else{
        assert.match(html,/>暂无数据<\/td>/);
        assert.doesNotMatch(html,/Meng_Xia|htz_han|HongSha__|待补充/);
      }
    }
  }
});

test('萤州日报排在萤州市第一位，首页、下拉菜单和六个独立页面的编号一致',()=>{
  const pages=['news','notices','team','history','planning','messages'];
  const labels=['萤州日报','重要公示','团队组织架构','服务器沿革','城市规划','玩家留言'];
  const nav=read('shared.js').match(/const chapters=(.+);/)[1];
  const chapters=vm.runInNewContext(nav);
  const home=read('index.html');
  assert.deepEqual(Array.from(chapters,p=>p[0]),pages);
  assert.deepEqual(Array.from(chapters,p=>p[1]),labels);
  let last=-1;
  for(const [i,page] of pages.entries()){
    const pos=home.indexOf('href="'+page+'.html"');
    assert.ok(pos>last,page+' 首页顺序');
    const card=home.slice(pos,home.indexOf('</a>',pos));
    assert.ok(card.includes('>0'+(i+1)+(i?'</small>':' <i>'))&&card.includes(labels[i]),page);
    const content=read(page+'.html');
    assert.ok(content.includes('>0'+(i+1)+' <i></i>')&&content.includes(labels[i]+'</h1>'),page);
    last=pos;
  }
  const news=read('news.html');
  assert.match(news,/role="search"/);
  assert.match(news,/type="search"/);
  assert.match(news,/role="status"[^>]*>暂无新闻</);
  assert.doesNotMatch(news,/(?:notices|guestbook)\.js/);
});

test('日报搜索支持中英文、全角字符、多关键词及正文，按日期倒序且不更改数据源',()=>{
  const find=vm.runInNewContext(read('news.js')+'\nfindNews');
  const items=[{date:'2001-01-01',title:'甲',body:'城中 A1'},{date:'2001-01-03',title:'乙',summary:'摘要',body:'公园'},{date:'2001-01-02',title:'丙',body:'城中 A2'}];
  assert.deepEqual(find(items,'   ').map(item=>item.title),['乙','丙','甲']);
  assert.deepEqual(find(items,'城中　ａ１').map(item=>item.title),['甲']);
  assert.deepEqual(find(items,'乙 公园').map(item=>item.title),['乙']);
  assert.deepEqual(find(items,'摘要').map(item=>item.title),['乙']);
  assert.equal(find(items,'不存在').length,0);
  assert.equal(find([],'').length,0);
  assert.equal(find([],'测试').length,0);
  assert.equal(items[0].title,'甲');
});

const catalog = vm.runInNewContext(read('city.js')+'\ncityCatalog');
const sceneIds = items => Array.from(items, item=>item.id);
test('城市图集的四个区域共 22 幅图，归属唯一，保留规划和摄影分组',()=>{
  const expected=[
    ['中央商务区',['cbd','sunset','aurora','gate','canal','tower','windows']],
    ['萤州市政务中心',['venue','galaxy','cdr','letters']],
    ['萤州国际会议中心',Array.from({length:10},(_,i)=>'conference-'+String(i+1).padStart(2,'0'))],
    ['城市中央公园',['hall']]
  ];
  assert.deepEqual(Array.from(catalog.albums, a=>[a.name,sceneIds(a.items)]),expected);
  assert.equal(new Set(sceneIds(catalog.all)).size,22);
  for(const album of catalog.albums){
    assert.ok(sceneIds(album.items).includes(album.cover));
    for(const item of album.items){
      assert.ok(files.includes('assets/'+item.id+'.jpg'));
      assert.ok(catalog.appearance(item).credit.includes(album.name));
    }
  }
  assert.equal(catalog.planning.length,9);
  assert.equal(catalog.awards.length,3);
  assert.equal(catalog.photos.length,6);
  for(const group of [catalog.photos,catalog.awards]){
    assert.ok(group.every(item=>!catalog.all.includes(item)));
  }
  assert.ok(catalog.photos.every(item=>!catalog.appearance(item).style));
  assert.ok(catalog.albums.find(a=>a.slug==='conference').items.every(item=>!catalog.appearance(item).style));
});
test('首页保留原三景并加入两张会议中心图片，封面与初始计数一致',()=>{
  const home=read('index.html');
  const ids=sceneIds(catalog.covers);
  assert.equal(ids.length,5);
  assert.equal(new Set(ids).size,5);
  assert.ok(['cbd','sunset','aurora'].every(id=>ids.includes(id)));
  assert.equal(ids.filter(id=>id.startsWith('conference-')).length,2);
  assert.ok(home.includes('id="sky" alt="'+catalog.covers[0].name+'" src="assets/'+ids[0]+'.jpg"'));
  assert.match(home,/id="slide-no">01 \/ 05</);
  assert.doesNotMatch(home,/十二幅城市风光/);
});
test('日报竣工报道的四张配图可直接进入场馆图集，图注与正文均能搜索',()=>{
  const entries=vm.runInNewContext(read('news-data.js')+'\ndailyNews');
  const articles=entries.filter(a=>a.date==='2026-12-24'&&a.title==='萤州国际会议中心正式竣工');
  assert.equal(articles.length,1);
  const item=articles[0];
  assert.match(item.body,/宣传片.*剪辑/);
  const album=catalog.albums.find(a=>a.slug===item.album);
  assert.equal(album.name,item.albumTitle);
  const photos=item.sections.flatMap(s=>s.images);
  assert.equal(new Set(photos.map(p=>p.scene)).size,4);
  for(const img of photos){
    assert.ok(img.alt && img.caption);
    assert.ok(album.items.some(s=>s.id===img.scene&&s.name===img.caption));
  }
  const find=vm.runInNewContext(read('news.js')+'\nfindNews');
  for(const key of ['会议中心 剪辑','穹顶','冬夜灯火','中轴','入口','2026-12-24']){
    assert.ok(find(entries,key).includes(item),key);
  }
});
