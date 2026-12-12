// Фильтры ресурсов на странице профессии:
// только бесплатные, только на русском, по типу.
// Выбранные фильтры запоминаются в localStorage.
import { load, save } from './storage.js';

const form = document.querySelector('[data-filters]');

if (form) {
  const freeBox = form.querySelector('[name="free"]');
  const ruBox = form.querySelector('[name="ru"]');
  const typeSelect = form.querySelector('[name="type"]');
  const items = [...document.querySelectorAll('[data-resource]')];
  const counter = form.querySelector('[data-filter-count]');

  const saved = load('roadmap-filters', {});
  freeBox.checked = Boolean(saved.free);
  ruBox.checked = Boolean(saved.ru);
  typeSelect.value = saved.type || '';

  function apply() {
    const free = freeBox.checked;
    const ru = ruBox.checked;
    const type = typeSelect.value;
    let visible = 0;

    items.forEach((item) => {
      const show =
        (!free || item.dataset.free === 'true') &&
        (!ru || item.dataset.lang === 'ru') &&
        (!type || item.dataset.type === type);
      item.hidden = !show;
      if (show) visible++;
    });

    // Если на этапе всё скрыто, показываем подсказку
    document.querySelectorAll('[data-resource-list]').forEach((list) => {
      const any = list.querySelector('[data-resource]:not([hidden])');
      const empty = list.parentElement.querySelector('[data-resource-empty]');
      if (empty) empty.hidden = Boolean(any);
    });

    if (counter) counter.textContent = `Показано ресурсов: ${visible} из ${items.length}`;
    save('roadmap-filters', { free, ru, type });
  }

  form.addEventListener('change', apply);
  form.querySelector('[data-filters-reset]')?.addEventListener('click', () => {
    freeBox.checked = false;
    ruBox.checked = false;
    typeSelect.value = '';
    apply();
  });

  apply();
}
