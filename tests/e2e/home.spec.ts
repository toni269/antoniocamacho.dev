import { expect, test } from '@playwright/test';
import { content, technologyLine } from '../../src/content';
import { contactLinks, siteIdentity } from '../../src/content/site';
import { locales, pathOf } from '../../src/lib/routes';
import { followMenu } from '../helpers/menu';

for (const locale of locales)
  test.describe(locale, () => {
    const { homeSections, projects, ui } = content[locale];
    const home = pathOf('home', locale);
    const lang = locale === 'es' ? 'es' : 'en-GB';

    test('reads in the approved order, with every part on show', async ({
      page,
    }) => {
      await page.goto(home);
      await expect(page.locator('html')).toHaveAttribute('lang', lang);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        homeSections[0]!.heading,
      );
      expect(
        await page
          .locator('main > section')
          .evaluateAll((sections) => sections.map((section) => section.id)),
      ).toEqual(homeSections.map((section) => section.id));
      await expect(page.locator('main h2')).toHaveText(
        homeSections.slice(1).map((section) => section.heading),
      );
      await expect(page.locator('#projects article')).toHaveCount(3);
      for (const project of projects) {
        const article = page.locator('#projects article', {
          hasText: project.title,
        });
        await expect(
          article.locator(`a[href="${pathOf(project.id, locale)}"]`),
        ).toHaveText(project.title);
        for (const text of [
          project.summary,
          project.done,
          technologyLine(project),
        ])
          await expect(article.getByText(text, { exact: true })).toBeVisible();
      }
      await expect(page.locator('details, .note')).toHaveCount(0);
      for (const block of homeSections.flatMap((section) => section.blocks)) {
        if (block.type === 'list')
          for (const item of block.items)
            await expect(
              page.locator('#more li', { hasText: item }),
            ).toBeVisible();
        if (block.type === 'own-project') {
          await expect(
            page
              .locator('#own article')
              .getByRole('link', { name: block.title }),
          ).toHaveAttribute('href', block.href);
          await expect(page.getByText(block.text)).toBeVisible();
          await expect(page.getByText(block.technologies)).toBeVisible();
        }
        if (block.type === 'dates') {
          await expect(page.locator('#story dl dt')).toHaveText(
            block.entries.map(({ period }) => period),
          );
          await expect(page.locator('#story dl dd')).toHaveText(
            block.entries.map(({ role }) => role),
          );
        }
      }
      for (const id of ['projects', 'contact'])
        await expect(page.locator(`#cover a[href="#${id}"]`)).toBeVisible();
    });

    test('reaches each contact destination in two actions', async ({
      page,
    }) => {
      await page.goto(home);
      await followMenu(page, ui.nav.contact);
      await expect(page).toHaveURL(/#contact$/);
      for (const contact of contactLinks(siteIdentity, ui.email))
        await expect(
          page.locator(`#contact a[href="${contact.href}"]`),
        ).toBeVisible();
    });

    test('offers the address as a link that reads as itself', async ({
      page,
    }) => {
      await page.goto(home);
      await expect(
        page
          .locator('#contact')
          .getByRole('link', { name: siteIdentity.email }),
      ).toHaveAttribute('href', `mailto:${siteIdentity.email}`);
    });

    test('copies the address and says so only when it did', async ({
      page,
      context,
    }) => {
      await context.grantPermissions(['clipboard-read', 'clipboard-write']);
      await page.goto(home);
      const status = page.locator('#contact [role="status"]');
      await expect(status).toBeEmpty();
      await page.getByRole('button', { name: ui.copyEmail }).click();
      await expect(status).toHaveText(ui.copied);
      expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
        siteIdentity.email,
      );
    });

    test('announces nothing when copying fails', async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', {
          value: { writeText: () => Promise.reject(new Error('denied')) },
        });
      });
      await page.goto(home);
      await page.getByRole('button', { name: ui.copyEmail }).click();
      await page.waitForTimeout(200);
      await expect(page.locator('#contact [role="status"]')).toBeEmpty();
      await expect(
        page.getByRole('link', { name: siteIdentity.email }),
      ).toBeVisible();
    });

    test('shows no copy button where it cannot copy', async ({ page }) => {
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', { value: undefined });
      });
      await page.goto(home);
      await expect(
        page.getByRole('link', { name: siteIdentity.email }),
      ).toBeVisible();
      await expect(
        page.getByRole('button', { name: ui.copyEmail }),
      ).toHaveCount(0);
    });

    test('works by keyboard: skip link first, visible focus and no trap', async ({
      page,
    }) => {
      await page.goto(home);
      const links = page.locator('a[href]:visible, button:visible');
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
        await expect(page.locator('main h2')).toHaveCount(
          homeSections.length - 1,
        );
        await expect(
          page.getByRole('link', { name: 'LinkedIn' }),
        ).toBeVisible();
        await expect(
          page.getByRole('link', { name: siteIdentity.email }),
        ).toBeVisible();
        await expect(
          page.getByRole('button', { name: ui.copyEmail }),
        ).toHaveCount(0);
      });
    });

    test('needs no motion or other site to be read', async ({ page }) => {
      const external: string[] = [];
      page.on('request', (request) => {
        if (!request.url().startsWith('http://127.0.0.1'))
          external.push(request.url());
      });
      await page.goto(home);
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
