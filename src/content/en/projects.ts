/** Project texts, copied literally from content.en.md and kept equal by tests. */
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'maps',
    title: 'Changing every map in a month',
    topic: 'Mapbox to MapTiler migration',
    topicTools: ['Mapbox', 'MapTiler'],
    summary:
      'We had to cut what the maps were costing, so we switched provider across the whole frontend before August.',
    parts: [
      {
        kind: 'context',
        label: 'Where we started.',
        text: 'The property portal used Mapbox for almost everything to do with maps: showing homes and offices, marker clustering for nearby properties or turning coordinates into an address. It worked well.',
      },
      {
        kind: 'challenge',
        label: 'The challenge.',
        text: 'We had to cut what the maps were costing, so the whole frontend had to move to MapTiler.',
      },
      {
        kind: 'context',
        label: 'The hardest part.',
        text: 'At the same time we were moving the project to a hexagonal architecture, from JavaScript to TypeScript and from CSS to Sass, and all of that was new to us.',
      },
      {
        kind: 'own',
        label: 'My part.',
        text: 'I was in charge of the whole frontend, from the research to the documentation.',
        list: [
          'I adapted the SDK and created interfaces and classes so that maps, pop-ups, clusters or markers can be added without any fuss.',
          'Address search (geocoding) was repeated in several places on the website, so I brought it together in a single service.',
          "I optimised how resources load and how maps are drawn, with lazy loading so that each map only loads when it's about to be shown.",
        ],
      },
      {
        kind: 'team',
        label: 'In the backend.',
        text: 'A colleague added request caching.',
      },
      {
        kind: 'context',
        label: 'The result.',
        text: 'The migration shipped on time.',
      },
    ],
    technologies:
      'Technologies: MapTiler, Mapbox, Laravel, TypeScript and Sass.',
    deadline: 'Before August',
  },
  {
    id: 'gallery',
    title: 'The photos and videos of every home',
    topic: 'Multimedia gallery for a property portal',
    summary:
      'We brought photos, videos and 360-degree tours together in one gallery, so you can see what a house is like before you visit.',
    parts: [
      {
        kind: 'challenge',
        label: 'The challenge.',
        text: 'A property listing has lots of details and lots of photos, and anyone looking at it wants to know quickly what the house is like before going to see it.',
      },
      {
        kind: 'team',
        label: 'The project.',
        text: 'The whole team redesigned the entire listing page. Some homes also have an avatar made with AI that explains them on video.',
      },
      {
        kind: 'own',
        label: 'My part.',
        text: 'I looked after the part where you see the house:',
        list: [
          'The first impression: the image grid that appears when you arrive.',
          'The gallery: a synchronised carousel, with a large one and a thumbnail one that move together. The large one holds photos, YouTube and Vimeo videos, 360-degree tours and the AI avatar video.',
          'The grid view: to see all the images at a glance and choose.',
          'Sharing the house: a window for sending the details by email or WhatsApp.',
          'The property form.',
        ],
      },
      {
        kind: 'own',
        label: 'The avatar.',
        text: 'If the home has an avatar, you can open it in a window that comes in from the left and move it wherever you like, so it tells you about the house while you carry on looking.',
      },
      {
        kind: 'own',
        label: 'Before release.',
        text: "I also reviewed and improved my colleagues' code for the deployment.",
      },
    ],
    technologies: 'Technologies: Laravel, Blade and Vue.',
  },
  {
    id: 'shop',
    title: 'Brand blocks inside the product listing',
    topic: 'Online shop with Angular and SAP Spartacus',
    topicTools: ['Angular'],
    summary:
      'The brand wanted to put its own content between the search results, and it had to fit with any filter.',
    parts: [
      {
        kind: 'challenge',
        label: 'The challenge.',
        text: 'A large fashion and perfume brand wanted to put its own blocks between the search results, and they had to fit with any search and filter.',
      },
      {
        kind: 'team',
        label: 'What we did.',
        text: "The whole team built the shop's interface, got it ready for several languages (internationalisation) and added the videos with an eye on performance. Once it was stable, we carried on with maintenance.",
      },
      {
        kind: 'own',
        label: 'My part.',
        text: 'I solved that product listing page (PLP) and created components that could show an image or a video with its own video player. I also worked on the product detail page (PDP), the translations and adding a payment method for Brazil.',
      },
      {
        kind: 'team',
        label: 'After launch.',
        text: 'Once we were in maintenance, we refactored code to simplify things that could have been done better.',
      },
    ],
    technologies: 'Technologies: Angular and SAP Spartacus.',
  },
];
