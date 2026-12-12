// Переключатель тёмной/светлой темы.
// Начальная тема ставится ещё до отрисовки страницы
// (маленький скрипт в layouts/Base.astro), чтобы не было вспышки.
import { load, save } from './storage.js';

const button = document.querySelector('[data-theme-toggle]');

function current() {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function render() {
  if (!button) return;
  const dark = current() === 'dark';
  button.textContent = dark ? '☀️' : '🌙';
  button.setAttribute('aria-label', dark ? 'Включить светлую тему' : 'Включить тёмную тему');
}

button?.addEventListener('click', () => {
  const next = current() === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  save('theme', next);
  render();
});

// Если пользователь сам тему не выбирал, следуем настройке системы
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
  if (load('theme', null)) return;
  document.documentElement.dataset.theme = e.matches ? 'dark' : 'light';
  render();
});

render();
