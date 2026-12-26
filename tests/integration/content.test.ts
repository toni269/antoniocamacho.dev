import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { homeSections, type Block } from '../../src/content/home';
import { projects, readMore } from '../../src/content/projects';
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
  // Pending: the owner has not confirmed whether this is also the visible heading.
  'Página no encontrada',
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
  return [block.heading, ...block.items.map((item) => `• ${item}`)];
};

/** Rebuild the file's text, in its order, from everything the site publishes. */
function published(): string[] {
  const home = homeSections.flatMap((section) => [
    section.heading,
    ...(section.id === 'projects'
      ? projects.flatMap((p) => [p.title, p.summary, readMore])
      : []),
    ...section.blocks.flatMap(blockLines),
  ]);
  const projectPages = projects.flatMap((p) => [
    p.title,
    ...p.parts.flatMap((part) => [
      `${part.label} ${part.text}`,
      ...(part.list ?? []).map((item) => `• ${item}`),
    ]),
    p.technologies,
  ]);
  return [
    ...home,
    ...contactLinks(siteIdentity).map(
      (l) => `${l.label}: ${l.href.replace('mailto:', '')}`,
    ),
    ...projectPages,
    ...pages.flatMap((page) => [page.title, page.description]),
    ui.backHome,
    ui.goContact,
    ui.skipToContent,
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
  expect(published().join('\n')).not.toMatch(costs);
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
