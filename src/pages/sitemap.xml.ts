import { pages } from '../content/ui';
import { pageMeta } from '../lib/page-meta';

/** Sitemap of the indexed pages; the not-found page is deliberately absent. */
export function GET(): Response {
  const urls = pages
    .map((page) => `<url><loc>${pageMeta(page.path).canonical}</loc></url>`)
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
