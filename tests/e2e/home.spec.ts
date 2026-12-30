import { expect, test } from '@playwright/test';
import { content, technologyList } from '../../src/content';
import { contactLinks, siteIdentity } from '../../src/content/site';
import { locales, pathOf } from '../../src/lib/routes';

for (const locale of locales)
  test.describe(locale, () => {
    const { homeSections, projects, ui } = content[locale];
    const home = pathOf('home', locale);
    const lang = locale === 'es' ? 'es' : 'en-GB';

    test('presents the projects before the story, with their technologies', async ({
      page,
    }) => {
      await page.goto(home);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        siteIdentity.ownerName,
      );
      await expect(page.locator('main h2')).toHaveText(
        homeSections.slice(1).map((section) => section.heading),
      );
      for (const project of projects) {
        await expect(page.getByText(project.summary)).toBeVisible();
        await expect(
          page.locator(`a[href="${pathOf(project.id, locale)}"]`),
        ).toHaveText(project.title);
        await expect(
          page.locator('#projects').getByText(technologyList(project)),
        ).toBeVisible();
      }
      for (const id of ['projects', 'story', 'contact'])
        await expect(page.locator(`#cover a[href="#${id}"]`)).toBeVisible();
    });

    test('reaches each contact destination in two actions', async ({
      page,
    }) => {
      await page.goto(home);
      await page.getByRole('link', { name: ui.goContact }).click();
      await expect(page).toHaveURL(/#contact$/);
      for (const contact of contactLinks(siteIdentity, ui.email))
        await expect(
          page.locator('#contact').getByRole('link', { name: contact.label }),
        ).toHaveAttribute('href', contact.href);
      await expect(page.getByRole('link', { name: ui.email })).toHaveCount(0);
    });

    test('works by keyboard: skip link first, visible focus and no trap', async ({
      page,
    }) => {
      await page.goto(home);
      const links = page.locator('a[href]:visible, summary');
      const total = await links.count();
      for (let index = 0; index < total; index += 1) {
        await page.keyboard.press('Tab');
        await expect(links.nth(index)).toBeFocused();
        await expect(links.nth(index)).not.toHaveCSS('outline-style', 'none');
        if (index === 0)
          await expect(links.first()).toHaveText(ui.skipToContent);
      }
    });

    test('fits the viewport, also with 200% text', async ({ page }) => {
      await page.goto(home);
      for (const size of ['100%', '200%']) {
        await page.evaluate((value) => {
          document.documentElement.style.fontSize = value;
        }, size);
        expect(
          await page.evaluate(
            () => document.documentElement.scrollWidth <= innerWidth,
          ),
        ).toBe(true);
      }
    });

    test.describe('without scripts', () => {
      test.use({ javaScriptEnabled: false });
      test('keeps every text and link', async ({ page }) => {
        await page.goto(home);
        await expect(page.locator('main h2')).toHaveCount(5);
        await expect(
          page.getByRole('link', { name: 'LinkedIn' }),
        ).toBeVisible();
      });
    });

    test('needs no script, motion or other site', async ({ page }) => {
      const external: string[] = [];
      page.on('request', (request) => {
        if (!request.url().startsWith('http://127.0.0.1'))
          external.push(request.url());
      });
      await page.goto(home);
      await expect(
        page.locator('script:not([type="application/ld+json"])'),
      ).toHaveCount(0);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(
        0,
      );
      expect(external).toEqual([]);
    });

    test('skips the header without making the content focusable', async ({
      page,
    }) => {
      await page.goto(pathOf('maps', locale));
      await expect(page.locator('main')).not.toHaveAttribute('tabindex');
      await page.keyboard.press('Tab');
      await page.keyboard.press('Enter');
      await page.keyboard.press('Tab');
      await expect(page.locator('main a').first()).toBeFocused();
    });
  });
