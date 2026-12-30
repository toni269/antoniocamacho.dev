---
description: 'Task list for natural texts in Spanish and English'
---

# Tasks: Natural Texts in Spanish and English

<!-- cspell:locale en,es -->
<!-- cspell:ignore humanizador hreflang -->

**Input**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Tests**: required (constitution, principle II). Write them first, run them, record the failing
run in `docs/testing.md`, then implement.

**Texts**: no new fact, skill or result beyond the spec's Clarifications; no employer or client
name. Voice samples are never committed. Nothing is published without the owner's approval.

**Commits**: at least one per phase, on `feat/bilingual-natural-texts`. One release, at the end.

## Phase 1: Setup

- [X] T001 Commit the spec documents in `specs/005-bilingual-natural-texts/`
- [X] T002 Run `npm ci` and `npm run quality:full` and record the starting result in `docs/testing.md`

## Phase 2: Foundational

- [X] T003 Write a failing test in `tests/integration/content.test.ts` that each project with a challenge marks it by kind (`data-model.md` `Project.partKind`)
- [X] T004 Add the `challenge` kind in `src/content/projects.ts` and use it instead of the label `'El reto.'` in `src/pages/proyectos/[slug].astro` (`data-model.md` `Project.partKind`)

## Phase 3: User Story 1 - Texts that sound like a person (P1) 🎯 MVP

**Goal**: the Spanish site sounds like the owner.

**Independent test**: the owner and the friend who raised the problem find no artificial sentence.

- [X] T005 [US1] Draft the home texts with the `humanizador` skill and the owner's voice samples, show them before and after and get approval; ask for the samples again if they are gone (FR-002, FR-003, FR-005, FR-006, FR-007, US1.1-US1.3)
- [X] T006 [US1] Draft the three project pages the same way, adding the confirmed migration facts and keeping the owner's and the backend developer's work apart; get approval (FR-004, FR-007, US1.2)
- [X] T007 [US1] Draft search titles, descriptions, invitations, navigation, not-found and photo texts the same way and get approval (`data-model.md` `Page.title`, `Page.description`, `Page.invitation`; FR-001, FR-007)
- [X] T008 [US1] Check the approved keywords of spec 004 against the new texts and ask the owner to keep or drop each unsupported one (FR-016)
- [X] T009 [US1] Write the approved texts in `contenido.md`; in `tests/integration/content.test.ts` let "mentions no costs" accept only «Había que reducir el coste de los mapas» and update the margin note count if it changes; see the tests fail (FR-004, FR-007)
- [X] T010 [US1] Copy the texts into `src/content/home.ts`, `projects.ts`, `ui.ts`, `portraits.ts`, `profile.ts` and `keywords.ts` (`data-model.md` `KeywordSet.terms`; FR-001, FR-016)
- [X] T011 [US1] Update expected texts in `tests/unit/structured-data.test.ts`, `tests/integration/share-images.test.ts` and `tests/e2e/`, run `npm run images:share` and `npm run quality:full` (FR-001, US1.2)
- [X] T012 [US1] Ask the owner to have the friend who raised the problem read the local preview of the home page and one project, and fix what gets flagged, with approval (SC-003)

## Phase 4: User Story 2 - The whole site in English (P2)

**Goal**: every page exists in both languages, English by default.

**Independent test**: browse the English pages without meeting Spanish; change language from any page.

- [X] T013 [US2] Propose the English keywords per page, with "computer engineering degree", and get the owner's approval before any English search text is written (`data-model.md` `KeywordSet.mainTerm`, `KeywordSet.terms`; FR-017)
- [X] T014 [US2] Write a failing test in `tests/integration/configuration.test.ts` that British spelling passes in English content, then set `en-GB` for `content.en.md` and `src/content/en/**` in `cspell.config.json` (FR-008)
- [X] T015 [US2] Translate the approved Spanish texts into British English, review them with the `humanizer` skill, get approval page by page and record them in `content.en.md` (FR-002, FR-003, FR-007, FR-008, US2.3)
- [X] T016 [US2] Write failing tests for the addresses of `contracts/routes.md` in `tests/unit/routes.test.ts` (`data-model.md` `Locale.code`, `Page.id`, `Project.id`; FR-014)
- [X] T017 [US2] Write failing tests in `tests/integration/content.test.ts`: `src/content/en/` equals `content.en.md`, `src/content/es/` equals `contenido.md`, both have the same sections (FR-007, FR-008, SC-002)
- [X] T018 [US2] Write failing browser tests in `tests/e2e/languages.spec.ts`: eight pages, switch visible without scrolling, internal links keep the language, the three old page redirects, two not-found pages, no redirect with a Spanish browser, foreign passages carry `lang` (`data-model.md` `Page.foreignPassage`; FR-009, FR-010, FR-015, SC-001, SC-004, US2.1, US2.2)
- [X] T019 [US2] List the eight pages and both not-found pages in `tests/e2e/accessibility.spec.ts`, light and dark, and see it fail (FR-018)
- [X] T020 [US2] Make Playwright start `wrangler dev` on port 4321 in `playwright.config.ts`, with metrics off (FR-014)
- [X] T021 [US2] Design the language switch as design reference v5 (Penpot), show it to the owner and get approval (FR-009, FR-015)
- [X] T022 [US2] Implement `src/lib/routes.ts` (`data-model.md` `Locale.code`, `Page.id`; FR-014)
- [X] T023 [US2] Move the Spanish modules to `src/content/es/` and create `src/content/en/` with the same types; rename the project identifiers; give the photo alternative text and caption in each language in `src/content/portraits.ts` (`data-model.md` `Page.blocks`, `Project.id`, `Project.headline`, `Project.topic`, `Project.technologies`, `Profile.jobTitle`, `Profile.knowsAbout`, `Profile.location`, `Profile.university`; FR-008)
- [X] T024 [US2] Key `src/lib/page-meta.ts`, `src/lib/structured-data.ts`, `src/pages/sitemap.xml.ts` and `scripts/generate-share-images.mjs` by page id and language through `src/lib/routes.ts`, so they build with the new modules; first write the failing test for eight cards in `tests/integration/share-images.test.ts` and see it fail, then draw the eight images in `public/og/en/` and `public/og/es/` and update `public/og/manifest.json`, keeping the four old ones (`data-model.md` `Page.id`, `Locale.code`; FR-014)
- [X] T025 [US2] Move page markup to `src/components/pages/HomePage.astro`, `ProjectPage.astro` and `NotFoundPage.astro`, receiving the language, including the "Plazo" and "Tecnologías" labels (FR-008)
- [X] T026 [US2] Mark every passage in another language with `lang` in the content modules and page components, starting with the university name in English (`data-model.md` `Page.foreignPassage`; FR-010)
- [X] T027 [US2] Create `src/pages/index.astro`, `404.astro`, `projects/[slug].astro`, `es/index.astro`, `es/404.astro` and `es/proyectos/[slug].astro`, and remove `src/pages/proyectos/` (FR-008, FR-014)
- [X] T028 [US2] Add the approved switch, `lang` and translated header links in `src/layouts/BaseLayout.astro` and `src/styles/global.css` (FR-009, FR-010, FR-015)
- [X] T029 [US2] Add `public/_redirects` with the old page addresses of `contracts/routes.md`, with and without trailing slash (FR-014)
- [X] T030 [US2] Update the existing tests in `tests/` to the new paths and modules, and run `npm run quality:full` (FR-018)

## Phase 5: User Story 3 - Found in the right language (P3)

**Goal**: search engines and shared links use the right language.

**Independent test**: head, site map, structured data and share image of each page match `contracts/seo.md`.

- [X] T031 [US3] Write failing tests for head data in `tests/unit/page-meta.test.ts` and `tests/e2e/discovery.spec.ts` (FR-011, FR-012, US3.1, US3.2)
- [X] T032 [US3] Write failing tests for alternates in `tests/unit/sitemap.test.ts` (FR-013)
- [X] T033 [US3] Write failing tests for both languages in `tests/unit/structured-data.test.ts` (FR-012, SC-005)
- [X] T034 [US3] Write failing tests for the four old image redirects in `tests/e2e/languages.spec.ts`, and keywords per language and length limits in `tests/integration/keywords.test.ts` (`data-model.md` `Page.title`, `Page.description`, `KeywordSet.terms`; FR-012, FR-014, FR-016)
- [X] T035 [US3] Implement canonical, `hreflang` and `og:locale` in `src/lib/page-meta.ts` and `src/layouts/BaseLayout.astro` (FR-011, FR-012)
- [X] T036 [US3] Implement the site map in `src/pages/sitemap.xml.ts` (FR-013)
- [X] T037 [US3] Implement the graphs per language in `src/lib/structured-data.ts` (FR-012)
- [X] T038 [US3] Redraw the share images if any text changed, remove the four old ones and redirect them in `public/_redirects` (FR-012, FR-014)
- [X] T039 [US3] List the eight pages in `lighthouserc.json` and run `npm run audit:lighthouse` (FR-018, SC-006)

## Phase 6: Polish

- [X] T040 Update `README.md`, `docs/development.md` and `docs/testing.md` with the two languages, the redirects and how to add a text, and table in `docs/testing.md` each FR and SC with its test and commit
- [ ] T041 Run `npm run quality:full`, check 320 px and keyboard use, and open one pull request to `develop` when the owner asks
- [ ] T042 (Owner) Follow the manual steps of `specs/005-bilingual-natural-texts/quickstart.md`

## Dependencies

- Setup → Foundational → US1 → US2 → US3 → Polish. The stories are sequential: English is
  translated from the approved Spanish, and search data needs both languages.
- Owner approvals block the work after them: T005 to T008, T013, T015 and T021.
- T013 comes before T015. T021 can be prepared at any time before T028.

## Parallel examples

- US2: T016, T018 and T019 touch different files.
- US3: the four test tasks, then the site map and the structured data.
- US1 has none: each step waits for an approval.

## Strategy

US1 is built and checked first, because it answers the friend's complaint. Nothing is published
until the whole feature is finished.
