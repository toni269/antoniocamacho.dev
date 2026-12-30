import { pageMeta } from '../lib/page-meta';
import { locales, pageIds } from '../lib/routes';

/** Sitemap of the indexed pages; the not-found pages are deliberately absent. */
export function GET(): Response {
  const urls = locales
    .flatMap((locale) =>
      pageIds.map(
        (id) => `<url><loc>${pageMeta(id, locale).canonical}</loc></url>`,
      ),
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
