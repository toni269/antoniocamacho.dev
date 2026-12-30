/** Demonstration texts, copied literally from content.en.md. All data is invented. */
import { shopWords } from '../shop-words';
import type { Demos } from '../types';

const words = shopWords.en;

export const demos: Demos = {
  intro:
    "I can't show you the clients' screens, so I've rebuilt the idea of each one on a small scale. Try them out, with the keyboard too.",
  maps: {
    label: 'How it was',
    before: 'Before',
    after: 'After',
    pages: ['A page with a map', 'Another page', 'One more', 'And another'],
    ownCode: 'Its own code',
    service: 'A single address service',
    beforeNote: 'Changing provider means doing it on every page, one by one.',
    afterNote: 'A change is made once and reaches every page.',
  },
  gallery: {
    label: 'Example album',
    previous: 'Previous',
    next: 'Next',
    names: ['Beach', 'Mountain', 'Market', 'Train', 'Viewpoint'],
    kinds: ['photo', 'video', '360-degree view'],
    heading: 'Try it',
    intro:
      "It isn't the client's gallery. It's a holiday album I've made to show you the idea: the carousel, the thumbnails and the grid always point at the same thing.",
    view: 'View',
    views: ['Carousel', 'Grid'],
    open: 'Open {name} in the carousel',
    note: "You're on {pos} of {total}. Everything reads that same number, so nothing gets out of step.",
  },
  shop: {
    label: 'Filter products',
    filters: [...words.filters],
    products: [...words.products],
    brand: words.brand,
    play: words.play,
    pause: words.pause,
    progress: words.progress,
    count:
      'The block stays in place even when the products change. There are now {count}.',
    heading: 'Try it',
    intro:
      "It isn't the client's shop: I've rebuilt it on a small scale, with invented products. Change whatever you like and see how the brand block never moves from its place.",
    filter: 'Filter',
    media: ['Image', 'Video'],
    language: 'Language',
    note: 'The block is still in second place. There are now {count} products.',
  },
};
