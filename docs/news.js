'use strict';

function findNews(entries, query = '') {
  const normalize = value => value.normalize('NFKC').toLowerCase();
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  return entries.filter(item => {
    const details = (item.sections || []).flatMap(section => [
      section.text, ...(section.images || []).flatMap(photo => [photo.caption, photo.alt])
    ]);
    const text = normalize([item.title, item.summary, item.body, item.date, ...details].join(' '));
    return terms.every(term => text.includes(term));
  }).sort((a, b) => b.date.localeCompare(a.date));
}

function newsBody(item) {
  const story = document.createElement('div');
  story.className = 'news-story';
  function paragraph(text) {
    const p = document.createElement('p');
    p.textContent = text;
    story.append(p);
  }
  paragraph(item.body);
  for (const section of item.sections || []) {
    if (section.text) paragraph(section.text);
    if (!section.images?.length) continue;
    const pictures = document.createElement('div');
    pictures.className = 'news-pictures';
    for (const photo of section.images) {
      const figure = document.createElement('figure');
      const link = document.createElement('a');
      link.href = 'gallery.html#'+encodeURIComponent(item.album)+'/'+encodeURIComponent(photo.scene);
      link.setAttribute('aria-label','查看大图 · '+photo.caption);
      const img = document.createElement('img');
      img.src = 'assets/'+photo.scene+'.jpg';
      img.alt = photo.alt;
      img.loading = 'lazy';
      img.decoding = 'async';
      img.width = 1920;
      img.height = 1080;
      link.append(img);
      link.insertAdjacentHTML('beforeend',icon('outward'));
      const caption = document.createElement('figcaption');
      caption.textContent = photo.caption;
      figure.append(link, caption);
      pictures.append(figure);
    }
    story.append(pictures);
  }
  if (item.album && item.albumTitle) {
    const footer = document.createElement('div');
    footer.className = 'news-album';
    const source = document.createElement('small');
    source.textContent = '供图　琢光绮梦团队';
    const more = document.createElement('a');
    more.href = 'gallery.html#'+encodeURIComponent(item.album);
    more.textContent = '查看'+item.albumTitle+'图集';
    more.insertAdjacentHTML('beforeend',icon('right'));
    footer.append(source,more);
    story.append(footer);
  }
  return story;
}

function initDaily(entries) {
  const headline = $('daily-headline');
  if (headline) {
    const latest = findNews(entries)[0];
    if (latest) headline.textContent = latest.title;
    return;
  }

  const form = $('news-search');
  const input = $('news-query');
  const reset = $('news-reset');
  const list = $('news-list');
  function render() {
    const query = input.value.trim();
    const results = findNews(entries, query);
    $('news-heading').textContent = query ? '搜索结果' : '最新新闻';
    $('news-state').classList.toggle('has-news', results.length > 0);
    $('news-status').textContent = results.length ? '共 '+results.length+' 条新闻'
      : query ? '没有找到相关新闻' : '暂无新闻';
    reset.hidden = !query;
    list.replaceChildren();
    for (const item of results) {
      const article = document.createElement('details');
      const summary = document.createElement('summary');
      const time = document.createElement('time');
      time.dateTime = item.date;
      time.textContent = item.date;
      const title = document.createElement('strong');
      title.textContent = item.title;
      summary.append(time, title);
      article.open = !!item.sections?.length && item === results[0];
      article.append(summary, newsBody(item));
      list.append(article);
    }
  }
  input.addEventListener('input', event => { if (!event.isComposing) render(); });
  input.addEventListener('compositionend', render);
  form.addEventListener('submit', event => {
    event.preventDefault();
    render();
  });
  reset.addEventListener('click', () => {
    input.value = '';
    render();
    input.focus();
  });
  render();
}

if (typeof document !== 'undefined') initDaily(dailyNews);
