import { expect, test } from '@playwright/test';
import {
  locales,
  otherLocale,
  pageIds,
  pathOf,
  type Locale,
} from '../../src/lib/routes';

const lang: Record<Locale, string> = { en: 'en-GB', es: 'es' };

for (const locale of locales)
  for (const id of pageIds) {
    const path = pathOf(id, locale);
    test(`${path} is in its language and offers the other one`, async ({
      page,
    }) => {
      const response = await page.goto(path);
      expect(response?.status()).toBe(200);
      expect(response?.request().redirectedFrom()).toBeNull();
      await expect(page.locator('html')).toHaveAttribute('lang', lang[locale]);
      const other = otherLocale(locale);
      const switcher = page.locator('header a[hreflang]');
      await expect(switcher).toHaveText(other === 'en' ? 'English' : 'Español');
      await expect(switcher).toHaveAttribute('href', pathOf(id, other));
      await expect(switcher).toHaveAttribute('hreflang', other);
      await expect(switcher).toHaveAttribute('lang', lang[other]);
      await expect(switcher).toBeInViewport();
      // Every other internal link stays in the language.
      const addresses = await page
        .locator('a[href^="/"]:not([hreflang])')
        .evaluateAll((links) =>
          links.map((link) => link.getAttribute('href')!),
        );
      for (const href of addresses)
        expect(href, href).toMatch(
          locale === 'es' ? /^\/es($|[/#])/ : /^\/(?!es($|[/#]))/,
        );
    });
  }

for (const [from, to] of ['mapas', 'galeria', 'tienda'].map((name) => [
  `/proyectos/${name}`,
  `/es/proyectos/${name}`,
]))
  test(`${from} leads to its new address`, async ({ request }) => {
    for (const address of [from!, `${from}/`]) {
      const response = await request.get(address, { maxRedirects: 0 });
      expect(response.status()).toBe(301);
      expect(response.headers()['location']).toBe(to);
    }
  });

for (const [old, now] of [
  ['home', 'home'],
  ['mapas', 'maps'],
  ['galeria', 'gallery'],
  ['tienda', 'shop'],
])
  test(`the old ${old} share image leads to the Spanish one`, async ({
    request,
  }) => {
    const response = await request.get(`/og/${old}.png`, { maxRedirects: 0 });
    expect(response.status()).toBe(301);
    expect(response.headers()['location']).toBe(`/og/es/${now}.png`);
  });

for (const [path, locale, heading] of [
  ['/no-such-page', 'en', 'Page not found'],
  ['/es/no-existe', 'es', 'Página no encontrada'],
] as const)
  test(`${path} is explained in its language`, async ({ page }) => {
    const response = await page.goto(path);
    expect(response?.status()).toBe(404);
    await expect(page.locator('html')).toHaveAttribute('lang', lang[locale]);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
    await expect(page.locator('header a[hreflang]')).toHaveAttribute(
      'href',
      pathOf('home', otherLocale(locale)),
    );
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      'content',
      'noindex',
    );
  });

test.describe('with a Spanish browser', () => {
  test.use({ locale: 'es-ES' });
  test('stays on the address asked for, without a notice', async ({ page }) => {
    const response = await page.goto('/');
    expect(response?.request().redirectedFrom()).toBeNull();
    await expect(page).toHaveURL(/:\d+\/$/);
    await expect(page.locator('html')).toHaveAttribute('lang', 'en-GB');
    await expect(page.locator('[role="alert"], dialog')).toHaveCount(0);
  });
});

test('marks the passages written in the other language', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('main [lang="es"]')).toHaveText('Miguel Hernández');
  await page.goto('/es/proyectos/mapas');
  await expect(page.locator('main [lang|="en"]')).toHaveText('lazy loading');
});
