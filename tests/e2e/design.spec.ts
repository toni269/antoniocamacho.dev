import { readdirSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { locales, pageIds, pathOf } from '../../src/lib/routes';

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

test('introduces with a heading larger than the rest', async ({ page }) => {
  await page.goto('/');
  const size = (selector: string) =>
    page
      .locator(selector)
      .first()
      .evaluate((node) => parseFloat(getComputedStyle(node).fontSize));
  expect(await size('h1')).toBeGreaterThan((await size('#story p')) * 1.3);
});

test('keeps lines short enough to read', async ({ page }) => {
  await page.goto('/');
  for (const selector of ['#cover p', '#projects article p', '#story p'])
    expect(
      (await page.locator(selector).first().boundingBox())!.width,
    ).toBeLessThanOrEqual(46 * 16);
});

/** The canvas puts these pairs side by side, and stacks them where there is no room. */
for (const [name, first, second] of [
  [
    'a problem and its demonstration',
    '#projects article .side',
    '#projects article .demo',
  ],
  ['the list heading and the list', '#more h2', '#more ul'],
  ['the two own projects', '#own article >> nth=0', '#own article >> nth=1'],
  ['a way of working and its text', '#work h3', '#work h3 + p'],
  ['the story dates and the story', '#story dl', '#story p >> nth=0'],
] as const)
  test(`sets ${name} in two columns when there is room`, async ({ page }) => {
    await page.goto('/');
    const a = (await page.locator(first).first().boundingBox())!;
    const b = (await page.locator(second).first().boundingBox())!;
    if (page.viewportSize()!.width >= 1200)
      expect(b.x).toBeGreaterThanOrEqual(a.x + a.width);
    else if (page.viewportSize()!.width < 600)
      expect(b.y).toBeGreaterThanOrEqual(a.y + a.height);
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
    await expect(page.locator('#projects a').first()).toHaveCSS(
      'color',
      accent,
    );
  });

test('aligns the name with the text below it', async ({ page }) => {
  await page.goto('/');
  const name = (await page.locator('header a').first().boundingBox())!;
  const text = (await page.getByRole('heading', { level: 1 }).boundingBox())!;
  expect(name.x).toBeCloseTo(text.x, 0);
});

test('publishes only the font file it uses', () => {
  const fonts = readdirSync('dist/_astro')
    .filter((file) => /\.(woff2?|ttf|otf)$/.test(file))
    .map((file) => file.split('.')[0]);
  expect(fonts).toEqual(['schibsted-grotesk-latin-wght-normal']);
});

for (const [scheme, background, link] of [
  ['light', 'rgb(19, 32, 66)', 'rgb(255, 143, 189)'],
  ['dark', 'rgb(17, 26, 54)', 'rgb(255, 143, 189)'],
] as const)
  test(`sets the contact block apart in the ${scheme} theme`, async ({
    page,
  }) => {
    await page.emulateMedia({ colorScheme: scheme });
    await page.goto('/');
    const contact = page.locator('#contact');
    await expect(contact).toHaveCSS('background-color', background);
    await expect(contact.locator('a').first()).toHaveCSS('color', link);
    await expect(contact).toHaveCSS(
      'border-top-style',
      scheme === 'dark' ? 'solid' : 'none',
    );
    // Painted to both edges without making the page wider.
    expect(
      await contact.evaluate((node) => getComputedStyle(node).clipPath),
    ).not.toBe('none');
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });

for (const [name, path, first, second] of [
  ['how it ended up and its diagram', 'mapas', '.built .side', '.built .main'],
  ['a decision and its reason', 'mapas', '.decision h3', '.decision p'],
  ['the hardest part and the end', 'mapas', '.closing .side', '.closing .main'],
  [
    'the two closing columns of a page',
    'galeria',
    '.closing .side',
    '.closing .main',
  ],
] as const)
  test(`sets ${name} side by side when there is room`, async ({ page }) => {
    await page.goto(`/es/proyectos/${path}`);
    const a = (await page.locator(first).first().boundingBox())!;
    const b = (await page.locator(second).first().boundingBox())!;
    if (page.viewportSize()!.width >= 1200)
      expect(b.x).toBeGreaterThanOrEqual(a.x + a.width);
    else if (page.viewportSize()!.width < 600)
      expect(b.y).toBeGreaterThanOrEqual(a.y + a.height);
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
  '/es/proyectos/mapas',
  '/es/proyectos/galeria',
  '/es/proyectos/tienda',
])
  test(`${path} states its technical subject under the headline`, async ({
    page,
  }) => {
    await page.goto(path);
    const topic = page.locator('.topic');
    await expect(topic).toHaveCount(1);
    await expect(topic).toBeVisible();
    await expect(page.locator('h1 + .topic')).toHaveCount(1);
    // The canvas sets it large and in the accent color.
    const size = async (selector: string) =>
      parseFloat(
        await page
          .locator(selector)
          .first()
          .evaluate((node) => getComputedStyle(node).fontSize),
      );
    expect(await size('.topic')).toBeGreaterThan(await size('body'));
    await expect(topic).toHaveCSS(
      'color',
      await page.locator('header a.language').evaluate((node) => {
        return getComputedStyle(node).color;
      }),
    );
  });

for (const locale of locales)
  for (const id of pageIds)
    test(`${pathOf(id, locale)} fits 360 px with 200% text`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(pathOf(id, locale));
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth - innerWidth,
        ),
      ).toBeLessThanOrEqual(0);
    });
