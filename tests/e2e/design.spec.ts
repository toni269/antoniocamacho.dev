import { expect, test } from '@playwright/test';

test('reads in its own typeface, served by the site', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('body')).toHaveCSS('font-family', /Source Serif 4/);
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

test('marks the own work apart from the team work', async ({ page }) => {
  await page.goto('/proyectos/mapas');
  await expect(page.locator('[data-kind="own"]').first()).toHaveCSS(
    'border-left-style',
    'solid',
  );
  await expect(page.locator('[data-kind="team"]').first()).toHaveCSS(
    'border-left-style',
    'none',
  );
});

test('aligns the name with the text below it', async ({ page }) => {
  await page.goto('/');
  const name = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
  const text = (await page.locator('#portada > p').first().boundingBox())!;
  expect(name.x).toBeCloseTo(text.x, 0);
});
