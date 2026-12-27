import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { GET } from '../../src/pages/sitemap.xml';

it('lists exactly the four indexable pages', async () => {
  const response = GET();
  expect(response.headers.get('content-type')).toContain('xml');
  const listed = [...(await response.text()).matchAll(/<loc>(.*?)<\/loc>/g)];
  expect(listed.map((match) => match[1])).toEqual(
    ['/', '/proyectos/mapas', '/proyectos/galeria', '/proyectos/tienda'].map(
      (path) => `https://antoniocamacho.dev${path}`,
    ),
  );
});

it('lets robots crawl and points them to the sitemap', () => {
  const robots = readFileSync('public/robots.txt', 'utf8');
  expect(robots).toContain('Allow: /');
  expect(robots).toContain('Sitemap: https://antoniocamacho.dev/sitemap.xml');
});
