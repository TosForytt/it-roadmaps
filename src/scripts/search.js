// Поиск на главной: по названиям профессий, описаниям и темам.
// Данные для поиска лежат прямо в странице (<script id="search-data">),
// их собирает Astro при сборке. Сервер не нужен.
import { load, progressKey } from './storage.js';

const input = document.querySelector('[data-search]');
const dataEl = document.getElementById('search-data');
const cards = [...document.querySelectorAll('[data-card]')];
const topicResults = document.querySelector('[data-topic-results]');
const emptyMsg = document.querySelector('[data-search-empty]');

// Прогресс на карточках
cards.forEach((card) => {
  const total = Number(card.dataset.total) || 0;
  const done = load(progressKey(card.dataset.card), []).length;
  const box = card.querySelector('[data-card-progress]');
  if (box && done > 0 && total > 0) {
    // Процент считает страница профессии (с учётом выбранной ветки).
    // Если его ещё нет, считаем приблизительно.
    const saved = load(`roadmap-percent:${card.dataset.card}`, null);
    const percent = typeof saved === 'number' ? saved : Math.min(100, Math.round((done / total) * 100));
    box.hidden = false;
    box.querySelector('.progress-fill').style.width = percent + '%';
    box.querySelector('[data-card-progress-text]').textContent = `Пройдено ${percent}%`;
  }
});

// Приводим строку к виду для сравнения: нижний регистр, ё -> е
const norm = (s) => s.toLowerCase().replace(/ё/g, 'е').trim();

if (input && dataEl) {
  const data = JSON.parse(dataEl.textContent);

  function run() {
    const q = norm(input.value);
    let shown = 0;

    cards.forEach((card) => {
      const match = !q || norm(card.dataset.text).includes(q);
      card.hidden = !match;
      if (match) shown++;
    });

    // Совпадения по темам: показываем, в каких роадмапах встречается тема
    topicResults.innerHTML = '';
    if (q.length >= 2) {
      const hits = data.topics.filter((t) => norm(t.title).includes(q)).slice(0, 12);
      hits.forEach((t) => {
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = t.href;
        a.textContent = t.title;
        const span = document.createElement('span');
        span.className = 'muted';
        span.textContent = ` — ${t.profession}`;
        li.append(a, span);
        topicResults.append(li);
      });
      shown += hits.length;
    }
    topicResults.parentElement.hidden = topicResults.children.length === 0;
    emptyMsg.hidden = shown > 0;
  }

  input.addEventListener('input', run);
  // Поддержка ссылки вида /?q=docker
  const params = new URLSearchParams(location.search);
  if (params.get('q')) {
    input.value = params.get('q');
  }
  run();
}
