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
