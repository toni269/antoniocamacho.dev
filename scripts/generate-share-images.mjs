/** Draw the committed share images from the headlines and invitations, in the site's light style. */
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

/** One card per page: the narrative headline and the invitation, not the search title.
 * @param {readonly { path: string, invitation: string }[]} pages
 * @param {string} name
 * @param {Readonly<Record<string, string>>} headings Headline of each path.
 */
export function shareCards(pages, name, headings) {
  return pages.map(({ path, invitation }) => {
    const heading = headings[path];
    if (!heading) throw new Error(`No share headline for ${path}`);
    return {
      file: `${path === '/' ? 'home' : path.split('/').at(-1)}.png`,
      name,
      heading,
      invitation,
    };
  });
}

/** @param {string} text */
const escape = (text) => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;');

async function main() {
  const { chromium } = await import('@playwright/test');
  const { pages } = await import('../src/content/ui.ts');
  const { siteIdentity } = await import('../src/content/site.ts');
  const { projects } = await import('../src/content/projects.ts');
  const { profile } = await import('../src/content/profile.ts');
  const require = createRequire(import.meta.url);
  /** @param {string} file */
  const font = (file) =>
    `data:font/woff2;base64,${readFileSync(require.resolve(file), 'base64')}`;
  const styles = readFileSync('src/styles/global.css', 'utf8');
  /** The first declaration of a color is the light one. @param {string} token */
  const color = (token) => {
    const value = styles.match(new RegExp(`--${token}: (#[0-9a-f]{6})`))?.[1];
    if (!value) throw new Error(`No color --${token} in global.css`);
    return value;
  };

  const sans = font(
    '@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2',
  );
  const cards = shareCards(pages, siteIdentity.ownerName, {
    '/': profile.jobTitle.toLowerCase(),
    ...Object.fromEntries(
      projects.map((p) => [`/proyectos/${p.slug}`, p.title]),
    ),
  });
  const browser = await chromium.launch();
  const page = await browser.newPage({
    viewport: { width: 1200, height: 630 },
  });
  mkdirSync('public/og', { recursive: true });
  for (const card of cards) {
    // On the home card the name leads; on a project card, the project does.
    const [large, small] =
      card.file === 'home.png'
        ? [card.name, card.heading]
        : [card.heading, card.name];
    await page.setContent(`<!doctype html><meta charset="utf-8"><style>
      @font-face { font-family: Grotesk; font-weight: 400 900; src: url(${sans}); }
      body { box-sizing: border-box; height: 630px; margin: 0; padding: 70px 100px 60px;
        display: flex; flex-direction: column; justify-content: space-between;
        background: ${color('paper')}; color: ${color('ink')}; font-family: Grotesk; }
      h1 { margin: 0; font-size: 76px; line-height: 1.12; letter-spacing: -0.015em; font-weight: 800;
        text-wrap: balance; }
      div { margin-top: 28px; font-size: 38px; line-height: 1.35; text-wrap: balance; }
      p { margin: 0; padding-top: 28px; border-top: 2px solid ${color('muted')};
        color: ${color('link')}; font-size: 38px; font-weight: 700; }
    </style><section><h1>${escape(large)}</h1>
    <div>${escape(card.invitation)}</div></section><p>${escape(small)}</p>`);
    await page.evaluate('document.fonts.ready');
    await page.screenshot({ path: `public/og/${card.file}` });
  }
  await browser.close();
  writeFileSync(
    'public/og/manifest.json',
    `${JSON.stringify(cards, null, 2)}\n`,
  );
}

if (
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url)
)
  await main();
