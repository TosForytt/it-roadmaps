// Работа с localStorage в одном месте.
//
// localStorage может быть недоступен: приватный режим некоторых
// браузеров, запрет cookies, переполненное хранилище. Поэтому
// каждое обращение обёрнуто в try/catch. Если сохранить не вышло,
// сайт продолжит работать, просто отметки не запомнятся.

export function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw === null ? fallback : JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
}

export function remove(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ничего страшного */
  }
}

// Ключ, под которым хранится прогресс одной профессии
export function progressKey(slug) {
  return `roadmap-progress:${slug}`;
}
