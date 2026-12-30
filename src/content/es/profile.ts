/** Owner-confirmed professional profile, used by the structured data and share images. */
import type { Profile } from '../types';

export const profile: Profile = {
  jobTitle: 'Desarrollador frontend',
  location: { locality: 'Elche', region: 'Alicante', country: 'ES' },
  university: 'Universidad Miguel Hernández de Elche',
  knowsAbout: [
    'Vue.js',
    'Angular',
    'TypeScript',
    'Laravel',
    'React',
    'Sass',
    'SAP Spartacus',
    'Storybook',
    'Accesibilidad web',
    'Desarrollo asistido por IA',
  ],
};
