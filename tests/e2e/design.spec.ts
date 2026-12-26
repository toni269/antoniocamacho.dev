import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('reads in its own typeface, served by the site', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('body')).toHaveCSS('font-family', /IBM Plex Sans/);
  const fonts = await page.evaluate(() =>
    performance
      .getEntriesByType('resource')
      .map((entry) => entry.name)
      .filter((name) => name.endsWith('.woff2')),
  );
  expect(fonts.length).toBeGreaterThan(0);
  const origin = new URL(page.url()).origin;
  expect(fonts.every((name) => name.startsWith(origin))).toBe(true);
});

test('puts section headings in the margin only when there is room', async ({
  page,
}) => {
  await page.goto('/');
  const heading = (await page.locator('#historia > h2').boundingBox())!;
  const text = (await page.locator('#historia > h3').first().boundingBox())!;
  if (page.viewportSize()!.width >= 960)
    expect(heading.x + heading.width).toBeLessThanOrEqual(text.x);
  else expect(heading.y + heading.height).toBeLessThanOrEqual(text.y);
});

test('sets section names and technologies in the monospaced face', async ({
  page,
}) => {
  await page.goto('/');
  await expect(page.locator('#historia > h2')).toHaveCSS(
    'font-family',
    /IBM Plex Mono/,
  );
  await page.goto('/proyectos/mapas');
  await expect(page.locator('main > article > p')).toHaveCSS(
    'font-family',
    /IBM Plex Mono/,
  );
});

for (const [scheme, paper, ink, marker] of [
  ['light', 'rgb(247, 249, 247)', 'rgb(30, 39, 33)', 'rgb(216, 237, 223)'],
  ['dark', 'rgb(20, 26, 23)', 'rgb(216, 224, 218)', 'rgb(35, 64, 47)'],
] as const)
  test(`follows the ${scheme} preference and marks only the own work`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/proyectos/mapas');
    await expect(page.locator('body')).toHaveCSS('background-color', paper);
    await expect(page.locator('body')).toHaveCSS('color', ink);
    await expect(page.locator('[data-kind="own"] h2 span').first()).toHaveCSS(
      'background-color',
      marker,
    );
    await expect(page.locator('[data-kind="team"] h2 span').first()).toHaveCSS(
      'background-color',
      'rgba(0, 0, 0, 0)',
    );
  });

test('aligns the name with the text below it', async ({ page }) => {
  await page.goto('/');
  const name = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
  const text = (await page.locator('#portada > p').first().boundingBox())!;
  expect(name.x).toBeCloseTo(text.x, 0);
});

test('publishes only the two font files it uses', () => {
  const fonts = readdirSync('dist/_astro')
    .filter((file) => /\.(woff2?|ttf|otf)$/.test(file))
    .map((file) => file.split('.')[0])
    .sort();
  expect(fonts).toEqual([
    'ibm-plex-mono-latin-400-normal',
    'ibm-plex-sans-latin-wght-normal',
  ]);
});
