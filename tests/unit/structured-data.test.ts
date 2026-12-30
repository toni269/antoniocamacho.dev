import { expect, it } from 'vitest';
import {
  buildStructuredData,
  serializeStructuredData,
} from '../../src/lib/structured-data';

const identity = {
  siteName: 'Example portfolio',
  siteUrl: 'https://example.com/',
  ownerName: 'Example Owner',
  linkedInUrl: 'https://www.linkedin.com/in/example/',
  githubUrl: 'https://github.com/example',
};

const node = (path: Parameters<typeof buildStructuredData>[1], type: string) =>
  buildStructuredData(identity, path)['@graph'].find(
    (candidate) => candidate['@type'] === type,
  )!;

const types = (path: Parameters<typeof buildStructuredData>[1]) =>
  buildStructuredData(identity, path)['@graph'].map((n) => n['@type']);

it('describes the home page as the profile of one person', () => {
  expect(types('/')).toEqual(['WebSite', 'ProfilePage', 'Person']);
  expect(node('/', 'WebSite')).toMatchObject({
    inLanguage: 'es-ES',
    publisher: { '@id': 'https://example.com/#person' },
  });
  expect(node('/', 'ProfilePage')).toMatchObject({
    mainEntity: { '@id': 'https://example.com/#person' },
    isPartOf: { '@id': 'https://example.com/#website' },
  });
  expect(node('/', 'Person')).toMatchObject({
    name: identity.ownerName,
    url: identity.siteUrl,
    jobTitle: 'Desarrollador frontend',
    homeLocation: { address: { addressLocality: 'Elche' } },
    alumniOf: { '@type': 'CollegeOrUniversity' },
    sameAs: [identity.linkedInUrl, identity.githubUrl],
  });
  expect(node('/', 'Person').knowsAbout).toContain('Accesibilidad web');
});

it('describes a project as a work by that person, under the home page', () => {
  const path = '/proyectos/mapas';
  expect(types(path)).toEqual(['CreativeWork', 'BreadcrumbList', 'Person']);
  expect(node(path, 'CreativeWork')).toMatchObject({
    url: 'https://example.com/proyectos/mapas',
    name: 'Migración de Mapbox a MapTiler',
    headline: 'Cambiar todos los mapas en un mes',
    author: { '@id': 'https://example.com/#person' },
  });
  const about = node(path, 'CreativeWork').about;
  expect(about).toEqual(
    expect.arrayContaining(['Mapbox', 'MapTiler', 'geocodificación']),
  );
  expect(about).not.toContain('migración de Mapbox a MapTiler');
  expect(node(path, 'BreadcrumbList').itemListElement).toMatchObject([
    { position: 1, name: 'Inicio', item: identity.siteUrl },
    { position: 2, item: 'https://example.com/proyectos/mapas' },
  ]);
  expect(Object.keys(node(path, 'Person')).sort()).toEqual([
    '@id',
    '@type',
    'name',
    'url',
  ]);
});

it('claims no profile on a page that is not indexed', () => {
  expect(types(undefined)).toEqual(['WebSite', 'Person']);
  expect(node(undefined, 'Person')).not.toHaveProperty('knowsAbout');
});

it('keeps fork text round-trippable without permitting script termination', () => {
  const graph = buildStructuredData(
    { ...identity, ownerName: '</script><script>alert(1)</script>' },
    '/',
  );
  const serialized = serializeStructuredData(graph);
  expect(serialized).not.toContain('<');
  expect(JSON.parse(serialized)).toEqual(graph);
});

it('rejects malformed or executable identity URLs', () => {
  expect(() =>
    buildStructuredData({ ...identity, siteUrl: 'not a URL' }),
  ).toThrow();
  expect(() =>
    buildStructuredData({ ...identity, linkedInUrl: 'javascript:alert(1)' }),
  ).toThrow();
});
