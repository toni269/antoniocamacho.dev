import { expect, it } from 'vitest';
import { homeSections } from '../../src/content/home';
import { keywords } from '../../src/content/keywords';
import { projects } from '../../src/content/projects';
import { pages } from '../../src/content/ui';

/** What a reader or a search engine reads on one page, in lower case. */
function textOf(path: string): string {
  const page = pages.find((candidate) => candidate.path === path)!;
  const content =
    path === '/'
      ? [
          homeSections,
          projects.map((p) => [p.title, p.summary, p.technologies]),
        ]
      : projects.find((p) => path.endsWith(`/${p.slug}`));
  return JSON.stringify([page.title, content]).toLowerCase();
}

for (const { path } of pages)
  it(`${path} says every approved keyword`, () => {
    const text = textOf(path);
    const missing = keywords[path].filter(
      ({ term, forms = [] }) =>
        ![[term], ...forms].some((form) =>
          form.every((part) => text.includes(part.toLowerCase())),
        ),
    );
    expect(missing.map(({ term }) => term)).toEqual([]);
  });
