import { pageMeta } from '../lib/page-meta';
import { locales, pageIds } from '../lib/routes';

/**
 * Sitemap of the indexed pages, each with its alternates; the not-found pages are
 * deliberately absent.
 */
export function GET(): Response {
  const urls = locales
    .flatMap((locale) =>
      pageIds.map((id) => {
        const { canonical, alternates } = pageMeta(id, locale);
        const links = alternates
          .map(
            ({ hreflang, href }) =>
              `<xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`,
          )
          .join('');
        return `<url><loc>${canonical}</loc>${links}</url>`;
      }),
    )
    .join('');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls}</urlset>`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
