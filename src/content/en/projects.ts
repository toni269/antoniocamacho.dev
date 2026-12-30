/** Project texts, copied literally from content.en.md and kept equal by tests. */
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'maps',
    title: 'Changing every map in a month',
    topic: 'Mapbox to MapTiler migration',
    topicTools: ['Mapbox', 'MapTiler'],
    summary:
      'We had to switch map provider across the whole portal before August, while we were moving the code to TypeScript and a hexagonal architecture.',
    done: "What I did: I was in charge of the whole frontend. Address search was repeated on several pages, so I brought it together in one service. Each map only loads when it's about to be seen.",
    intro:
      'We had to switch map provider across the whole frontend of a property portal before August. I was in charge of that part, from the research to the documentation.',
    built: {
      heading: 'How it ended up',
      paragraphs: [
        "There's now a layer of our own between the pages and the provider. The pages ask it for a map or an address, and it's the one that talks to MapTiler.",
        'In the backend, a colleague added request caching.',
      ],
      diagram: {
        label:
          'Diagram: the pages use our own layer, and that layer uses MapTiler',
        levels: [
          { heading: 'What people see', boxes: ['Homes map', 'Offices map'] },
          {
            heading: 'The layer I built',
            boxes: ['Maps, pop-ups and markers', 'Address service'],
          },
          { heading: 'The provider', boxes: ['MapTiler'] },
        ],
      },
    },
    decisions: {
      heading: 'What I decided and why',
      items: [
        {
          heading: 'Our own interfaces and classes.',
          text: 'I adapted the SDK so that maps, pop-ups, markers or marker clustering can be added without any fuss.',
        },
        {
          heading: 'A single address service.',
          text: 'Turning coordinates into an address (geocoding) was repeated in several places on the website. I brought it together so it could be changed in one place.',
        },
        {
          heading: 'Each map loads when it is needed.',
          text: "With lazy loading, a map nobody gets to see doesn't make the browser work.",
        },
      ],
    },
    closing: [
      {
        heading: 'The hardest part.',
        text: 'At the same time we were moving the project to a hexagonal architecture, from JavaScript to TypeScript and from CSS to Sass. All of that was new to us.',
      },
      {
        heading: 'How it ended.',
        text: 'The migration shipped on time.',
      },
    ],
    technologies:
      'Technologies: MapTiler, Mapbox, Laravel, TypeScript and Sass.',
  },
  {
    id: 'gallery',
    title: 'Seeing a house before you visit it',
    topic: 'Multimedia gallery for a property portal',
    summary:
      'Each home can have photos, videos and 360-degree tours. It all had to come together so that visitors can quickly tell what the house is like before going to see it.',
    done: 'What I did: the image grid you see first, the gallery with two carousels that move together, the grid view, the form and the window for the AI avatar that some homes have.',
    intro:
      'Each home can have photos, videos and 360-degree tours. We had to bring it all together so that anyone looking at it quickly knows what the house is like before going.',
    decisions: {
      heading: 'What I did',
      items: [
        {
          heading: 'The opening grid.',
          text: 'The images that appear when you open the listing. They are the first impression of the house.',
        },
        {
          heading: 'Two carousels that move together.',
          text: 'A synchronised carousel, with a large one and a thumbnail one. The large one holds photos, YouTube and Vimeo videos, 360-degree tours and the AI avatar video.',
        },
        {
          heading: 'The grid view.',
          text: 'To see all the images at a glance and choose.',
        },
        {
          heading: 'The AI avatar.',
          text: 'Some homes have one that explains them. I made the window that shows it while you carry on looking at the house.',
        },
        {
          heading: 'Sharing and asking.',
          text: 'A window for sending the details by email or WhatsApp, and the property form.',
        },
      ],
    },
    closing: [
      {
        heading: 'As a team.',
        text: 'We redesigned the whole listing page together. I looked after the part where you see the house.',
      },
      {
        heading: 'Before release.',
        text: "I also reviewed and improved my colleagues' code for the deployment.",
      },
    ],
    technologies: 'Technologies: Laravel, Blade and Vue.',
  },
  {
    id: 'shop',
    title: 'Brand blocks among the products',
    topic: 'Online shop with Angular and SAP Spartacus',
    topicTools: ['Angular'],
    summary:
      'The brand wanted to put its own content inside the listing, and it had to fit with any search and any filter.',
    done: 'What I did: that listing, and the components that show an image or a video with its own player. I also worked on the product page and the translations.',
    intro:
      'A large fashion and perfume brand wanted to put its own content inside the product listing, and it had to fit with any search and any filter.',
    decisions: {
      heading: 'What I did',
      items: [
        {
          heading: 'The product listing page (PLP).',
          text: 'I solved it so that the brand blocks would fit between the results, with any search and any filter.',
        },
        {
          heading: 'Image or video in the same place.',
          text: 'I created components that could show an image or a video, with its own video player.',
        },
        {
          heading: 'The product detail page (PDP).',
          text: "I also worked on each product's page and on the translations.",
        },
        {
          heading: 'Paying from Brazil.',
          text: 'I worked on adding a payment method for that country.',
        },
      ],
    },
    closing: [
      {
        heading: 'As a team.',
        text: "We built the shop's interface together, got it ready for several languages (internationalisation) and added the videos with an eye on performance.",
      },
      {
        heading: 'After launch.',
        text: 'We carried on with maintenance and refactored code, to simplify things that could have been done better.',
      },
    ],
    technologies: 'Technologies: Angular and SAP Spartacus.',
  },
];
