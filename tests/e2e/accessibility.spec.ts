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
