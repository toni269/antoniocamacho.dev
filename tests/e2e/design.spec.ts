import { expect, test } from '@playwright/test';

test('reads in its own typeface, served by the site', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('body')).toHaveCSS(
    'font-family',
    /Atkinson Hyperlegible Next/,
  );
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

test('highlights the labels of the own work only', async ({ page }) => {
  await page.goto('/proyectos/mapas');
  await expect(page.locator('[data-kind="own"] h2 span').first()).toHaveCSS(
    'background-color',
    'rgb(255, 228, 92)',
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
