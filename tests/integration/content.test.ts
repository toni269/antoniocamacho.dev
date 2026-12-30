import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { homeSections, type Block } from '../../src/content/home';
import { projects } from '../../src/content/projects';
import { contactLinks, siteIdentity } from '../../src/content/site';
import { pages, ui } from '../../src/content/ui';

/** Lines of contenido.md that organize the file and are not text of the site. */
const labels = new Set([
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
  // The email link is omitted until there is an address.
  ...(siteIdentity.email ? [] : ['Correo']),
]);

/** Bracketed lines are notes to the implementer. */
const expected = readFileSync('contenido.md', 'utf8')
  .split('\n')
  .filter((line) => line && !line.startsWith('[') && !labels.has(line))
  .map((line) => line.replace(/^Página \d\. /, ''));

const blockLines = (block: Block): string[] => {
  if (block.type === 'paragraph') return [block.text];
  if (block.type === 'subsection') return [block.heading, ...block.paragraphs];
  if (block.type === 'shortcuts')
    return [block.parts.map((part) => part.text).join('')];
  return [block.heading, ...block.items.map((item) => `• ${item}`)];
};

/** Rebuild the file's text, in its order, from everything the site publishes. */
function published(): string[] {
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
    ...(p.deadline ? [`Plazo: ${p.deadline}`] : []),
  ]);
  return [
    ...home,
    ...contactLinks(siteIdentity).map(
      (l) => `${l.label}: ${l.href.replace('mailto:', '')}`,
    ),
    ...projectPages,
    ...pages.flatMap((page) => [page.title, page.description, page.invitation]),
    ui.backHome,
    ui.goContact,
    ui.skipToContent,
    ui.notFoundHeading,
    ui.notFoundMessage,
    ui.backHome,
    ui.portraitAlt,
  ];
}

it('publishes exactly the texts of contenido.md, in order', () => {
  expect(published()).toEqual(expected);
});

it('mentions no costs', () => {
  // cspell:disable-next-line -- word stems, not prose
  const costs = /\b(caros?|costes?|factura|ahorr\w*|pagar)\b|€/i;
  // The one mention the owner approved (spec 005).
  const approved = /había que reducir el coste de los mapas/gi;
  expect(published().join('\n').replace(approved, '')).not.toMatch(costs);
  expect(published().length).toBeGreaterThan(50);
});

it('separates the team work from the own work in the three projects', () => {
  expect(projects.map((p) => p.slug)).toEqual(['mapas', 'galeria', 'tienda']);
  for (const project of projects) {
    const kinds = project.parts.map((part) => part.kind);
    expect(kinds).toContain('team');
    expect(kinds).toContain('own');
  }
});

it('marks each challenge by its kind, not only by its label', () => {
  const parts = projects.flatMap((project) => project.parts);
  const challenges = parts.filter((part) => part.label === 'El reto.');
  expect(challenges.length).toBeGreaterThan(0);
  expect(parts.filter((part) => part.kind === 'challenge')).toEqual(challenges);
});

it('gives the context before the own work', () => {
  for (const project of projects) {
    const [first] = project.parts.filter((part) => part.kind !== 'challenge');
    expect(first?.kind).not.toBe('own');
  }
});

it('takes every margin note from the text beside it', () => {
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
