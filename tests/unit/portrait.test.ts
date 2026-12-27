import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { expect, it } from 'vitest';
import Portrait from '../../src/components/Portrait.astro';

const file = { src: '/taza.jpg', width: 800, height: 1000, format: 'jpg' };
const render = async (portraits: unknown[]) => {
  const container = await AstroContainer.create();
  return container.renderToString(Portrait, { props: { portraits } });
};

it('renders nothing while there is no photo', async () => {
  expect((await render([])).trim()).toBe('');
});

it('describes the photo, reserves its space and loads it first', async () => {
  const html = await render([{ file, alt: 'Descripción', caption: 'Pie' }]);
  expect(html).toContain('alt="Descripción"');
  expect(html).toMatch(/<img[^>]+width="\d+"[^>]+height="\d+"/s);
  expect(html).toContain('loading="eager"');
  expect(html).toContain('fetchpriority="high"');
  expect(html).toMatch(/<figcaption[^>]*>\s*Pie\s*<\/figcaption>/);
});
