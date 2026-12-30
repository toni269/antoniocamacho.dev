import { expect, test, type Page } from '@playwright/test';
import { content } from '../../src/content';
import { locales, pathOf } from '../../src/lib/routes';

/** Where the next section starts: it must not move when a demonstration changes. */
const after = (page: Page) =>
  page.locator('#more').evaluate((node) => (node as HTMLElement).offsetTop);
const demo = (page: Page, id: string) => page.locator(`[data-demo="${id}"]`);

for (const locale of locales) {
  const { demos } = content[locale];
  const home = pathOf('home', locale);
  const { maps, gallery, shop } = demos;
  const caption = (kind: number, at: number) =>
    `${gallery.names[at]}, ${gallery.kinds[kind]}`;
  test.describe(`demonstrations (${locale})`, () => {
    test('shows the code of each page before and after', async ({ page }) => {
      await page.goto(home);
      const box = demo(page, 'maps');
      const before = box.getByRole('button', { name: maps.before });
      await expect(before).toHaveAttribute('aria-pressed', 'true');
      await expect(
        box.getByText(maps.ownCode).filter({ visible: true }),
      ).toHaveCount(4);
      await expect(box.locator('[aria-live]')).toHaveText(maps.beforeNote);
      const top = await after(page);
      await box.getByRole('button', { name: maps.after }).press('Enter');
      await expect(before).toHaveAttribute('aria-pressed', 'false');
      await expect(box.getByText(maps.service)).toBeVisible();
      await expect(
        box.getByText(maps.ownCode).filter({ visible: true }),
      ).toHaveCount(0);
      await expect(box.locator('[aria-live]')).toHaveText(maps.afterNote);
      expect(await after(page)).toBe(top);
    });

    test('keeps the large view and its thumbnail together', async ({
      page,
    }) => {
      await page.goto(home);
      const box = demo(page, 'gallery');
      const view = box.locator('[aria-live]');
      const current = box.locator('[aria-current="true"]');
      await expect(view).toHaveText(caption(0, 0));
      const top = await after(page);
      await box.getByRole('button', { name: gallery.previous }).press('Enter');
      await expect(view).toHaveText(caption(2, 4));
      await expect(current).toHaveAccessibleName(gallery.names[4]!);
      await box.getByRole('button', { name: gallery.next }).press('Enter');
      await expect(view).toHaveText(caption(0, 0));
      await box.getByRole('button', { name: gallery.names[3]! }).press('Enter');
      await expect(view).toHaveText(caption(1, 3));
      await expect(current).toHaveCount(1);
      await expect(box.locator('.viewer svg.drawing:visible')).toHaveCount(1);
      expect(await after(page)).toBe(top);
    });

    test('keeps the brand block second whatever the filter', async ({
      page,
    }) => {
      await page.goto(home);
      const box = demo(page, 'shop');
      const cells = box.locator('li').filter({ visible: true });
      const count = (value: number) =>
        shop.count.replace('{count}', String(value));
      await expect(cells).toHaveCount(7);
      await expect(box.locator('[aria-live]')).toHaveText(count(6));
      const top = await after(page);
      for (const [index, total] of [
        [1, 3],
        [2, 3],
        [0, 6],
      ] as const) {
        const filter = box.getByRole('button', { name: shop.filters[index] });
        await filter.press('Enter');
        await expect(filter).toHaveAttribute('aria-pressed', 'true');
        await expect(cells).toHaveCount(total + 1);
        await expect(cells.nth(1)).toHaveText(shop.brand);
        await expect(box.locator('[aria-live]')).toHaveText(count(total));
        expect(await after(page)).toBe(top);
      }
    });

    test('moves nothing by itself', async ({ page }) => {
      await page.goto(home);
      await page.waitForTimeout(500);
      expect(await page.evaluate(() => document.getAnimations().length)).toBe(
        0,
      );
    });

    test.describe('without scripts', () => {
      test.use({ javaScriptEnabled: false });
      test('shows the first state and no dead button', async ({ page }) => {
        await page.goto(home);
        await expect(page.getByText(demos.intro)).toBeVisible();
        await expect(page.locator('[data-demo] button:visible')).toHaveCount(0);
        await expect(demo(page, 'maps')).toContainText(maps.beforeNote);
        await expect(demo(page, 'gallery')).toContainText(caption(0, 0));
        await expect(demo(page, 'shop')).toContainText(shop.brand);
      });
    });
  });
}

for (const locale of locales) {
  const { demos } = content[locale];
  const { gallery, shop } = demos;
  const count = (value: number) => shop.note.replace('{count}', String(value));

  test.describe(`demonstrations on their own pages (${locale})`, () => {
    test('the album shows the same picture as carousel and as grid', async ({
      page,
    }) => {
      await page.goto(pathOf('gallery', locale));
      const box = demo(page, 'gallery');
      const status = box.locator('[data-note]');
      const note = (at: number) =>
        gallery.note.replace('{pos}', String(at)).replace('{total}', '5');
      await expect(status).toHaveText(note(1));
      await box.getByRole('button', { name: gallery.views[1] }).press('Enter');
      await expect(box.locator('.viewer')).toBeHidden();
      await box
        .getByRole('button', {
          name: gallery.open.replace('{name}', gallery.names[2]!),
        })
        .press('Enter');
      await expect(box.locator('.viewer [data-caption]')).toHaveText(
        `${gallery.names[2]}, ${gallery.kinds[0]}`,
      );
      await expect(status).toHaveText(note(3));
      await expect(
        box.getByRole('button', { name: gallery.views[0] }),
      ).toHaveAttribute('aria-pressed', 'true');
    });

    test('changing between carousel and grid moves nothing below', async ({
      page,
    }) => {
      await page.goto(pathOf('gallery', locale));
      const top = () =>
        page
          .locator('.decisions')
          .evaluate((node) => (node as HTMLElement).offsetTop);
      const before = await top();
      const box = demo(page, 'gallery');
      await box.getByRole('button', { name: gallery.views[1] }).press('Enter');
      expect(await top()).toBe(before);
    });

    test('the shop keeps the brand block second through every control', async ({
      page,
    }) => {
      await page.goto(pathOf('shop', locale));
      const box = demo(page, 'shop');
      const cells = box.locator('li:visible');
      const play = box.getByRole('button', { name: shop.play });
      await expect(play).toBeHidden();
      await box.getByRole('button', { name: shop.media[1] }).press('Enter');
      await play.press('Enter');
      await expect(box.getByRole('button', { name: shop.pause })).toBeVisible();
      await expect
        .poll(async () =>
          Number(
            await box.getByRole('progressbar').getAttribute('aria-valuenow'),
          ),
        )
        .toBeGreaterThan(0);
      await box.getByRole('button', { name: shop.filters[2] }).press('Enter');
      await expect(cells).toHaveCount(4);
      await expect(cells.nth(1)).toContainText(shop.brand);
      await expect(box.locator('[data-note]')).toHaveText(count(3));
      await box.getByRole('button', { name: 'Português' }).press('Enter');
      await expect(cells.nth(1)).toContainText('Conteúdo da marca');
      await expect(box.locator('ul')).toHaveAttribute('lang', 'pt-BR');
      await expect(box.locator('li:visible').first()).toContainText(
        'Bolsa pequena',
      );
    });

    test.describe('without scripts', () => {
      test.use({ javaScriptEnabled: false });
      for (const id of ['gallery', 'shop'] as const)
        test(`the ${id} page shows the first state and no dead button`, async ({
          page,
        }) => {
          await page.goto(pathOf(id, locale));
          await expect(demo(page, id)).toBeVisible();
          await expect(page.locator('[data-demo] button:visible')).toHaveCount(
            0,
          );
        });
    });
  });
}
