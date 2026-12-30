import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';

test('reads in its own typeface, served by the site', async ({ page }) => {
  await page.goto('/');
  await page.evaluate(() => document.fonts.ready);
  await expect(page.locator('body')).toHaveCSS(
    'font-family',
    /Schibsted Grotesk/,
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

test('introduces with the sentence larger than the rest', async ({ page }) => {
  await page.goto('/');
  const size = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((node) => parseFloat(getComputedStyle(node).fontSize));
  expect(await size('#portada .lead')).toBeGreaterThan(
    (await size('#historia p')) * 1.3,
  );
});

test('keeps the text on the left, leaving room for the photo', async ({
  page,
}) => {
  await page.goto('/');
  const width = page.viewportSize()!.width;
  const text = (await page.locator('#historia p').first().boundingBox())!;
  expect(text.width).toBeLessThanOrEqual(35 * 16);
  if (width >= 992)
    expect(width - (text.x + text.width)).toBeGreaterThan(text.x + 200);
});

for (const [scheme, paper, ink, accent] of [
  ['light', 'rgb(223, 234, 252)', 'rgb(19, 32, 66)', 'rgb(168, 15, 87)'],
  ['dark', 'rgb(17, 26, 54)', 'rgb(227, 233, 250)', 'rgb(255, 143, 189)'],
] as const)
  test(`follows the ${scheme} preference with one accent color`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/');
    await expect(page.locator('body')).toHaveCSS('background-color', paper);
    await expect(page.locator('body')).toHaveCSS('color', ink);
    await expect(page.locator('#proyectos a').first()).toHaveCSS(
      'color',
      accent,
    );
    await expect(page.locator('#portada .role')).toHaveCSS('color', accent);
  });

test('aligns the name with the text below it', async ({ page }) => {
  await page.goto('/');
  const name = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
  const text = (await page.locator('#historia p').first().boundingBox())!;
  expect(name.x).toBeCloseTo(text.x, 0);
});

test('publishes only the font file it uses', () => {
  const fonts = readdirSync('dist/_astro')
    .filter((file) => /\.(woff2?|ttf|otf)$/.test(file))
    .map((file) => file.split('.')[0]);
  expect(fonts).toEqual(['schibsted-grotesk-latin-wght-normal']);
});

test('shows margin notes only when there is a margin', async ({ page }) => {
  await page.goto('/');
  const notes = page.locator('.note');
  await expect(notes).toHaveCount(2);
  if (page.viewportSize()!.width < 992) {
    await expect(notes.first()).toBeHidden();
    return;
  }
  const note = (await notes.first().boundingBox())!;
  const text = (await page.locator('#historia p').first().boundingBox())!;
  expect(note.x).toBeGreaterThan(text.x + text.width);
});

test('opens a project page with where it started', async ({ page }) => {
  await page.goto('/proyectos/mapas');
  await expect(page.locator('main article section h2').first()).toHaveText(
    'El punto de partida.',
  );
  await expect(page.locator('.facts dt')).toHaveText(['Plazo', 'Tecnologías']);
});

test('does not redraw the text when its font arrives late', async ({
  page,
}) => {
  await page.route('**/*.woff2', async (route) => {
    await new Promise((resolve) => setTimeout(resolve, 1500));
    await route.continue();
  });
  await page.goto('/', { waitUntil: 'commit' });
  const width = () =>
    page.getByRole('heading', { level: 1 }).evaluate((node) => {
      const range = document.createRange();
      range.selectNodeContents(node);
      return range.getBoundingClientRect().width;
    });
  await expect.poll(width).toBeGreaterThan(0);
  await page.waitForTimeout(600);
  const before = await width();
  await page.waitForLoadState('load');
  await page.waitForTimeout(1500);
  expect(await width()).toBe(before);
});

test('asks for its font before the styles need it', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('link[rel="preload"][as="font"]')).toHaveCount(1);
});

for (const path of [
  '/',
  '/proyectos/mapas',
  '/proyectos/galeria',
  '/proyectos/tienda',
])
  test(`${path} states its technical subject under the headline`, async ({
    page,
  }) => {
    await page.goto(path);
    const topic = page.locator('.topic');
    await expect(topic).toHaveCount(1);
    await expect(topic).toBeVisible();
    await expect(
      page.locator(path === '/' ? 'h1 + .role + .topic' : 'h1 + .topic'),
    ).toHaveCount(1);
    const style = (selector: string) =>
      page
        .locator(selector)
        .first()
        .evaluate((node) => {
          const { fontSize, color } = getComputedStyle(node);
          return { fontSize, color };
        });
    const muted = await page.evaluate(() => {
      const probe = document.body.appendChild(document.createElement('i'));
      probe.style.color = 'var(--muted)';
      const { color } = getComputedStyle(probe);
      probe.remove();
      return color;
    });
    expect(await style('.topic')).toEqual({
      fontSize: (await style('body')).fontSize,
      color: muted,
    });
  });
