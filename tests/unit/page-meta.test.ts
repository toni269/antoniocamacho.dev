import { expect, it } from 'vitest';
import { pageMeta } from '../../src/lib/page-meta';
import { locales, pageIds, pathOf } from '../../src/lib/routes';

const all = locales.flatMap((locale) =>
  pageIds.map((id) => ({ id, locale, meta: pageMeta(id, locale) })),
);

it('gives every page its own title and description', () => {
  expect(new Set(all.map(({ meta }) => meta.title)).size).toBe(8);
  expect(new Set(all.map(({ meta }) => meta.description)).size).toBe(8);
  for (const { meta } of all)
    expect(meta.title).toContain('Antonio Camacho Mira');
});

it('invites in its own words', () => {
  for (const { meta } of all) {
    expect(meta.invitation).toBeTruthy();
    expect(meta.invitation).not.toBe(meta.description);
  }
});

it('builds absolute page and share image addresses', () => {
  for (const { id, locale, meta } of all) {
    expect(meta.canonical).toBe(
      `https://antoniocamacho.dev${pathOf(id, locale)}`,
    );
    expect(meta.image).toBe(
      `https://antoniocamacho.dev/og/${locale}/${id}.png`,
    );
  }
});

it('points every page to both languages and to the default one', () => {
  for (const { id, locale, meta } of all) {
    expect(meta.alternates).toEqual(
      [
        ['en', 'en'],
        ['es', 'es'],
        ['x-default', 'en'],
      ].map(([hreflang, target]) => ({
        hreflang,
        href: `https://antoniocamacho.dev${pathOf(id, target as 'en' | 'es')}`,
      })),
    );
    expect([meta.openGraph, meta.alternateOpenGraph]).toEqual(
      locale === 'en' ? ['en_GB', 'es_ES'] : ['es_ES', 'en_GB'],
    );
  }
});
