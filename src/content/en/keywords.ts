/** Approved keywords of each page. The first term of a list is the main one. */
import type { Keyword, Keywords } from '../types';

const terms = (...list: string[]): Keyword[] => list.map((term) => ({ term }));

export const keywords: Keywords = {
  home: [
    ...terms(
      'frontend developer',
      'Vue',
      'Angular',
      'TypeScript',
      'Laravel',
      'web accessibility',
      'computer engineering degree',
      'Elche',
      'Alicante',
      'remote',
    ),
    ...[
      'React',
      'Storybook',
      'Craft.js',
      'AI-assisted development',
      'HoloLens',
      'Miguel Hernández University',
    ].map((term) => ({ term, secondary: true })),
  ],
  maps: terms(
    'Mapbox to MapTiler migration',
    'geocoding',
    'lazy loading',
    'marker clustering',
    'request caching',
    'TypeScript',
    'Sass',
    'Laravel',
  ),
  gallery: [
    ...terms(
      'multimedia gallery',
      'property portal',
      'synchronised carousel',
      '360-degree tours',
      'YouTube',
      'Vimeo',
      'AI avatar',
      'Vue',
    ),
    { term: 'Laravel Blade', forms: [['Laravel', 'Blade']] },
  ],
  shop: terms(
    'Angular online shop',
    'SAP Spartacus',
    'product listing page',
    'PLP',
    'product detail page',
    'PDP',
    'internationalisation',
    'payment method',
    'video player',
  ),
};
