import { expect, it } from 'vitest';
import { pageMeta } from '../../src/lib/page-meta';

const paths = [
  '/',
  '/proyectos/mapas',
  '/proyectos/galeria',
  '/proyectos/tienda',
] as const;

it('gives every page its own title and description', () => {
  const metas = paths.map(pageMeta);
  expect(new Set(metas.map((m) => m.title)).size).toBe(4);
  expect(new Set(metas.map((m) => m.description)).size).toBe(4);
  for (const meta of metas)
    expect(meta.title).toContain('Antonio Camacho Mira');
});

it('builds absolute page and share image addresses', () => {
  expect(paths.map((path) => pageMeta(path).canonical)).toEqual(
    paths.map((path) => `https://antoniocamacho.dev${path}`),
  );
  expect(paths.map((path) => pageMeta(path).image)).toEqual(
    ['home', 'mapas', 'galeria', 'tienda'].map(
      (name) => `https://antoniocamacho.dev/og/${name}.png`,
    ),
  );
});
