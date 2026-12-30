# Implementation Plan: Natural Texts in Spanish and English

<!-- cspell:locale en,es -->
<!-- cspell:ignore claude humanizador hreflang -->

**Branch**: `feat/bilingual-natural-texts` | **Date**: 2026-12-30 | **Spec**: [spec.md](spec.md)

**Status**: Approved on 2026-12-30

## Summary

Rewrite the Spanish texts in the owner's voice, translate them into British English, and publish
English at the default addresses and Spanish under `/es`. One route table drives links,
metadata, structured data, site map and share images. The site stays static, with no client
script.

## Technical Context

**Language/Version**: TypeScript 6.0.3, Node 24.22.0

**Primary Dependencies**: Astro 7.5.3, Tailwind CSS 4.3.3, wrangler 4.177.0; nothing new

**Storage**: N/A (texts in the repository)

**Testing**: Vitest 5.0.5, Playwright 1.64.1, Lighthouse CI

**Target Platform**: static assets on Cloudflare Workers

**Project Type**: static website

**Performance Goals**: 95 or more in the four Lighthouse categories on eight pages

**Constraints**: no client script, no tracking, 320 px width, current addresses keep working

**Scale/Scope**: four pages in two languages, plus two not-found pages

## Constitution Check

| Principle                    | Before research | After design | Note                                                 |
| ---------------------------- | --------------- | ------------ | ---------------------------------------------------- |
| I Specification and approval | Pass            | Open         | Plan approval and the points under Open items        |
| II Test-first                | Pass            | Pass         | Failing test before each phase                       |
| III Design source of truth   | Open            | Open         | The switch needs design reference v5; blocks phase C |
| IV Documentation             | Pass            | Pass         | Phase F                                              |
| V Focused commits            | Pass            | Pass         | At least one commit per phase                        |
| VI Quality gates             | Pass            | Pass         | Existing hooks and CI                                |
| VII Portfolio and cost       | Pass            | Pass         | No new cost                                          |
| VIII Owner-built pipelines   | Pass            | Pass         | The workflow is not changed                          |

## Decisions

See [research.md](research.md). Contracts: [routes.md](contracts/routes.md) and
[seo.md](contracts/seo.md). Entities: [data-model.md](data-model.md).

## Project Structure

```text
src/
├── content/
│   ├── en/            # home, projects, ui, keywords, profile
│   └── es/            # the same modules, same types
├── components/pages/  # HomePage, ProjectPage, NotFoundPage
├── lib/routes.ts      # page id and language to address
└── pages/
    ├── index.astro, 404.astro, projects/[slug].astro
    └── es/index.astro, es/404.astro, es/proyectos/[slug].astro
public/
├── _redirects
└── og/en/, og/es/
contenido.md           # approved Spanish texts
content.en.md          # approved English texts
```

**Structure Decision**: single static project; page markup is written once and receives the
language.

## Writing tools and audit

Spanish texts are reviewed with the `humanizador` skill and English texts with the `humanizer`
skill, both in `.claude/skills/` (FR-002). Lighthouse measures SC-006.

## Phases

Each phase starts with a failing test and ends with `npm run quality:full`. The whole feature is
published once, at the end.

- **A. Spanish rewrite**: drafts with the voice samples, owner approval, `contenido.md` and
  content modules, reading by the friend who raised the problem. The "mentions no costs" test
  allows only the approved sentence.
- **B. English texts**: British spell checking first, keywords approved first, then translation and approval,
  `content.en.md`.
- **C. Two languages**: route table and everything keyed by it, photo texts per language, share images, shared page components, Spanish moved to `/es`, redirects,
  the switch after design reference v5 is approved. Browser tests run against `wrangler dev`.
- **D. Search**: head, structured data, site map, Lighthouse addresses.
- **E. Documents**: README, `docs/`, test evidence.

## Risks

- The root changes language: search results may vary for some weeks. Publish everything at once
  and resubmit the site map.
- Browsers cache permanent redirects, so going back is slow for past visitors.
- `wrangler dev` replaces `astro preview` in browser tests. Redirects and nested not-found pages
  were checked with it locally on 2026-12-30.

## Owner decisions (2026-12-30)

- Plan approved, with the English addresses `/projects/maps`, `/projects/gallery` and
  `/projects/shop`.
- The plan to strengthen PHP and then Laravel is not told on the site.
- The `humanizador` and `humanizer` skills are part of the project.

## Open items

1. The owner approves the switch design before it is built in phase C.

## Complexity Tracking

No violations to justify.
