import { expect, it } from 'vitest';
import { siteIdentity } from '../../src/content/site';
import {
  buildStructuredData,
  serializeStructuredData,
} from '../../src/lib/structured-data';

it('uses one replaceable public identity for website, owner and profiles', () => {
  const parsed = JSON.parse(
    serializeStructuredData(buildStructuredData(siteIdentity, 'es', 'home')),
  );
  const [website, , person] = parsed['@graph'];
  expect(website.name).toBe(siteIdentity.siteName);
  expect(website.url).toBe(siteIdentity.siteUrl);
  expect(website.publisher['@id']).toBe(person['@id']);
  expect(person.name).toBe(siteIdentity.ownerName);
  expect(person.sameAs).toEqual([
    siteIdentity.linkedInUrl,
    siteIdentity.githubUrl,
  ]);
  // Only confirmed public facts: no email, telephone or employer.
  expect(Object.keys(person).sort()).toEqual([
    '@id',
    '@type',
    'alumniOf',
    'description',
    'homeLocation',
    'jobTitle',
    'knowsAbout',
    'name',
    'sameAs',
    'url',
  ]);
});
