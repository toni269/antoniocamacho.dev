import { expect, test } from '@playwright/test';
import { projects } from '../../src/content/projects';
import { ui } from '../../src/content/ui';

for (const project of projects) {
  const path = `/proyectos/${project.slug}`;

  test(`${path} tells the team work and the own work apart`, async ({
    page,
  }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    expect(response?.request().redirectedFrom()).toBeNull();
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      project.title,
    );
    await expect(page.locator('main h2')).toHaveText(
      project.parts.map((part) => part.label),
    );
    for (const part of project.parts) {
      await expect(page.getByText(part.text)).toBeVisible();
      for (const item of part.list ?? [])
        await expect(page.getByText(item)).toBeVisible();
    }
    await expect(page.getByText(project.technologies)).toBeVisible();
  });

  test(`${path} leads home, to contact and to the other projects`, async ({
    page,
  }) => {
    await page.goto(path);
    await expect(page.getByRole('link', { name: ui.backHome })).toHaveAttribute(
      'href',
      '/',
    );
    for (const other of projects.filter((p) => p !== project))
      await expect(
        page.getByRole('link', { name: other.title }),
      ).toHaveAttribute('href', `/proyectos/${other.slug}`);
    await page.getByRole('link', { name: ui.goContact }).click();
    await expect(page).toHaveURL(/\/#contacto$/);
    await expect(page.getByRole('link', { name: 'LinkedIn' })).toBeVisible();
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= innerWidth,
      ),
    ).toBe(true);
  });
}

test.describe('without scripts', () => {
  test.use({ javaScriptEnabled: false });
  test('a project page is complete', async ({ page }) => {
    await page.goto('/proyectos/mapas');
    await expect(page.locator('main h2')).toHaveCount(
      projects[0]!.parts.length,
    );
  });
});
