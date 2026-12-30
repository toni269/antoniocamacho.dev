import { expect, it } from 'vitest';
import {
  locales,
  otherLocale,
  pageIds,
  pathOf,
  projectIds,
} from '../../src/lib/routes';

it('gives every page one address in each language', () => {
  expect(locales).toEqual(['en', 'es']);
  expect(pageIds.map((id) => pathOf(id, 'en'))).toEqual([
    '/',
    '/projects/maps',
    '/projects/gallery',
    '/projects/shop',
  ]);
  expect(pageIds.map((id) => pathOf(id, 'es'))).toEqual([
    '/es',
    '/es/proyectos/mapas',
    '/es/proyectos/galeria',
    '/es/proyectos/tienda',
  ]);
});

it('names the projects as the pages that show them', () => {
  expect(projectIds).toEqual(['maps', 'gallery', 'shop']);
  expect(pageIds).toEqual(['home', ...projectIds]);
});

it('pairs each language with the other one', () => {
  expect(locales.map(otherLocale)).toEqual(['es', 'en']);
});
