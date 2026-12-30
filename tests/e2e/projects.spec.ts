import { expect, test } from '@playwright/test';
import { content, technologyLine } from '../../src/content';
import { siteIdentity } from '../../src/content/site';
import { locales, pathOf } from '../../src/lib/routes';
import { followMenu } from '../helpers/menu';

for (const locale of locales) {
  const { projects, ui } = content[locale];
  const home = pathOf('home', locale);

  for (const project of projects) {
    const path = pathOf(project.id, locale);

    test(`${path} follows the project template`, async ({ page }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      expect(response?.request().redirectedFrom()).toBeNull();
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(
        project.title,
      );
      await expect(page.locator('main .lead')).toHaveText(project.intro);
      const demonstration =
        project.id === 'gallery'
          ? content[locale].demos.gallery.heading
          : content[locale].demos.shop.heading;
      await expect(page.locator('main h2')).toHaveText([
        ...(project.built ? [project.built.heading] : [demonstration]),
        project.decisions.heading,
        ...project.closing.map(({ heading }) => heading.replace(/\.$/, '')),
      ]);
      await expect(page.locator('main h3')).toHaveText(
        project.decisions.items.map(({ heading }) =>
          heading.replace(/\.$/, ''),
        ),
      );
      for (const text of [
        ...(project.built?.paragraphs ?? []),
        ...[...project.decisions.items, ...project.closing].map((i) => i.text),
        technologyLine(project),
      ])
        await expect(page.getByText(text, { exact: true })).toBeVisible();
      if (project.built) {
        const { diagram } = project.built;
        const figure = page.getByRole('group', { name: diagram.label });
        for (const level of diagram.levels) {
          await expect(figure.getByText(level.heading)).toBeVisible();
          await expect(
            figure.getByRole('list', { name: level.heading }).locator('li'),
          ).toHaveText(level.boxes);
        }
      }
    });

    test(`${path} leads home, to contact and to the next project`, async ({
      page,
    }) => {
      await page.goto(path);
      await expect(
        page.locator('header').getByText(siteIdentity.ownerName),
      ).toHaveAttribute('href', home);
      const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
      const title = next.title.charAt(0).toLowerCase() + next.title.slice(1);
      await expect(
        page.getByRole('link', { name: `${ui.nextProject} ${title}` }),
      ).toHaveAttribute('href', pathOf(next.id, locale));
      await followMenu(page, ui.nav.contact);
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
      await expect(page.locator('main h2')).toHaveCount(4);
      await expect(
        page.getByRole('group', { name: projects[0]!.built!.diagram.label }),
      ).toBeVisible();
    });
  });
}
