/** Approved keywords of each page (spec 004). The first term of a list is the main one. */
import type { PageMeta } from './ui';

export interface Keyword {
  term: string;
  /** Other written forms that count as the term; every part of a form must appear. */
  forms?: string[][];
  /** Told only where the text already does; not part of the page's subject. */
  secondary?: boolean;
}

const terms = (...list: string[]): Keyword[] => list.map((term) => ({ term }));

export const keywords: Record<PageMeta['path'], Keyword[]> = {
  '/': [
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
  '/proyectos/mapas': [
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
  '/proyectos/galeria': [
    ...terms(
      'galería multimedia',
      'portal inmobiliario',
      'carrusel sincronizado',
    ),
    { term: 'recorridos 360°', forms: [['recorridos en 360 grados']] },
    ...terms('YouTube', 'Vimeo', 'avatar de IA', 'Vue'),
    { term: 'Laravel Blade', forms: [['Laravel', 'Blade']] },
  ],
  '/proyectos/tienda': terms(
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
