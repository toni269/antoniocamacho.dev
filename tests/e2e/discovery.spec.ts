import { expect, test } from '@playwright/test';
import { pages } from '../../src/content/ui';
import { pageMeta } from '../../src/lib/page-meta';

for (const { path } of pages)
  test(`${path} describes itself to search and sharing`, async ({ page }) => {
    await page.goto(path);
    const meta = pageMeta(path);
    await expect(page).toHaveTitle(meta.title);
    for (const [selector, value] of [
      ['meta[name="description"]', meta.description],
      ['meta[property="og:title"]', meta.title],
      ['meta[property="og:description"]', meta.description],
      ['meta[property="og:url"]', meta.canonical],
    ] as const)
      await expect(page.locator(selector)).toHaveAttribute('content', value);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      meta.canonical,
    );
    await expect(page.locator('meta[name="robots"]')).toHaveCount(0);
  });

test('publishes the sitemap and robots file', async ({ request }) => {
  for (const file of ['/sitemap.xml', '/robots.txt'])
    expect((await request.get(file)).status()).toBe(200);
});
