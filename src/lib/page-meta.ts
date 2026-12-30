import { content } from '../content';
import { siteIdentity } from '../content/site';
import {
  locales,
  otherLocale,
  pathOf,
  type Locale,
  type PageId,
} from './routes';

/** How each language is declared in markup, sharing cards and structured data. */
export const languages = {
  en: { name: 'English', html: 'en-GB', openGraph: 'en_GB', schema: 'en-GB' },
  es: { name: 'Español', html: 'es', openGraph: 'es_ES', schema: 'es-ES' },
} as const;

/** The absolute address of a page. */
export const addressOf = (id: PageId, locale: Locale): string =>
  new URL(pathOf(id, locale), siteIdentity.siteUrl).href;

/** A page in both languages and the default one, the same list on each of them. */
const alternatesOf = (id: PageId) => [
  ...locales.map((locale) => ({
    hreflang: locale as string,
    href: addressOf(id, locale),
  })),
  { hreflang: 'x-default', href: addressOf(id, 'en') },
];

/** Head data of one indexed page, with absolute addresses. */
export function pageMeta(id: PageId, locale: Locale) {
  return {
    ...content[locale].pages[id],
    canonical: addressOf(id, locale),
    alternates: alternatesOf(id),
    openGraph: languages[locale].openGraph,
    alternateOpenGraph: languages[otherLocale(locale)].openGraph,
    image: new URL(`/og/${locale}/${id}.png`, siteIdentity.siteUrl).href,
  };
}
