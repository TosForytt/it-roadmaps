// Настройки Astro.
// Адрес сайта (SITE_URL) и путь (BASE_PATH) подставляет GitHub Actions
// при сборке (см. .github/workflows/deploy.yml), поэтому здесь ничего
// менять не нужно, даже если вы переименуете репозиторий.
// Локально (npm run dev) сайт открывается на http://localhost:4321/
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: process.env.SITE_URL || 'http://localhost:4321',
  base: process.env.BASE_PATH || '/',
  // Страницы собираются как папки: /backend/index.html -> адрес /backend/
  build: { format: 'directory' },
});
