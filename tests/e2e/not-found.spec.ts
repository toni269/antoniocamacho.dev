import { expect, test } from '@playwright/test';
import { content } from '../../src/content';
import { siteIdentity } from '../../src/content/site';
import { locales, pathOf } from '../../src/lib/routes';

for (const locale of locales) {
  const { ui } = content[locale];
  const home = pathOf('home', locale);
  const address = locale === 'es' ? '/es/no-existe' : '/no-such-page';

  test(`${address} explains itself and leads back`, async ({ page }) => {
    const response = await page.goto(address);
    expect(response?.status()).toBe(404);
    await expect(page.getByText(ui.notFoundMessage)).toBeVisible();
    await expect(
      page.locator('header').getByText(siteIdentity.ownerName),
    ).toHaveAttribute('href', home);
    await expect(
      page.locator(`header nav a[href="${home}#contact"]`),
    ).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex',
    );
  });
}
