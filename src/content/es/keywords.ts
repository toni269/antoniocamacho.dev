/** Approved keywords of each page. The first term of a list is the main one. */
import type { Keyword, Keywords } from '../types';

const terms = (...list: string[]): Keyword[] => list.map((term) => ({ term }));

export const keywords: Keywords = {
  home: [
    ...terms(
      'desarrollador frontend',
      'Vue',
      'Angular',
      'TypeScript',
      'Laravel',
      'accesibilidad web',
      'ingeniero informático',
      'Elche',
      'Alicante',
      'remoto',
    ),
    ...[
      'React',
      'Storybook',
      'Craft.js',
      'desarrollo asistido por IA',
      'HoloLens',
      'Universidad Miguel Hernández',
    ].map((term) => ({ term, secondary: true })),
  ],
  maps: [
    ...terms('migración de Mapbox a MapTiler', 'geocodificación'),
    { term: 'carga diferida', forms: [['lazy loading']] },
    ...terms(
      'agrupación de marcadores',
      'caché de peticiones',
      'TypeScript',
      'Sass',
      'Laravel',
    ),
  ],
  gallery: [
    ...terms(
      'galería multimedia',
      'portal inmobiliario',
      'carrusel sincronizado',
    ),
    { term: 'recorridos 360°', forms: [['recorridos en 360 grados']] },
    ...terms('YouTube', 'Vimeo', 'avatar de IA', 'Vue'),
    { term: 'Laravel Blade', forms: [['Laravel', 'Blade']] },
  ],
  shop: terms(
    'tienda online con Angular',
    'SAP Spartacus',
    'listado de productos',
    'PLP',
    'ficha de producto',
    'PDP',
    'internacionalización',
    'método de pago',
    'reproductor de vídeo',
  ),
};
