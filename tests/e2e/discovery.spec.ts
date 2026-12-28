import { expect, test } from '@playwright/test';
import { pages } from '../../src/content/ui';
import { pageMeta } from '../../src/lib/page-meta';

for (const { path } of pages)
  test(`${path} describes itself to search and sharing`, async ({
    page,
    request,
  }) => {
    await page.goto(path);
    const meta = pageMeta(path);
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
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
    const image = await request.get(new URL(meta.image).pathname);
    expect(image.headers()['content-type']).toBe('image/png');
  });

test('publishes the sitemap and robots file', async ({ request }) => {
  for (const file of ['/sitemap.xml', '/robots.txt'])
    expect((await request.get(file)).status()).toBe(200);
});

for (const [path, types] of [
  ['/', ['WebSite', 'ProfilePage', 'Person']],
  ['/proyectos/mapas', ['CreativeWork', 'BreadcrumbList', 'Person']],
  ['/proyectos/galeria', ['CreativeWork', 'BreadcrumbList', 'Person']],
  ['/proyectos/tienda', ['CreativeWork', 'BreadcrumbList', 'Person']],
  ['/no-existe', ['WebSite', 'Person']],
] as const)
  test(`${path} carries one structured data block`, async ({ page }) => {
    await page.goto(path);
    const blocks = page.locator('script[type="application/ld+json"]');
    await expect(blocks).toHaveCount(1);
    const graph = JSON.parse((await blocks.textContent())!)['@graph'];
    expect(graph.map((node: { '@type': string }) => node['@type'])).toEqual(
      types,
    );
  });
