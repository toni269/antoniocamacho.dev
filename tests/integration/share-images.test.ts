import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { shareCards } from '../../scripts/generate-share-images.mjs';
import { content } from '../../src/content';
import { siteIdentity } from '../../src/content/site';
import { locales, pageIds } from '../../src/lib/routes';
import { pageMeta } from '../../src/lib/page-meta';

const cards = locales.flatMap((locale) => {
  const { pages, profile, projects } = content[locale];
  return shareCards(
    pages,
    siteIdentity.ownerName,
    {
      home: profile.jobTitle.toLowerCase(),
      ...Object.fromEntries(projects.map((p) => [p.id, p.title])),
    },
    locale,
  );
});

it('writes eight cards, one for each page in each language', () => {
  expect(cards.map((card) => card.file)).toEqual(
    locales.flatMap((locale) => pageIds.map((id) => `${locale}/${id}.png`)),
  );
  expect(cards.map((card) => card.name)).toEqual(
    Array(8).fill('Antonio Camacho Mira'),
  );
  expect([cards[0]!.heading, cards[4]!.heading]).toEqual([
    'frontend developer',
    'desarrollador frontend',
  ]);
  expect(cards.map((card) => card.invitation)).toEqual(
    locales.flatMap((locale) =>
      pageIds.map((id) => content[locale].pages[id].invitation),
    ),
  );
});

it('has committed images that match the current texts', () => {
  const manifest = JSON.parse(readFileSync('public/og/manifest.json', 'utf8'));
  expect(manifest).toEqual(cards);
});

it('has a 1200 by 630 PNG where each page says its image is', () => {
  for (const locale of locales)
    for (const id of pageIds) {
      const png = readFileSync(
        `public${new URL(pageMeta(id, locale).image).pathname}`,
      );
      expect(png.subarray(1, 4).toString()).toBe('PNG');
      expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
    }
});
