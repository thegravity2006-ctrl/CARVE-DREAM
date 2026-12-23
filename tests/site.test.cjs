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
  for(const page of ['notices','team','history','planning','messages','sports','gallery','film','study','games']){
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
