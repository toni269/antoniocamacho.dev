import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { content } from '../../src/content';
import { contactLinks, siteIdentity } from '../../src/content/site';
import type { Block } from '../../src/content/types';
import {
  locales,
  pageIds,
  projectIds,
  type Locale,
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
  // The email link is omitted until there is an address.
  const skipped = new Set([
    ...labels,
    ...(siteIdentity.email ? [] : [content[locale].ui.email]),
  ]);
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
  return [block.heading, ...block.items.map((item) => `• ${item}`)];
};

/** Rebuild the record's text, in its order, from everything the site publishes. */
function published(locale: Locale): string[] {
  const { homeSections, projects, pages, ui } = content[locale];
  const home = homeSections.flatMap((section) => [
    section.heading,
    ...(section.id === 'projects'
      ? projects.flatMap((p) => [p.title, p.summary])
      : []),
    ...section.blocks.flatMap(blockLines),
  ]);
  const projectPages = projects.flatMap((p) => [
    p.title,
    p.topic,
    ...p.parts.flatMap((part) => [
      `${part.label} ${part.text}`,
      ...(part.list ?? []).map((item) => `• ${item}`),
    ]),
    p.technologies,
    ...(p.deadline ? [`${ui.deadline}: ${p.deadline}`] : []),
  ]);
  return [
    ...home,
    ...contactLinks(siteIdentity, ui.email).map(
      (l) => `${l.label}: ${l.href.replace('mailto:', '')}`,
    ),
    ...projectPages,
    ...pageIds.flatMap((id) => {
      const page = pages[id];
      return [page.title, page.description, page.invitation];
    }),
    ui.backHome,
    ui.goContact,
    ui.skipToContent,
    ui.notFoundHeading,
    ui.notFoundMessage,
    ui.backHome,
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
      Boolean(project.deadline),
      project.parts.map((part) => [part.kind, part.list?.length ?? 0]),
    ]),
  };
}

const costs = {
  // cspell:disable-next-line -- word stems, not prose
  es: /\b(caros?|costes?|factura|ahorr\w*|pagar)\b|€/i,
  en: /\b(cost\w*|invoice|saving\w*|expensive|cheap\w*)\b|[€£$]/i,
};
/** The one mention the owner approved (spec 005), in each language. */
const approved = {
  es: /había que reducir el coste de los mapas/gi,
  en: /we had to cut what the maps were costing/gi,
};

it('publishes the same sections in both languages', () => {
  expect(shape('en')).toEqual(shape('es'));
});

for (const locale of locales) {
  const { homeSections, projects } = content[locale];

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
    for (const project of projects) {
      const kinds = project.parts.map((part) => part.kind);
      expect(kinds).toContain('team');
      expect(kinds).toContain('own');
    }
  });

  it(`marks each challenge by its kind, not only by its label (${locale})`, () => {
    const label = locale === 'es' ? 'El reto.' : 'The challenge.';
    const parts = projects.flatMap((project) => project.parts);
    const challenges = parts.filter((part) => part.label === label);
    expect(challenges.length).toBeGreaterThan(0);
    expect(parts.filter((part) => part.kind === 'challenge')).toEqual(
      challenges,
    );
  });

  it(`gives the context before the own work (${locale})`, () => {
    for (const project of projects) {
      const [first] = project.parts.filter((part) => part.kind !== 'challenge');
      expect(first?.kind).not.toBe('own');
    }
  });

  it(`takes every margin note from the text beside it (${locale})`, () => {
    const noted = homeSections
      .flatMap((section) => section.blocks)
      .filter((block) => block.type === 'subsection' && block.note);
    expect(noted).toHaveLength(2);
    for (const block of noted) {
      if (block.type !== 'subsection' || !block.note) continue;
      const { figure, text } = block.note;
      expect(block.paragraphs.join(' ')).toContain(
        figure ? `${figure} ${text}` : text,
      );
    }
  });
}
