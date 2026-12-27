import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { shareCards } from '../../scripts/generate-share-images.mjs';
import { siteIdentity } from '../../src/content/site';
import { pages } from '../../src/content/ui';
import { pageMeta } from '../../src/lib/page-meta';

const cards = shareCards(pages, siteIdentity.ownerName);

it('writes the owner name and each page title, and nothing else', () => {
  expect(cards.map((card) => card.name)).toEqual(
    Array(4).fill('Antonio Camacho Mira'),
  );
  expect(cards.map((card) => card.heading)).toEqual([
    'desarrollador frontend',
    'Cambiar todos los mapas en un mes',
    'Visitar una casa sin salir de la tuya',
    'Una tienda que cada marca puede componer',
  ]);
});

it('has committed images that match the current texts', () => {
  const manifest = JSON.parse(readFileSync('public/og/manifest.json', 'utf8'));
  expect(manifest).toEqual(cards);
});

it('has a 1200 by 630 PNG where each page says its image is', () => {
  for (const { path } of pages) {
    const png = readFileSync(`public${new URL(pageMeta(path).image).pathname}`);
    expect(png.subarray(1, 4).toString()).toBe('PNG');
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
  }
});
