import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';
import { content } from '../../src/content';
import { siteIdentity } from '../../src/content/site';
import { locales, pathOf } from '../../src/lib/routes';

const sections = ['projects', 'own', 'work', 'story', 'contact'] as const;
const phone = { width: 390, height: 844 };
const wide = { width: 1280, height: 800 };

const button = (page: Page) => page.locator('header button');
const panel = (page: Page) => page.locator('header nav');
const focused = (page: Page) =>
  page.evaluate(
    () =>
      document.activeElement?.getAttribute('aria-label') ??
      document.activeElement?.textContent?.trim(),
  );
/** Whether assistive technology is told the panel is open. */
async function expanded(page: Page) {
  const session = await page.context().newCDPSession(page);
  const { nodes } = await session.send('Accessibility.getFullAXTree');
  const found = nodes.find(
    (node) => node.role?.value === 'button' && !node.ignored,
  );
  await session.detach();
  return found?.properties?.find((p) => p.name === 'expanded')?.value.value;
}

for (const locale of locales) {
  const { ui } = content[locale];
  const home = pathOf('home', locale);
  const address = locale === 'es' ? '/es/no-existe' : '/no-such-page';
  const names = sections.map((id) => ui.nav[id]);

  for (const path of [home, pathOf('maps', locale), address])
    test(`${path} has each menu link once, leading to the home sections`, async ({
      page,
    }) => {
      await page.goto(path);
      await expect(panel(page)).toHaveCount(1);
      await expect(panel(page).locator('li a')).toHaveText(names);
      await expect(page.locator('header a')).toHaveCount(names.length + 2);
      for (const [index, id] of sections.entries())
        await expect(panel(page).locator('li a').nth(index)).toHaveAttribute(
          'href',
          path === home ? `#${id}` : `${home}#${id}`,
        );
      await expect(
        page.locator('header').getByText(siteIdentity.ownerName),
      ).toHaveAttribute('href', home);
      await expect(page.locator('header a[hreflang]')).toHaveText(
        locale === 'en' ? 'Español' : 'English',
      );
    });

  test.describe(`wide (${locale})`, () => {
    test.use({ viewport: wide });
    // As in the canvas: only the language is in the accent color and underlined.
    test('writes the section links in the text color, not underlined', async ({
      page,
    }) => {
      await page.goto(pathOf('gallery', locale));
      const ink = await page
        .locator('header .name')
        .evaluate((node) => getComputedStyle(node).color);
      const link = panel(page).locator('li a').first();
      await expect(link).toHaveCSS('color', ink);
      await expect(link).toHaveCSS('text-decoration-line', 'none');
      await expect(page.locator('header .language')).not.toHaveCSS(
        'color',
        ink,
      );
    });
    test('shows the links in the header and no button', async ({ page }) => {
      await page.goto(home);
      await expect(button(page)).toBeHidden();
      for (const link of await panel(page).locator('li a').all())
        await expect(link).toBeInViewport();
      const name = page.locator('header').getByText(siteIdentity.ownerName);
      await expect(name).toBeInViewport();
      await expect(page.getByRole('heading', { level: 1 })).toBeInViewport();
      await expect(page.locator('#cover a[href="#projects"]')).toBeInViewport();
      await panel(page).getByText(ui.nav.story).click();
      await expect(page.locator('#story h2')).toBeInViewport();
    });
  });

  test.describe(`phone (${locale})`, () => {
    test.use({ viewport: phone });

    test('shows the name, the years and the button at once', async ({
      page,
    }) => {
      await page.goto(home);
      await expect(
        page.locator('header').getByText(siteIdentity.ownerName),
      ).toBeInViewport();
      await expect(page.getByRole('heading', { level: 1 })).toBeInViewport({
        ratio: 1,
      });
      await expect(button(page)).toBeInViewport();
      const box = (await button(page).boundingBox())!;
      expect(Math.min(box.width, box.height)).toBeGreaterThanOrEqual(44);
      expect((await page.locator('header').boundingBox())!.height).toBeLessThan(
        80,
      );
      await expect(button(page)).toHaveAccessibleName(ui.menu);
    });

    test('opens below the header and closes back to the button', async ({
      page,
    }) => {
      await page.goto(home);
      await expect(panel(page)).toBeHidden();
      expect(await expanded(page)).toBe(false);
      await button(page).focus();
      await page.keyboard.press('Enter');
      await expect(panel(page)).toBeVisible();
      expect(await expanded(page)).toBe(true);
      await page.waitForTimeout(400);
      const header = (await page.locator('header').boundingBox())!;
      const box = (await panel(page).boundingBox())!;
      expect(box.width).toBe(phone.width);
      expect(box.y).toBeGreaterThanOrEqual(header.y + header.height - 1);
      expect(box.y).toBeLessThan(header.y + header.height + 2);
      await page.keyboard.press('Tab');
      expect(await focused(page)).toBe(ui.nav.projects);
      await page.keyboard.press('Escape');
      await expect(panel(page)).toBeHidden();
      expect(await focused(page)).toBe(ui.menu);
      await button(page).click();
      await button(page).click();
      await expect(panel(page)).toBeHidden();
      await button(page).click();
      await page.mouse.click(phone.width / 2, header.y + header.height / 2);
      await expect(panel(page)).toBeHidden();
    });

    test('closes on a link, which shows its section', async ({ page }) => {
      await page.goto(home);
      await button(page).click();
      await panel(page).getByText(ui.nav.work).click();
      await expect(panel(page)).toBeHidden();
      await expect(page).toHaveURL(/#work$/);
      await expect(page.locator('#work h2')).toBeInViewport();
    });

    test('leads from a project page to the home section', async ({ page }) => {
      await page.goto(pathOf('shop', locale));
      await button(page).click();
      await panel(page).getByText(ui.nav.story).click();
      await expect(page).toHaveURL(new RegExp(`${home}#story$`));
      await expect(page.locator('#story h2')).toBeInViewport();
    });

    test('closes when the Tab key leaves it', async ({ page }) => {
      await page.goto(home);
      await button(page).focus();
      await page.keyboard.press('Enter');
      for (let step = 0; step < sections.length; step += 1)
        await page.keyboard.press('Tab');
      await expect(panel(page)).toBeVisible();
      await page.keyboard.press('Tab');
      await expect(panel(page)).toBeHidden();
    });

    test('leaves nothing on top when the screen becomes wide', async ({
      page,
    }) => {
      await page.goto(home);
      await button(page).click();
      await page.setViewportSize(wide);
      await expect(button(page)).toBeHidden();
      await expect(panel(page).locator('li a').first()).toBeInViewport();
      expect(
        await panel(page).evaluate((node) => node.matches(':popover-open')),
      ).toBe(false);
    });

    test('does not stay on screen when scrolling', async ({ page }) => {
      await page.goto(home);
      await page.evaluate(() => scrollTo(0, 1500));
      await expect(page.locator('header')).not.toBeInViewport();
    });

    test('enters with movement only when motion is welcome', async ({
      page,
    }) => {
      const moving = () =>
        button(page)
          .click()
          .then(() => page.evaluate(() => document.getAnimations().length));
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(home);
      expect(await moving()).toBe(0);
      await page.emulateMedia({ reducedMotion: 'no-preference' });
      await page.goto(home);
      expect(await moving()).toBeGreaterThan(0);
    });

    for (const colorScheme of ['light', 'dark'] as const)
      test(`is accessible when open (${colorScheme})`, async ({ page }) => {
        await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
        await page.goto(home);
        await button(page).click();
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(result.violations).toEqual([]);
      });

    test('does not widen the page at 360 px or with 200% text', async ({
      page,
    }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.setViewportSize({ width: 360, height: 800 });
      await page.goto(home);
      await page.evaluate(() => {
        document.documentElement.style.fontSize = '200%';
      });
      await button(page).click();
      await expect(panel(page)).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    });

    test.describe('without scripts', () => {
      test.use({ javaScriptEnabled: false });
      test('keeps the menu links working and the page scrollable', async ({
        page,
      }) => {
        await page.goto(home);
        await button(page).click();
        await expect(page.locator('html')).not.toHaveCSS('overflow', 'hidden');
        await panel(page).getByText(ui.nav.work).click();
        await expect(page).toHaveURL(/#work$/);
        await expect(page.locator('#work h2')).toBeInViewport();
      });
    });
  });
}
