import { expect, it } from 'vitest';
import { content } from '../../src/content';
import {
  locales,
  pageIds,
  type Locale,
  type PageId,
} from '../../src/lib/routes';

/** What a reader or a search engine reads on one page, in lower case. */
function textOf(id: PageId, locale: Locale): string {
  const { homeSections, projects, pages } = content[locale];
  const body =
    id === 'home'
      ? [
          homeSections,
          projects.map((p) => [p.title, p.summary, p.done, p.technologies]),
        ]
      : projects.find((p) => p.id === id);
  return JSON.stringify([pages[id].title, body]).toLowerCase();
}

for (const locale of locales)
  for (const id of pageIds)
    it(`${id} says every approved keyword (${locale})`, () => {
      const text = textOf(id, locale);
      const missing = content[locale].keywords[id].filter(
        ({ term, forms = [] }) =>
          ![[term], ...forms].some((form) =>
            form.every((part) => text.includes(part.toLowerCase())),
          ),
      );
      expect(missing.map(({ term }) => term)).toEqual([]);
    });

it('keeps titles and descriptions within the search limits', () => {
  for (const locale of locales)
    for (const page of Object.values(content[locale].pages)) {
      expect(page.title.length, page.title).toBeLessThanOrEqual(60);
      expect(page.description.length, page.title).toBeLessThanOrEqual(155);
    }
});
