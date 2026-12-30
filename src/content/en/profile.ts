/** Owner-confirmed professional profile, used by the structured data and share images. */
import type { Profile } from '../types';

export const profile: Profile = {
  jobTitle: 'Frontend developer',
  location: { locality: 'Elche', region: 'Alicante', country: 'ES' },
  university: 'Miguel Hernández University of Elche',
  knowsAbout: [
    'Vue.js',
    'Angular',
    'TypeScript',
    'Laravel',
    'React',
    'Sass',
    'SAP Spartacus',
    'Storybook',
    'Web accessibility',
    'AI-assisted development',
  ],
};
