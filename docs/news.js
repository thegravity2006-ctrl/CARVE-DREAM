'use strict';

function findNews(entries, query = '') {
  const normalize = value => value.normalize('NFKC').toLowerCase();
  const terms = normalize(query).trim().split(/\s+/).filter(Boolean);
  return entries.filter(item => {
    const text = normalize([item.title, item.summary, item.body, item.date].join(' '));
    return terms.every(term => text.includes(term));
  }).sort((a, b) => b.date.localeCompare(a.date));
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
      const body = document.createElement('p');
      body.textContent = item.body;
      article.append(summary, body);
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
