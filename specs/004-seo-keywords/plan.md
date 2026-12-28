# Implementation Plan: SEO and Agreed Keywords

<!-- cspell:locale en,es -->

**Branch**: `feat/seo-keywords` | **Date**: 2026-12-28 | **Spec**: [spec.md](spec.md)

**Status**: Approved on 2026-12-28: decisions 1 to 5, and the share image layout with the
invitation text, shown to the owner as a sample

## Summary

Add the approved keywords to the four static pages: new search titles and descriptions, one
technical line under each headline, a few terms in the prose and fuller structured data. No new
dependency and no client script. Proposed texts are in [contracts/texts.md](contracts/texts.md)
and structured data in [contracts/structured-data.md](contracts/structured-data.md).

## Technical Context

**Language/Version**: TypeScript 6.0.3, Astro 7.5.3, Node 24.22.0, npm 11.19.1

**Primary Dependencies**: the existing ones; none added

**Storage**: N/A (files in the repository)

**Testing**: Vitest (unit, integration), Playwright (end to end), axe, Lighthouse CI

**Target Platform**: static files, 320 px width and up

**Project Type**: static website

**Performance Goals**: Lighthouse mobile 95 or more in all four categories

**Constraints**: texts literal from `contenido.md`; no external requests; works without scripts

**Scale/Scope**: four pages

## Constitution Check

| Principle                  | Before | After design | Note                                                   |
| -------------------------- | ------ | ------------ | ------------------------------------------------------ |
| I Specification, approval  | Pass   | Pass         | Approved on 2026-12-28                                 |
| II Test first              | Pass   | Pass         | Failing run recorded per task                          |
| III Design source of truth | Open   | Pass         | Design v5: technical line and share image layout       |
| IV Documentation           | Pass   | Pass         | `docs/development.md` explains keywords and share text |
| V Branch and commits       | Pass   | Pass         | `feat/seo-keywords`                                    |
| VI Quality gates           | Pass   | Pass         | CI runs on every pull request                          |
| VII Quality, cost          | Pass   | Pass         | No cost                                                |
| VIII Owner-built pipelines | Pass   | Pass         | No pipeline change                                     |

## Approved Decisions

1. Texts of [contracts/texts.md](contracts/texts.md).
2. Design v5: the technical line uses the page typeface at body size in the muted color, under
   the headline. No new color, rule or marker.
3. Structured data of [contracts/structured-data.md](contracts/structured-data.md) (research R2).
4. Share images keep the narrative headlines, taken from their own source instead of the search
   titles, and add the invitation text under them (research R3). The text is also the sharing
   description.
5. Keywords live in one typed module, and a test fails if a page loses one (research R4).

## Project Structure

```text
specs/004-seo-keywords/   spec.md, plan.md, research.md, data-model.md, quickstart.md, contracts/
contenido.md              approved texts
src/content/              ui.ts, home.ts, projects.ts, keywords.ts (new), profile.ts (new)
src/lib/structured-data.ts
src/layouts/BaseLayout.astro
src/pages/                index.astro, proyectos/[slug].astro
src/styles/global.css
scripts/generate-share-images.mjs
tests/{unit,integration,e2e}/
docs/development.md
```

**Structure Decision**: keep the single Astro project.

## Delivery Phases

Each phase is one reviewable commit; its tests are written and seen failing first.

- **A. Share images and sharing description**: own headline source, invitation text, redrawn
  images.
- **B. Titles and descriptions**: `contenido.md`, `ui.ts`, length and uniqueness tests.
- **C. Visible texts**: technical lines, prose terms, style, keyword test, 320 px and axe.
- **D. Structured data**: one graph per page.
- **E. Verification and documentation**: full quality run, Lighthouse, public validators,
  five-person check (SC-005).

## Test Strategy

| Level       | Covers                                                                      |
| ----------- | --------------------------------------------------------------------------- |
| Unit        | Graph of each page type; title and description limits                       |
| Integration | Each approved term on its page; texts match `contenido.md`; share images    |
| End to end  | Head tags, technical line, one `h1`, 320 px, axe, parseable structured data |
| Manual      | Rich Results Test and validator.schema.org; five-person check               |

The public validators and the five-person check are the owner's to run.

## Complexity Tracking

No violations.
