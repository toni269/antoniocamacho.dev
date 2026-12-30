import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { pageMeta } from '../../src/lib/page-meta';
import { locales, pageIds } from '../../src/lib/routes';
import { GET } from '../../src/pages/sitemap.xml';

it('lists exactly the eight indexable pages', async () => {
  const response = GET();
  expect(response.headers.get('content-type')).toContain('xml');
  const listed = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)];
  expect(listed.map((match) => match[1])).toEqual(
    locales.flatMap((locale) =>
      pageIds.map((id) => pageMeta(id, locale).canonical),
    ),
  );
});

it('gives each listed page the same three alternates', async () => {
  const xml = await GET().text();
  expect(xml).toContain('xmlns:xhtml="http://www.w3.org/1999/xhtml"');
  const entries = [...xml.matchAll(/<url>(.*?)<\/url>/g)].map(
    (match) => match[1]!,
  );
  const expected = locales.flatMap((locale) =>
    pageIds.map((id) => pageMeta(id, locale).alternates),
  );
  expect(
    entries.map((entry) =>
      [...entry.matchAll(/hreflang="(.*?)" href="(.*?)"/g)].map(
        ([, hreflang, href]) => ({ hreflang, href }),
      ),
    ),
  ).toEqual(expected);
});

it('lets robots crawl and points them to the sitemap', () => {
  const robots = readFileSync('public/robots.txt', 'utf8');
  expect(robots).toContain('Allow: /');
  expect(robots).toContain('Sitemap: https://antoniocamacho.dev/sitemap.xml');
});
