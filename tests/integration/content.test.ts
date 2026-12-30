import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { content, technologyLine } from '../../src/content';
import { shopWords } from '../../src/content/shop-words';
import { contactLinks, siteIdentity } from '../../src/content/site';
import type { Block, Demos } from '../../src/content/types';
import {
  locales,
  pageIds,
  projectIds,
  type Locale,
  type ProjectId,
} from '../../src/lib/routes';

/** The approved record of each language and the lines that only organize it. */
const records: Record<Locale, { file: string; labels: string[] }> = {
  es: {
    file: 'contenido.md',
    labels: [
      'Textos de la web',
      'Portada',
      'Páginas de proyecto',
      'Títulos y descripciones',
      'Inicio',
      'Mapas',
      'Galería',
      'Tienda',
      'Textos pequeños',
      'Descripción de la foto',
    ],
  },
  en: {
    file: 'content.en.md',
    labels: [
      'Website texts',
      'Home page',
      'Project pages',
      'Titles and descriptions',
      'Home',
      'Maps',
      'Gallery',
      'Shop',
      'Small texts',
      'Photo description',
    ],
  },
};

/** Bracketed lines are notes to the implementer. */
function expected(locale: Locale): string[] {
  const { file, labels } = records[locale];
  const skipped = new Set(labels);
  return readFileSync(file, 'utf8')
    .split('\n')
    .filter((line) => line && !line.startsWith('[') && !skipped.has(line))
    .map((line) => line.replace(/^(Página|Page) \d\. /, ''));
}

const blockLines = (block: Block): string[] => {
  if (block.type === 'paragraph') return [block.text];
  if (block.type === 'subsection') return [block.heading, ...block.paragraphs];
  if (block.type === 'shortcuts')
    return [block.parts.map((part) => part.text).join('')];
  if (block.type === 'own-project')
    return [block.title, block.text, block.technologies];
  if (block.type === 'dates')
    return block.entries.map(({ period, role }) => `${period}: ${role}`);
  return block.items.map((item) => `• ${item}`);
};

/** One demonstration's texts on the home page, in the record's order. */
function demoLines({ maps, gallery, shop }: Demos, id: ProjectId): string[] {
  if (id === 'maps')
    return [
      maps.label,
      maps.before,
      maps.after,
      ...maps.pages,
      maps.ownCode,
      maps.service,
      maps.beforeNote,
      maps.afterNote,
    ];
  if (id === 'gallery')
    return [
      gallery.label,
      gallery.previous,
      gallery.next,
      ...gallery.names,
      ...gallery.kinds,
    ];
  return [
    shop.label,
    ...shop.filters,
    ...shop.products,
    shop.brand,
    shop.count,
  ];
}

/** The third language of the shop's demonstration, the same in both records. */
function thirdLanguage(): string[] {
  const words = shopWords['pt-BR'];
  return [
    words.name,
    ...words.filters,
    ...words.products,
    words.brand,
    words.play,
    words.pause,
    words.progress,
  ];
}

/** What the demonstration adds on its own page. */
function pageDemoLines({ gallery, shop }: Demos, id: ProjectId): string[] {
  if (id === 'gallery')
    return [
      gallery.heading,
      gallery.intro,
      gallery.view,
      ...gallery.views,
      gallery.open,
      gallery.note,
    ];
  if (id === 'shop')
    return [
      shop.heading,
      shop.intro,
      shop.filter,
      ...shop.media,
      shop.language,
      shop.play,
      shop.pause,
      shop.progress,
      shop.note,
      ...thirdLanguage(),
    ];
  return [];
}

/** Rebuild the record's text, in its order, from everything the site publishes. */
function published(locale: Locale): string[] {
  const { demos, homeSections, projects, pages, ui } = content[locale];
  const { nav } = ui;
  const header = [
    siteIdentity.ownerName,
    ...[nav.projects, nav.own, nav.work, nav.story, nav.contact],
    ui.menu,
  ];
  const home = homeSections.flatMap((section) => [
    section.heading,
    ...(section.id === 'projects'
      ? [
          demos.intro,
          ...projects.flatMap((p) => [
            p.title,
            p.summary,
            p.done,
            technologyLine(p),
            ...demoLines(demos, p.id),
          ]),
        ]
      : []),
    ...section.blocks.flatMap(blockLines),
  ]);
  const [email, ...profiles] = contactLinks(siteIdentity, ui.email).map(
    (l) => `${l.label}: ${l.href.replace('mailto:', '')}`,
  );
  const projectPages = projects.flatMap((p) => [
    p.title,
    p.topic,
    p.intro,
    ...(p.built
      ? [
          p.built.heading,
          ...p.built.paragraphs,
          p.built.diagram.label,
          ...p.built.diagram.levels.flatMap((l) => [l.heading, ...l.boxes]),
        ]
      : []),
    ...pageDemoLines(demos, p.id),
    p.decisions.heading,
    ...[...p.decisions.items, ...p.closing].map(
      (d) => `${d.heading} ${d.text}`,
    ),
    p.technologies,
  ]);
  return [
    ...header,
    ...home,
    email!,
    ui.copyEmail,
    ui.copied,
    ...profiles,
    ...projectPages,
    ui.nextProject,
    ...pageIds.flatMap((id) => {
      const page = pages[id];
      return [page.title, page.description, page.invitation];
    }),
    ui.skipToContent,
    ui.notFoundHeading,
    ui.notFoundMessage,
    ui.portraitAlt,
  ];
}

/** The shape of a language's texts: everything but the words. */
function shape(locale: Locale) {
  const { homeSections, projects } = content[locale];
  return {
    sections: homeSections.map((section) => [
      section.id,
      section.blocks.map((block) => blockLines(block).length),
    ]),
    projects: projects.map((project) => [
      project.id,
      project.built?.diagram.levels.map((level) => level.boxes.length),
      project.decisions.items.length,
      project.closing.length,
    ]),
  };
}

const costs = {
  // cspell:disable-next-line -- word stems, not prose
  es: /\b(caros?|costes?|factura|ahorr\w*|pagar)\b|€/i,
  en: /\b(cost\w*|invoice|saving\w*|expensive|cheap\w*)\b|[€£$]/i,
};
/**
 * The mention the owner approved (spec 005), in each language, and the shop's payment method,
 * which is about paying and not about what anything costs.
 */
const approved = {
  es: /había que reducir el coste de los mapas|pagar desde brasil/gi,
  en: /we had to cut what the maps were costing|paying from brazil/gi,
};

it('publishes the same sections in both languages', () => {
  expect(shape('en')).toEqual(shape('es'));
});

for (const locale of locales) {
  const { projects } = content[locale];

  it(`publishes exactly the approved texts, in order (${locale})`, () => {
    expect(published(locale)).toEqual(expected(locale));
  });

  it(`mentions no other costs (${locale})`, () => {
    const text = published(locale).join('\n').replace(approved[locale], '');
    expect(text).not.toMatch(costs[locale]);
    expect(published(locale).length).toBeGreaterThan(50);
  });

  it(`separates the team work from the own work (${locale})`, () => {
    expect(projects.map((p) => p.id)).toEqual(projectIds);
    const [maps, ...others] = projects;
    const team = locale === 'es' ? 'En equipo.' : 'As a team.';
    const own = locale === 'es' ? 'Lo que hice' : 'What I did';
    for (const project of others) {
      expect(project.decisions.heading).toBe(own);
      expect(project.closing[0]!.heading).toBe(team);
    }
    // The maps page says who added the cache instead of labelling it.
    expect(maps!.built!.paragraphs.join(' ')).toMatch(
      locale === 'es' ? /un compañero/i : /a colleague/i,
    );
  });
}
