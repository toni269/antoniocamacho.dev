# Implementation Plan: Home Page Redesign

**Branch**: `feat/home-redesign` | **Date**: 2026-12-30 | **Spec**: [spec.md](spec.md)

## Summary

The home page is rebuilt with the approved texts and order, every page gets the same header with
a menu, the email gets a copy button, and the site gets its icon. No new dependency and no new
service. The site gains its first script, used only for what HTML and CSS cannot do.

## Technical Context

- **Language/Version**: TypeScript 6.0, Astro 7.5.3 (static), Node 24.22
- **Primary Dependencies**: existing ones only (Tailwind 4 build, Schibsted Grotesk)
- **Storage**: none
- **Testing**: Vitest 5, Playwright 1.64 with axe, Lighthouse CI, cspell
- **Target Platform**: current browsers; Cloudflare Workers static assets
- **Project Type**: static website, 8 pages and 2 not-found pages
- **Performance Goals**: 95 or more in the four audit categories on every page
- **Constraints**: works without scripts; 360 px and 200% text without horizontal scroll; both
  themes; WCAG 2.2 AA
- **Scale/Scope**: two languages; home rewritten, header and titles on every page
- **Cost**: none. Cloudflare Email Routing for `hello@` is already set up and free.

## Constitution Check

| Principle                   | Status                                                                                                   |
| --------------------------- | -------------------------------------------------------------------------------------------------------- |
| I. Spec and human decisions | Spec clarified. **This plan and the items in "To approve" wait for the owner.**                          |
| II. Test-first              | Unit, integration and browser tests fail before each change.                                             |
| III. Design source of truth | Menu and icon approved (`design/`); home layout from the owner's canvas; differences listed in the spec. |
| IV. Documentation           | README and component comments change with the code.                                                      |
| V. Branch and commits       | `feat/home-redesign`, one focused commit per story.                                                      |
| VI. Quality gates           | Existing hooks and CI; no pipeline change.                                                               |
| VII. Portfolio quality      | Same audit thresholds; no cost.                                                                          |
| VIII. Owner-built pipelines | Not touched.                                                                                             |

No violations. Checked again after design: unchanged.

## Design decisions

See [research.md](research.md) for alternatives, [data-model.md](data-model.md) for content shapes
and [contracts/header-and-contact.md](contracts/header-and-contact.md) for behavior.

## Project Structure

```text
src/
├── components/
│   ├── SiteHeader.astro        # new: name, language, menu button, one <nav>, its script
│   ├── ContactLinks.astro      # address, copy button and its script, LinkedIn, GitHub
│   └── pages/HomePage.astro    # new order; no <details>, no margin notes
├── layouts/BaseLayout.astro    # uses SiteHeader; icon links
├── content/{types.ts,site.ts,en/,es/}
└── styles/global.css           # header, menu, story dates, contact band
public/favicon.svg, favicon.ico # new
public/og/                      # redrawn for the new titles
content.en.md, contenido.md     # approved records
tests/{unit,integration,e2e}/
```

## Delivery order

1. **English texts**: translate, show the owner, record only after approval.
2. **US1** home content and order, new project titles, share images.
3. **US2** header and menu.
4. **US3** email and copy button.
5. **US4** tab icon; photo only if supplied.
6. Semantic review of every page, documentation, full validation, owner's manual checks.

Each step starts with its failing tests. Nothing is published without approval of the texts.

## Demonstrations and layout (added 2026-12-30)

- One component per demonstration in `src/components/demos/`, each with its own small script; no
  library. Texts in `src/content/{en,es}/demos.ts`.
- Without scripts the buttons are removed by the `scripting: none` media query, so nothing shifts
  while the page loads.
- Changes keep the height: both sentences and all products reserve their space.
- Layout: wrapping flex columns, as in the canvas, with the site's colors.

## Project pages (added 2026-12-30)

- One template, `src/components/pages/ProjectPage.astro`: opening, then either the diagram
  (maps) or the demonstration (gallery and shop), the rows of decisions and two closing columns.
- The demonstrations are the home page's components with a `full` option; their drawings are
  paths in `src/components/demos/drawings.ts`, drawn at build time.
- The album's two views have one fixed height, so changing between them moves nothing.
- Header as in the canvas: section links in the text color, the other language named in full,
  inline from 62rem. The menu button and panel stay as the owner asked.

## To approve

1. This plan, including the site's first script (about 30 lines, no library).
2. Tabbing past the last menu link closes the panel. Without this, focus would move to content
   hidden behind it.
3. The dark contact band uses the site's ink color as background, with the dark theme's pink for
   its links.
