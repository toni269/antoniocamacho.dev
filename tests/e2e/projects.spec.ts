import { expect, test } from '@playwright/test';
import { content, technologyList } from '../../src/content';
import { locales, pathOf } from '../../src/lib/routes';

for (const locale of locales) {
  const { projects, ui } = content[locale];
  const home = pathOf('home', locale);

  for (const project of projects) {
    const path = pathOf(project.id, locale);

    test(`${path} tells the team work and the own work apart`, async ({
      page,
    }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      expect(response?.request().redirectedFrom()).toBeNull();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        project.title,
      );
      // The challenge opens the page; the rest reads in the order of the text.
      const lead = project.parts.find((part) => part.kind === 'challenge');
      const rest = project.parts.filter((part) => part !== lead);
      await expect(page.locator('main h2')).toHaveText(
        rest.map((part) => part.label),
      );
      await expect(page.locator('main .lead')).toHaveText(
        lead?.text ?? project.summary,
      );
      for (const part of rest) {
        await expect(page.getByText(part.text)).toBeVisible();
        for (const item of part.list ?? [])
          await expect(page.getByText(item)).toBeVisible();
      }
      await expect(page.getByText(technologyList(project))).toBeVisible();
    });

    test(`${path} leads home, to contact and to the other projects`, async ({
      page,
    }) => {
      await page.goto(path);
      await expect(
        page.getByRole('link', { name: ui.backHome }),
      ).toHaveAttribute('href', home);
      for (const other of projects.filter((p) => p !== project))
        await expect(
          page.getByRole('link', { name: other.title }),
        ).toHaveAttribute('href', pathOf(other.id, locale));
      await page.getByRole('link', { name: ui.goContact }).click();
      await expect(page).toHaveURL(/#contact$/);
      await expect(page.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= innerWidth,
        ),
      ).toBe(true);
    });
  }

  test.describe(`without scripts (${locale})`, () => {
    test.use({ javaScriptEnabled: false });
    test('a project page is complete', async ({ page }) => {
      await page.goto(pathOf('maps', locale));
      await expect(page.locator('main h2')).toHaveCount(
        projects[0]!.parts.length - 1,
      );
    });
  });
}
