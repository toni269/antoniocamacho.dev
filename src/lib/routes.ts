/** The one table of pages and their addresses. No imports, so scripts can load it. */
export const locales = ['en', 'es'] as const;
/** `en` is the default language and has no address prefix. */
export type Locale = (typeof locales)[number];

export const projectIds = ['maps', 'gallery', 'shop'] as const;
export type ProjectId = (typeof projectIds)[number];

export const pageIds = ['home', ...projectIds] as const;
export type PageId = (typeof pageIds)[number];

const paths: Record<PageId, Record<Locale, string>> = {
  home: { en: '/', es: '/es' },
  maps: { en: '/projects/maps', es: '/es/proyectos/mapas' },
  gallery: { en: '/projects/gallery', es: '/es/proyectos/galeria' },
  shop: { en: '/projects/shop', es: '/es/proyectos/tienda' },
};

/** The address of a page in one language. */
export const pathOf = (id: PageId, locale: Locale): string => paths[id][locale];

/** The language a page's switch leads to. */
export const otherLocale = (locale: Locale): Locale =>
  locale === 'en' ? 'es' : 'en';
