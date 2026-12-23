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
