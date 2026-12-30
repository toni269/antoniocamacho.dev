import { content } from '../content';
import { languages } from './page-meta';
import {
  locales,
  otherLocale,
  pathOf,
  type Locale,
  type PageId,
} from './routes';

/** Replaceable public identity; no private CV fields belong in the published graph. */
export interface SiteIdentity {
  siteName: string;
  siteUrl: string;
  ownerName: string;
  linkedInUrl: string;
  githubUrl: string;
}
/** A Schema.org node; its properties depend on the type. */
type Node = { '@type': string; [property: string]: unknown };

/**
 * The graph of one page: a profile on the home page, a work on a project page, and only the
 * website and owner on a page that is not indexed. Rejects non-HTTPS public URLs.
 */
export function buildStructuredData(
  identity: SiteIdentity,
  locale: Locale,
  id?: PageId,
) {
  const profiles = [identity.linkedInUrl, identity.githubUrl];
  for (const value of [identity.siteUrl, ...profiles]) {
    if (new URL(value).protocol !== 'https:')
      throw new Error('Public identity URLs must use HTTPS');
  }
  const personId = `${identity.siteUrl}#person`;
  const person: Node = {
    '@type': 'Person',
    '@id': personId,
    name: identity.ownerName,
  };
  const website: Node = {
    '@type': 'WebSite',
    '@id': `${identity.siteUrl}#website`,
    name: identity.siteName,
    url: identity.siteUrl,
    inLanguage: locales.map((each) => languages[each].schema),
    publisher: { '@id': personId },
  };
  const graph = (...nodes: Node[]) => ({
    '@context': 'https://schema.org',
    '@graph': nodes,
  });
  if (!id) return graph(website, { ...person, url: identity.siteUrl });
  const { keywords, pages, profile, projects, ui } = content[locale];
  const page = pages[id];
  const address = (target: PageId) =>
    new URL(pathOf(target, locale), identity.siteUrl).href;
  const url = address(id);
  const inLanguage = languages[locale].schema;

  if (id === 'home')
    return graph(
      website,
      {
        '@type': 'ProfilePage',
        '@id': `${url}#profilepage`,
        url,
        name: page.title,
        inLanguage,
        isPartOf: { '@id': website['@id'] },
        mainEntity: { '@id': personId },
      },
      {
        ...person,
        url,
        jobTitle: profile.jobTitle,
        description: page.description,
        homeLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: profile.location.locality,
            addressRegion: profile.location.region,
            addressCountry: profile.location.country,
          },
        },
        alumniOf: {
          '@type': 'CollegeOrUniversity',
          name: profile.university,
        },
        knowsAbout: profile.knowsAbout,
        sameAs: profiles,
      },
    );

  const project = projects.find((p) => p.id === id)!;
  return graph(
    {
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      url,
      name: project.topic,
      headline: project.title,
      description: page.description,
      inLanguage,
      author: { '@id': personId },
      // The Spanish page is the translation of the English one.
      [locale === 'en' ? 'translationOfWork' : 'workTranslation']: {
        '@id': `${new URL(pathOf(id, otherLocale(locale)), identity.siteUrl).href}#work`,
      },
      // The first keyword is the main term, which the name already says.
      about: [
        ...(project.topicTools ?? []),
        ...keywords[id].slice(1).map(({ term }) => term),
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        [ui.home, address('home')],
        [project.topic, url],
      ].map(([name, item], index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name,
        item,
      })),
    },
    { ...person, url: identity.siteUrl },
  );
}
/** JSON remains parseable while user-provided text cannot close its HTML script container. */
export function serializeStructuredData(graph: unknown): string {
  return JSON.stringify(graph).replaceAll('<', '\\u003c');
}
