// Общие настройки и подписи сайта. Здесь удобно менять название и тексты.

export const SITE_NAME = 'IT-роадмапы';
export const SITE_DESCRIPTION =
  'Пошаговые роадмапы по IT-профессиям на русском: что учить, в каком порядке, зачем, сколько времени и где учить бесплатно.';

// Ссылка на репозиторий (для кнопок «Предложить правку»).
// Замените на адрес своего репозитория.
export const REPO_URL = 'https://github.com/TosForytt/it-roadmaps';

// Строит ссылку с учётом base-пути. На GitHub Pages сайт живёт
// по адресу /<имя-репозитория>/, поэтому писать href="/backend/"
// нельзя: такая ссылка уйдёт мимо сайта. Пишите url('backend/').
export function url(path = '') {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

// Названия профессий, на которые можно ссылаться в "related" и
// "confusedWith", даже если их JSON-файла ещё нет. Тогда на сайте
// покажется название с пометкой «скоро» вместо голого slug.
export const PLANNED = {
  backend: 'Backend-разработчик',
  frontend: 'Frontend-разработчик',
  fullstack: 'Fullstack-разработчик',
  'data-engineer': 'Data Engineer',
  'data-analyst': 'Data Analyst',
  'data-scientist': 'Data Scientist / ML Engineer',
  devops: 'DevOps-инженер',
  devsecops: 'DevSecOps-инженер',
  qa: 'QA-инженер (тестировщик)',
  mobile: 'Mobile-разработчик',
  gamedev: 'GameDev-разработчик',
  sysadmin: 'Системный администратор',
  cybersecurity: 'Специалист по кибербезопасности',
  'system-analyst': 'Системный аналитик',
  'product-manager': 'Product Manager',
  'project-manager': 'Project Manager',
};

// Подписи для значений из JSON
export const PRIORITY = {
  must: 'обязательно',
  nice: 'желательно',
  later: 'можно позже',
};

export const LEVEL = {
  start: 'С нуля',
  junior: 'До Junior',
  middle: 'От Junior к Middle',
};

export const TYPE = {
  course: 'Курс',
  article: 'Статья',
  docs: 'Документация',
  video: 'Видео',
  book: 'Книга',
  practice: 'Практика',
};

// Склонение: plural(5, ['тема', 'темы', 'тем']) -> 'тем'
export function plural(n, [one, few, many]) {
  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return few;
  return many;
}
