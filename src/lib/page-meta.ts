import { siteIdentity } from '../content/site';
import { pages, type PageMeta } from '../content/ui';

/** Head data of one indexed page, with absolute addresses; throws for unknown paths. */
export function pageMeta(path: PageMeta['path']) {
  const page = pages.find((candidate) => candidate.path === path);
  if (!page) throw new Error(`No page texts for ${path}`);
  const name = path === '/' ? 'home' : path.split('/').at(-1);
  return {
    ...page,
    canonical: new URL(path, siteIdentity.siteUrl).href,
    image: new URL(`/og/${name}.png`, siteIdentity.siteUrl).href,
  };
}
