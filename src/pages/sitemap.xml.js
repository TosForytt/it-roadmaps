// Генерирует /sitemap.xml при сборке: список всех страниц сайта
// для поисковиков. Новые профессии попадают сюда автоматически.
import { getCollection } from 'astro:content';

export async function GET({ site }) {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const professions = await getCollection('professions');

  const paths = ['/', '/contribute/', ...professions.map((p) => `/${p.id}/`)];
  const today = new Date().toISOString().slice(0, 10);

  const urls = paths
    .map((path) => {
      const loc = new URL(base + path, site).href;
      return `  <url><loc>${loc}</loc><lastmod>${today}</lastmod></url>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
