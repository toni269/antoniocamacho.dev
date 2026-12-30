import { keywords } from '../content/keywords';
import { profile } from '../content/profile';
import { projects } from '../content/projects';
import { pages, type PageMeta } from '../content/ui';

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
  path?: PageMeta['path'],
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
    inLanguage: 'es-ES',
    publisher: { '@id': personId },
  };
  const graph = (...nodes: Node[]) => ({
    '@context': 'https://schema.org',
    '@graph': nodes,
  });
  const page = pages.find((candidate) => candidate.path === path);
  if (!page) return graph(website, { ...person, url: identity.siteUrl });
  const url = new URL(page.path, identity.siteUrl).href;

  if (page.path === '/')
    return graph(
      { ...website, description: page.description },
      {
        '@type': 'ProfilePage',
        '@id': `${identity.siteUrl}#profilepage`,
        url,
        name: page.title,
        inLanguage: 'es-ES',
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

  const project = projects.find((p) => url.endsWith(`/${p.slug}`))!;
  return graph(
    {
      '@type': 'CreativeWork',
      '@id': `${url}#work`,
      url,
      name: project.topic,
      headline: project.title,
      description: page.description,
      inLanguage: 'es-ES',
      author: { '@id': personId },
      // The first keyword is the main term, which the name already says.
      about: [
        ...(project.topicTools ?? []),
        ...keywords[page.path].slice(1).map(({ term }) => term),
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        ['Inicio', identity.siteUrl],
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
