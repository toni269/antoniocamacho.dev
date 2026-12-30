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

const node = (path: Parameters<typeof buildStructuredData>[2], type: string) =>
  buildStructuredData(identity, 'es', path)['@graph'].find(
    (candidate) => candidate['@type'] === type,
  )!;

const types = (path: Parameters<typeof buildStructuredData>[2]) =>
  buildStructuredData(identity, 'es', path)['@graph'].map((n) => n['@type']);

it('describes the home page as the profile of one person', () => {
  expect(types('home')).toEqual(['WebSite', 'ProfilePage', 'Person']);
  expect(node('home', 'WebSite')).toMatchObject({
    inLanguage: ['en-GB', 'es-ES'],
    publisher: { '@id': 'https://example.com/#person' },
  });
  expect(node('home', 'WebSite')).not.toHaveProperty('description');
  expect(node('home', 'ProfilePage')).toMatchObject({
    mainEntity: { '@id': 'https://example.com/#person' },
    isPartOf: { '@id': 'https://example.com/#website' },
  });
  expect(node('home', 'Person')).toMatchObject({
    name: identity.ownerName,
    url: 'https://example.com/es',
    jobTitle: 'Desarrollador frontend',
    homeLocation: { address: { addressLocality: 'Elche' } },
    alumniOf: { '@type': 'CollegeOrUniversity' },
    sameAs: [identity.linkedInUrl, identity.githubUrl],
  });
  expect(node('home', 'Person').knowsAbout).toContain('Accesibilidad web');
});

it('describes a project as a work by that person, under the home page', () => {
  const path = 'maps';
  expect(types(path)).toEqual(['CreativeWork', 'BreadcrumbList', 'Person']);
  expect(node(path, 'CreativeWork')).toMatchObject({
    url: 'https://example.com/es/proyectos/mapas',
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
    { position: 1, name: 'Inicio', item: 'https://example.com/es' },
    { position: 2, item: 'https://example.com/es/proyectos/mapas' },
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
    'es',
    'home',
  );
  const serialized = serializeStructuredData(graph);
  expect(serialized).not.toContain('<');
  expect(JSON.parse(serialized)).toEqual(graph);
});

it('rejects malformed or executable identity URLs', () => {
  expect(() =>
    buildStructuredData({ ...identity, siteUrl: 'not a URL' }, 'es'),
  ).toThrow();
  expect(() =>
    buildStructuredData(
      { ...identity, linkedInUrl: 'javascript:alert(1)' },
      'es',
    ),
  ).toThrow();
});

it('describes each language of a page as a translation of the other', () => {
  const inEnglish = buildStructuredData(identity, 'en', 'maps')['@graph'][0]!;
  const inSpanish = node('maps', 'CreativeWork');
  const ids = {
    en: 'https://example.com/projects/maps#work',
    es: 'https://example.com/es/proyectos/mapas#work',
  };
  expect(inEnglish).toMatchObject({
    '@id': ids.en,
    inLanguage: 'en-GB',
    name: 'Mapbox to MapTiler migration',
    translationOfWork: { '@id': ids.es },
  });
  expect(inEnglish).not.toHaveProperty('workTranslation');
  expect(inSpanish).toMatchObject({
    '@id': ids.es,
    workTranslation: { '@id': ids.en },
  });
  expect(inSpanish).not.toHaveProperty('translationOfWork');
});

it('keeps one person and one website, with a profile page per home', () => {
  const graph = (locale: 'en' | 'es') =>
    buildStructuredData(identity, locale, 'home')['@graph'];
  const [inEnglish, inSpanish] = [graph('en'), graph('es')];
  expect(inEnglish[0]).toEqual(inSpanish[0]);
  expect(inEnglish[2]!['@id']).toBe(inSpanish[2]!['@id']);
  expect([inEnglish[1]!['@id'], inSpanish[1]!['@id']]).toEqual([
    'https://example.com/#profilepage',
    'https://example.com/es#profilepage',
  ]);
  expect(inEnglish[2]).toMatchObject({ jobTitle: 'Frontend developer' });
});
