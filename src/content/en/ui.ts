/** Navigation, not-found and search texts, copied literally from content.en.md. */
import type { Pages, UiTexts } from '../types';

export const ui: UiTexts = {
  skipToContent: 'Skip to content',
  menu: 'Menu',
  nav: {
    projects: 'Projects',
    own: 'On my own',
    work: 'How I work',
    story: 'My story',
    contact: 'Contact',
  },
  copyEmail: 'Copy email',
  copied: 'Email copied.',
  notFoundHeading: 'Page not found',
  notFoundMessage:
    "This page doesn't exist. Check the address or go back to the home page.",
  portraitAlt:
    'Antonio, who has a long beard, pointing at a mug held in one hand and looking amused.',
  email: 'Email',
  nextProject: 'Next project:',
  home: 'Home',
  foreign: ['Miguel Hernández'],
};

export const pages: Pages = {
  home: {
    title: 'Antonio Camacho Mira | Vue and Angular frontend developer',
    description:
      'Frontend developer in Elche (Alicante), working remotely. Computer engineering degree. Vue, Angular, TypeScript, Laravel and web accessibility.',
    invitation:
      "I like understanding how things work under the hood. Here's my story and three projects.",
  },
  maps: {
    title: 'Mapbox to MapTiler migration | Antonio Camacho Mira',
    description:
      "How we moved a property portal's maps from Mapbox to MapTiler in a month, with geocoding, lazy loading and request caching in the backend.",
    invitation:
      'We had to cut what the maps were costing, and we switched provider in a month.',
  },
  gallery: {
    title: 'Property multimedia gallery | Antonio Camacho Mira',
    description:
      'Multimedia gallery for a property portal in Vue and Laravel Blade: synchronised carousel, YouTube, Vimeo, 360-degree tours and an AI avatar.',
    invitation:
      'Photos, videos and 360-degree tours to see what a house is like before you go.',
  },
  shop: {
    title: 'Angular online shop | Antonio Camacho Mira',
    description:
      'Online shop built with Angular and SAP Spartacus: product listing page (PLP) with custom content, product detail page, languages and payment for Brazil.',
    invitation:
      "How we added customisable content to a brand's product listing.",
  },
};
