import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { locales, pageIds, pathOf } from '../../src/lib/routes';

const paths = [
  ...locales.flatMap((locale) => pageIds.map((id) => pathOf(id, locale))),
  '/no-such-page',
  '/es/no-existe',
];

for (const scheme of ['light', 'dark'] as const)
  for (const path of paths)
    test(`${path} has no automatic accessibility violations (${scheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme: scheme });
      await page.goto(path);
      await expect(page.locator('html')).toHaveAttribute(
        'lang',
        /^\/es($|\/)/.test(path) ? 'es' : 'en-GB',
      );
      const result = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(result.violations).toEqual([]);
    });

for (const path of paths)
  test(`${path} has one main heading and skips no level`, async ({ page }) => {
    await page.goto(path);
    const levels = await page
      .locator('h1, h2, h3, h4, h5, h6')
      .evaluateAll((headings) =>
        headings.map((heading) => Number(heading.tagName[1])),
      );
    expect(levels.filter((level) => level === 1)).toHaveLength(1);
    expect(levels[0]).toBe(1);
    levels.slice(1).forEach((level, index) => {
      expect(level - levels[index]!, levels.join()).toBeLessThanOrEqual(1);
    });
  });
