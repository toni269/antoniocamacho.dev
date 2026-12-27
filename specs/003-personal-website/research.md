# Research: Personal Website

Checked on 2026-12-27.

## R1. Where the texts live

- **Decision**: Typed modules in `src/content/`. An integration test checks that every published
  string appears in `contenido.md` and that every line of `contenido.md` is published or listed
  as a structural label or note.
- **Rationale**: `contenido.md` is plain text without heading markers. The test makes literal
  fidelity verifiable and fails when either side changes.
- **Alternatives**: Parsing `contenido.md` at build time (single source, but breaks silently on
  an added line). Converting it to Markdown collections (single source, but changes the owner's
  file and splits it). Cost: texts are written twice.

## R2. Addresses

- **Decision**: `build.format: 'file'` and `trailingSlash: 'never'`.
- **Rationale**: Cloudflare static assets serve `a/b.html` at `/a/b` with 200 by default, while
  the current directory format would redirect `/a/b` to `/a/b/`. `trailingSlash` alone does not
  govern prerendered pages. Sources:
  [HTML handling](https://developers.cloudflare.com/workers/static-assets/routing/advanced/html-handling/),
  [Astro configuration](https://docs.astro.build/en/reference/configuration-reference/).
- **Alternatives**: Directory format (redirect on every shared link).
- **To verify**: that the local preview serves the same addresses.

## R3. Not-found page and images

- **Decision**: `src/pages/404.astro`, marked not to be indexed. When hosting is configured,
  `assets.not_found_handling: "404-page"` is needed in `wrangler.jsonc`
  ([static site routing](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/)).
- **Decision**: `astro:assets` for the portrait: explicit size, eager with high priority on
  first view, lazy elsewhere. With no portrait file, nothing is rendered. The original is
  stripped of location and camera metadata before it is committed.
- **Alternatives**: Plain `<img>` from `public/` (no resizing or modern formats).

## R4. Share images

- **Decision**: A local script renders a 1200×630 HTML template with Playwright, using the
  site's styles; the PNG files are committed. A test detects outdated images.
- **Rationale**: No new dependency; matches the site's typography.
- **Alternatives**: Satori with resvg (two new dependencies and separate font setup); SVG
  converted by sharp at build (depends on fonts installed on the build machine).

## R5. Sitemap

- **Decision**: A small endpoint listing four addresses, plus `public/robots.txt`.
- **Alternatives**: `@astrojs/sitemap` 3.7.8 (MIT), more than four addresses need.

## R6. Identity data

- **Decision**: Keep the WebSite and Person graph; add the GitHub address to `sameAs`.
  Add no job title or other facts.
- **Alternatives**: LinkedIn only (leaves a visible profile out).

## R7. Accessibility and performance checks

- **Decision**: `@axe-core/playwright` with tags `wcag2a`, `wcag2aa`, `wcag21a`, `wcag21aa`,
  `wcag22aa` ([Playwright guide](https://playwright.dev/docs/accessibility-testing)).
  `@lhci/cli` 0.18.0 (Lighthouse 13.9.0) against the built site, mobile defaults, three runs,
  minimum 0.95 per category, using the installed Google Chrome: Playwright's Chromium cannot
  start its sandbox on the owner's Linux, and the audit does not disable it.
- **Rationale**: Repeatable and reusable later in CI. Automated checks do not replace the
  manual review.
- **Alternatives**: Lighthouse from browser tools by hand (no record, not repeatable); the
  `lighthouse` package with an own script (more code); pa11y (second browser stack).
- **Limit**: Scores on a local machine vary and do not measure the real host.

## R8. Spelling of Spanish texts

- **Decision**: `@cspell/dict-es-es`, applied to `src/content/` and `contenido.md`; this
  replaces the current exclusion of `contenido.md`.
- **Alternatives**: Excluding the files (typos go unnoticed); adding hundreds of words to the
  project dictionary.

## R9. Design reference

- **Decision**: A Penpot file with home and project page at narrow and wide widths, focus and
  link states, typography and colors; its version is recorded here when approved.
- **Alternatives**: An HTML mock-up (quick to try real text, but easily becomes unreviewed
  implementation); images (no states).
- **Fonts**: Chosen with the design, self-hosted, free license; no external requests.
