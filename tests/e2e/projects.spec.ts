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
    // The challenge opens the page; the own work comes right after it.
    const lead = project.parts.find((part) => part.label === 'El reto.');
    const rest = project.parts.filter((part) => part !== lead);
    await expect(page.locator('main h2')).toHaveText(
      [
        ...rest.filter((part) => part.kind === 'own'),
        ...rest.filter((part) => part.kind !== 'own'),
      ].map((part) => part.label),
    );
    await expect(page.locator('main .lead')).toHaveText(
      lead?.text ?? project.summary,
    );
    for (const part of rest) {
      await expect(page.getByText(part.text)).toBeVisible();
      for (const item of part.list ?? [])
        await expect(page.getByText(item)).toBeVisible();
    }
    await expect(
      page.getByText(project.technologies.split(': ')[1]!),
    ).toBeVisible();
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
      projects[0]!.parts.length - 1,
    );
  });
});
