/** Home page texts, copied literally from content.en.md and kept equal by tests. */
import type { HomeSection } from '../types';

export const homeSections: HomeSection[] = [
  {
    id: 'cover',
    heading:
      "Hi, I'm Antonio. I've been working in software for over six years, the last five of them on frontend.",
    blocks: [
      {
        type: 'paragraph',
        text: 'I currently work on the website of an international estate agency, with Vue, Laravel and TypeScript. Before that, I worked on the online shop of a large fashion and perfume brand, with Angular.',
      },
      {
        type: 'paragraph',
        text: 'I have a computer engineering degree. I like understanding how things work under the hood, and then making sure anyone can use them.',
      },
      {
        type: 'shortcuts',
        parts: [
          { text: 'I live in Elche (Alicante) and work remotely. ' },
          { text: "See what I've built", href: '#projects' },
          { text: ' or ' },
          { text: 'drop me a line', href: '#contact' },
          { text: '.' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    heading: "Three things I've solved",
    blocks: [],
  },
  {
    id: 'more',
    heading: 'And also',
    blocks: [
      {
        type: 'list',
        items: [
          "The property portal's base components: buttons, grids, forms and a custom file upload. Many of them are in Storybook.",
          'The home search, with new filters, and an AI search box.',
          'A page editor with Craft.js and React. I learnt React from scratch, in about a month, to make the deadline.',
        ],
      },
    ],
  },
  {
    id: 'own',
    heading: 'On my own',
    blocks: [
      {
        type: 'own-project',
        title: 'A manga reader for a handheld console',
        href: 'https://github.com/toni269/goodluckos-manga-reader',
        text: "It reads chapters offline, groups them by series and remembers the page you stopped on. You control it with the console's buttons, and it's in Spanish and English.",
        technologies: 'C, SDL2 and Linux',
      },
      {
        type: 'own-project',
        title: 'This website',
        href: 'https://github.com/toni269/antoniocamacho.dev',
        text: "I build it with AI, from specifications that I write and review. Before a change goes live, tests go through it in the browser, look for accessibility problems and measure how long it takes to load. The code is open, if you'd like a look.",
        technologies: 'Astro, TypeScript, Playwright and Spec Kit',
      },
    ],
  },
  {
    id: 'work',
    heading: 'How I work',
    blocks: [
      {
        type: 'subsection',
        heading: 'I learn something and share it',
        paragraphs: [
          "When AI arrived on the project, I studied AI-assisted development, with specifications and clear rules, and gave my colleagues several online classes. I also review their code before it's released.",
        ],
      },
      {
        type: 'subsection',
        heading: 'I talk to the client, in English',
        paragraphs: [
          'I write specifications and prepare estimates. If they see something odd, I find the cause, explain it without jargon and we agree what to do.',
        ],
      },
      {
        type: 'subsection',
        heading: 'I take care over web accessibility',
        paragraphs: [
          'Everything works with the keyboard, you can always see where you are, icons have names and colours have enough contrast. This page can be used with just the keyboard too.',
        ],
      },
    ],
  },
  {
    id: 'story',
    heading: 'My story',
    blocks: [
      {
        type: 'dates',
        entries: [
          { period: '2021 to now', role: 'Frontend developer' },
          { period: '2020 to 2021', role: 'Data engineer, in banking' },
          { period: '2018 to 2019', role: 'Apps for HoloLens' },
          {
            period: '2015 to 2019',
            role: 'Computer Engineering, Miguel Hernández University of Elche',
          },
        ],
      },
      {
        type: 'paragraph',
        text: "My grandad gave me a computer for my First Communion and I broke it every other day. There was always a way to fix it, but I didn't understand it, and I wanted to know how it worked on the inside.",
      },
      {
        type: 'paragraph',
        text: "I started with an intermediate vocational course, where I got into Linux. My grades weren't high enough for the higher course, so I did my A-level equivalent and ended up doing Computer Engineering. I got a distinction with honours for my final project and was the top student in my year.",
      },
      {
        type: 'paragraph',
        text: 'Just as I was about to look for a job, the pandemic arrived, and I used the time to learn frontend on my own. I joined my company building data processes for a bank and, as soon as I could, I switched to what I wanted to do.',
      },
      { type: 'paragraph', text: 'Outside work I exercise every day.' },
    ],
  },
  {
    id: 'contact',
    heading: 'Drop me a line',
    blocks: [
      {
        type: 'paragraph',
        text: "If you'd like to know more about a project, or you're working on one of your own, tell me about it.",
      },
    ],
  },
];
