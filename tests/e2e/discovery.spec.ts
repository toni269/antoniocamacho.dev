import { expect, test } from '@playwright/test';
import { pageMeta } from '../../src/lib/page-meta';
import { locales, pageIds, pathOf } from '../../src/lib/routes';

for (const locale of locales)
  for (const id of pageIds)
    test(`${pathOf(id, locale)} describes itself to search and sharing`, async ({
      page,
      request,
    }) => {
      await page.goto(pathOf(id, locale));
      const meta = pageMeta(id, locale);
      await expect(page).toHaveTitle(meta.title);
      for (const [selector, value] of [
        ['meta[name="description"]', meta.description],
        ['meta[property="og:title"]', meta.title],
        ['meta[property="og:description"]', meta.invitation],
        ['meta[property="og:url"]', meta.canonical],
        ['meta[property="og:image"]', meta.image],
        ['meta[name="twitter:card"]', 'summary_large_image'],
      ] as const)
        await expect(page.locator(selector)).toHaveAttribute('content', value);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        meta.canonical,
      );
      for (const { hreflang, href } of meta.alternates)
        await expect(
          page.locator(`link[rel="alternate"][hreflang="${hreflang}"]`),
        ).toHaveAttribute('href', href);
      await expect(page.locator('link[rel="alternate"]')).toHaveCount(3);
      for (const [property, value] of [
        ['og:locale', meta.openGraph],
        ['og:locale:alternate', meta.alternateOpenGraph],
      ] as const)
        await expect(
          page.locator(`meta[property="${property}"]`),
        ).toHaveAttribute('content', value);
      await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
      const image = await request.get(new URL(meta.image).pathname);
      expect(image.headers()['content-type']).toBe('image/png');
    });

test('publishes the sitemap and robots file', async ({ request }) => {
  for (const file of ['/sitemap.xml', '/robots.txt'])
    expect((await request.get(file)).status()).toBe(200);
});

for (const [path, types] of [
  ...locales.flatMap((locale) =>
    pageIds.map((id) => [
      pathOf(id, locale),
      id === 'home'
        ? ['WebSite', 'ProfilePage', 'Person']
        : ['CreativeWork', 'BreadcrumbList', 'Person'],
    ]),
  ),
  ['/no-such-page', ['WebSite', 'Person']],
] as [string, string[]][])
  test(`${path} carries one structured data block`, async ({ page }) => {
    await page.goto(path);
    const blocks = page.locator('script[type="application/ld+json"]');
    await expect(blocks).toHaveCount(1);
    const graph = JSON.parse((await blocks.textContent())!)['@graph'];
    expect(graph.map((node: { '@type': string }) => node['@type'])).toEqual(
      types,
    );
  });

test('gives no alternates for a page that is not indexed', async ({ page }) => {
  await page.goto('/no-such-page');
  await expect(page.locator('link[rel="alternate"]')).toHaveCount(0);
  await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
});

test('shows its own tab icon on every page', async ({ page, request }) => {
  for (const path of ['/', '/es/proyectos/mapas', '/no-such-page']) {
    await page.goto(path);
    await expect(
      page.locator('link[rel="icon"][href="/favicon.svg"]'),
    ).toHaveAttribute('type', 'image/svg+xml');
    await expect(
      page.locator('link[rel="icon"][href="/favicon.ico"]'),
    ).toHaveCount(1);
  }
  for (const [file, type] of [
    ['/favicon.svg', /svg/],
    ['/favicon.ico', /icon/],
  ] as const) {
    const response = await request.get(file);
    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toMatch(type);
  }
});

test('leaves no gap for a photo that has not been given', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('#cover figure, #cover img')).toHaveCount(0);
});
