/** Home page texts, copied literally from content.en.md and kept equal by tests. */
import type { HomeSection } from '../types';

export const homeSections: HomeSection[] = [
  {
    id: 'cover',
    heading: 'Antonio Camacho Mira',
    blocks: [
      {
        type: 'paragraph',
        text: 'Frontend developer with a computer engineering degree',
      },
      {
        type: 'paragraph',
        text: 'Vue, Angular, TypeScript and Laravel. Based in Elche (Alicante), working remotely.',
      },
      {
        type: 'paragraph',
        text: 'I like understanding how things work under the hood.',
      },
      {
        type: 'paragraph',
        text: 'I currently work on the website of an international estate agency.',
      },
      {
        type: 'shortcuts',
        parts: [
          { text: 'You can see ' },
          { text: "what I've built", href: '#projects' },
          { text: ', read ' },
          { text: 'how I ended up here', href: '#story' },
          { text: ' or ' },
          { text: 'drop me a line', href: '#contact' },
          { text: '.' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    heading: 'Three projects',
    blocks: [
      {
        type: 'list',
        heading: "I've also worked on",
        items: [
          'A page editor in React, built with Craft.js for a financing section. They needed an extra pair of hands to make the deadline, so I learnt React from scratch in about a month.',
          'The interface components of the property portal: buttons, grids, form fields and a custom file upload, so that everything looks the same. Many of them are in Storybook too.',
          'The home search page, redesigned from top to bottom with new filters. Separately, an AI search box and configurable tabs.',
          "Regional home pages that each of the agency's partners can customise.",
        ],
      },
    ],
  },
  {
    id: 'story',
    heading: 'My story',
    blocks: [
      {
        type: 'subsection',
        heading: 'How it started',
        paragraphs: [
          "My grandad gave me a computer for my First Communion and I broke it every other day, because I didn't know what I was doing with it. There was always a way to fix it, but I didn't understand it, so I got interested in how it worked on the inside.",
        ],
      },
      {
        type: 'subsection',
        heading: 'My studies',
        paragraphs: [
          "As a kid I already wanted to go to university, although the long way round: an intermediate vocational course, then a higher one, then university, to specialise in computing. I started with the intermediate course in systems and networks, where I got into Linux, and at first I also thought about stopping there and working in a computer shop. But I wanted to know more. My grades weren't high enough for the higher course, so I did my A-level equivalent and ended up doing a computer engineering degree at the Miguel Hernández University of Elche.",
          'It went really well: I got 10 out of 10 on my final project, with honours, and was the top student in my year. During the degree I also made apps for HoloLens glasses, designed for people with vision problems after a stroke. I had very good lecturers in design, web and accessibility, and they steered me towards frontend.',
        ],
        note: {
          figure: '10',
          text: 'out of 10 on my final project, with honours, and was the top student in my year.',
        },
      },
      {
        type: 'subsection',
        heading: 'The pandemic',
        paragraphs: [
          'Just as I was about to look for a job, the pandemic arrived, and I used those months to learn frontend on my own.',
          'In July 2020 I joined the company where I still work. I wanted to do frontend, but I started out building data processes for a bank. A year later the chance to switch came up and I took it.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Frontend',
        paragraphs: [
          "First came a website for signing up for electricity, which was already live: I maintained it and added screens. Then I moved on to the online shop of a large fashion and perfume brand, and from there to the property portal I'm on now. These days I mostly work with Vue, Angular and Laravel.",
        ],
      },
    ],
  },
  {
    id: 'work',
    heading: 'How I work',
    blocks: [
      {
        type: 'subsection',
        heading: 'With the team',
        paragraphs: [
          'Teaching has always appealed to me. I taught after-school computing classes and gave private lessons to other students on my course, and in our study group we helped each other and people came to me when they had questions.',
          "When AI arrived on our project, I started studying AI-assisted development properly, with clear specifications and rules about what to do and what not to do. Then I gave several online classes to my colleagues so we could all make the most of it. And if someone gets stuck, I find out how it's done and give them a hand.",
        ],
      },
      {
        type: 'subsection',
        heading: 'With the client',
        paragraphs: [
          "I also write specifications and prepare estimates. If someone on the client's side sees something odd on the website, we look at it together, because sometimes it's a bug and other times it's the cache that makes the page fast. I find the cause, explain it without jargon and we agree what to do. With clients, it's always in English.",
        ],
        note: { text: "With clients, it's always in English." },
      },
      {
        type: 'subsection',
        heading: 'Accessibility',
        paragraphs: [
          'Not everyone uses a mouse or sees the screen the same way, so I take care over web accessibility. I check that everything works with the keyboard, that you can always see where you are, that icons have a name a screen reader can read out and that colours have enough contrast.',
        ],
      },
      {
        type: 'subsection',
        heading: 'What I want next',
        paragraphs: [
          'I want to keep getting better at frontend, so the team can come to me when they have questions. I also want to learn more backend.',
        ],
      },
    ],
  },
  {
    id: 'outside',
    heading: 'Outside work',
    blocks: [{ type: 'paragraph', text: 'I exercise every day.' }],
  },
  {
    id: 'contact',
    heading: 'Contact',
    blocks: [
      {
        type: 'paragraph',
        text: "If you want to ask me anything, drop me a line. I'm in Elche and work remotely.",
      },
    ],
  },
];
