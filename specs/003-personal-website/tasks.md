---
description: 'Implementation tasks for the personal website'
---

# Tasks: Personal Website

**Input**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/pages.md](contracts/pages.md),
[quickstart.md](quickstart.md). Constitution 2.1.0 applies.

**Tests**: Required (Constitution II). In each story, write the tests, run them and record a
failure caused by missing behavior in `docs/testing.md` before implementing. Missing files or
browsers do not count; add empty interfaces if needed so that assertions run.

**Owner gates**: T013 and T014 need the owner. No component, page layout or style task starts
before T014 is done.

**Commits**: One focused commit per task or small group, Conventional Commits, hooks passing.
Pushing, merging and publishing are not part of these tasks.

## Phase 1: Setup

- [X] T001 Create branch `feat/personal-website` from `develop` and commit the current `contenido.md`, `specs/003-personal-website/`, `cspell.config.json` and `cspell-project-words.txt`
- [X] T002 Add exact versions `@axe-core/playwright` 4.14.1, `@lhci/cli` 0.18.0 and `@cspell/dict-es-es` 3.0.10 as development dependencies in `package.json` and `package-lock.json`
- [X] T003 Add a failing case to `tests/integration/configuration.test.ts`: a misspelled Spanish word in `contenido.md` or `src/content/` is rejected and correct Spanish is accepted
- [X] T004 In `cspell.config.json`, apply the Spanish dictionary (with English) to `contenido.md`, `src/content/**`, `src/pages/**`, `src/components/**` and `tests/**`, and remove the `contenido.md` exclusion (research R8)

## Phase 2: Foundational

**Purpose**: Texts and site data that every story reads, then the design gate.

- [X] T005 Write `tests/integration/content.test.ts`: every published string is in `contenido.md`; every line of it is published or in an explicit list of labels and bracketed notes; no cost words; each project has `team` and `own` parts
- [X] T006 [P] Write `tests/unit/site.test.ts`: HTTPS addresses, and no "Correo" contact link while `Site.email` is absent (`data-model.md` `Site.email`, `Contact link.address`)
- [X] T007 Implement `src/content/site.ts` with `data-model.md` `Site.address`, `Site.LinkedIn`, `Site.GitHub`, `Site.email` and `Contact link.address`
- [X] T008 [P] Implement `src/content/home.ts` with the home texts in the order given by `data-model.md` `Home section.id` and `Home section.blocks`
- [X] T009 [P] Implement `src/content/projects.ts` with `data-model.md` `Project.slug`, `Project.title`, `Project.summary`, `Project.parts` and `Project.technologies`
- [X] T010 [P] Implement `src/content/ui.ts` with navigation labels, not-found texts and, from the titles section, `data-model.md` `Page meta.title` and `Page meta.description`
- [X] T011 Set `site`, `build.format: 'file'` and `trailingSlash: 'never'` in `astro.config.mjs` (research R2)
- [X] T012 [P] Add a 320 px project to `playwright.config.ts` and remove its forced dark color scheme, adjusting `tests/e2e/wip.spec.ts` so it still sets the scheme it needs
- [X] T013 (Owner) Supply two design references and what is liked in each; record them in `specs/003-personal-website/spec.md` under Clarifications
- [X] T014 (Owner approves) Draft the Penpot design reference (home and project page, narrow and wide, link and focus states, type, colors, self-hosted font) and record its version and approval in `specs/003-personal-website/plan.md`; decide there whether the LinkedIn animation stays

**Checkpoint**: Content tests pass; design reference version 1 approved.

## Phase 3: User Story 1 - Understand who he is and contact him (P1) MVP

**Goal**: The new home page replaces the WIP page.

**Independent Test**: A stranger reads the home page for 10 seconds, says what he does and
reaches the contact links.

### Tests

- [X] T015 [P] [US1] Write `tests/e2e/home.spec.ts`: section order, contact links and two-action reach, skip link first, visible focus and no trap, works without scripts, 320 px and 200% text without horizontal scroll, reduced motion, no external requests
- [X] T016 [P] [US1] Write `tests/e2e/not-found.spec.ts`: unknown address returns 404 with the not-found text, "Volver al inicio" and "Ir a contacto", and is not indexable
- [X] T017 [P] [US1] Write `tests/e2e/accessibility.spec.ts`: axe with the tags in research R7 reports zero violations on `/` and the not-found page

### Implementation

- [X] T018 [US1] Implement `src/layouts/BaseLayout.astro`: `lang="es"`, "Saltar al contenido", header navigation, landmarks, existing structured data
- [X] T019 [US1] Implement tokens, typography, focus and responsive rules from the approved design in `src/styles/global.css`, adding the chosen font files under `src/assets/fonts/`
- [X] T020 [US1] Implement `src/components/ContactLinks.astro` from `data-model.md` `Contact link.label` and `Contact link.address`
- [X] T021 [US1] Implement `src/pages/index.astro` with the six sections, `#contacto` and project summaries whose links are described by their project title (`contracts/pages.md`)
- [X] T022 [US1] Add `src/components/Portrait.astro` rendering nothing without a file, per `data-model.md` `Portrait.file` and `Portrait.alternative text`, with reserved size and high priority when present
- [X] T023 [US1] Confirm the not-found heading text with the owner, then implement `src/pages/404.astro`
- [X] T024 [US1] Remove the WIP page remains: `src/content/wip.ts`, `tests/e2e/wip.spec.ts`, and, unless T014 keeps the animation, `src/components/LinkedInLink.astro`, `src/scripts/linkedin-link.ts`, `src/lib/linkedin-motion.ts`, `src/assets/linkedin.svg`, `tests/unit/linkedin-motion.test.ts`, `tests/integration/linkedin-launch.test.ts`, `tests/e2e/linkedin-motion.spec.ts`

**Checkpoint**: Home page complete and testable on its own. Project links lead nowhere until
phase 4.

## Phase 4: User Story 2 - Read a project and return (P2)

**Goal**: Three project pages separating team work from his own.

**Independent Test**: Open each project from home, tell both parts apart, move to the others
and return.

### Tests

- [X] T025 [P] [US2] Write `tests/e2e/projects.spec.ts`: the three addresses answer 200 without redirect, labelled team and own parts, "Volver al inicio", "Ir a contacto" in two actions, links to the other two projects, keyboard, 320 px, no script
- [X] T026 [US2] Extend `tests/e2e/accessibility.spec.ts` to the three project pages

### Implementation

- [X] T027 [US2] Add the approved label "Lo que hicimos." and check the parts of each entry in `src/content/projects.ts` against `data-model.md` `Project.parts`
- [X] T028 [US2] Implement `src/pages/proyectos/[slug].astro` for `data-model.md` `Project.slug`, ending with the other two titles as links
- [X] T029 [US2] (Only if useful) Propose a diagram and its alternative text to the owner; if approved, add it under `src/assets/diagrams/` and record the text in `contenido.md`

**Checkpoint**: Stories 1 and 2 work together.

## Phase 5: User Story 3 - Be found by name and shared (P3)

**Goal**: Correct search and share information on every page.

**Independent Test**: Inspect the built pages and share images; validate the structured data.

### Tests

- [X] T030 [P] [US3] Write `tests/unit/page-meta.test.ts`: unique title and description, absolute canonical and image addresses (`data-model.md` `Page meta.path`, `Page meta.share image`)
- [X] T031 [P] [US3] Extend `tests/unit/structured-data.test.ts` and `tests/integration/identity.test.ts` to expect LinkedIn and GitHub in `sameAs`
- [X] T032 [P] [US3] Write `tests/e2e/discovery.spec.ts`: head tags of the four pages, `/sitemap.xml`, `/robots.txt`, share images of 1200×630
- [X] T033 [P] [US3] Write `tests/integration/share-images.test.ts`: the committed images match the current names and titles

### Implementation

- [X] T034 [US3] Implement `src/lib/page-meta.ts` and use it in `src/layouts/BaseLayout.astro`
- [X] T035 [P] [US3] Add GitHub to `sameAs` in `src/lib/structured-data.ts`
- [X] T036 [P] [US3] Implement `src/pages/sitemap.xml.ts` and `public/robots.txt`
- [X] T037 [US3] Implement `scripts/generate-share-images.mjs` with its npm script in `package.json`, and commit the images and their text manifest under `public/og/` (research R4)

**Checkpoint**: All three stories work.

## Phase 6: Verification and Documentation

- [X] T038 Add `lighthouserc.json` and the `audit:lighthouse` script in `package.json` (mobile, three runs, 0.95 minimum, four pages, installed Google Chrome); record results in `docs/testing.md` and fix what falls short
- [X] T039 [P] Update `README.md` and `docs/development.md`: content editing, pages, share images, audits, removed WIP behavior, and `not_found_handling` as a hosting step still pending
- [X] T040 Run `npm run quality:full` and `npm run audit:lighthouse` from a clean install and record the output in `docs/testing.md`
- [ ] T041 (Owner) Follow the manual steps of `specs/003-personal-website/quickstart.md`: keyboard, Orca with Firefox, phone screen reader, share images, 10-second check with five people
- [X] T042 Compare each page with the approved design reference and record the result in `docs/testing.md`

## Dependencies

- Phase 1, then phase 2. T005 and T006 before T007–T010.
- T013 then T014; T014 blocks T018–T029, T034's layout edit and T037.
- US1 before US2 (shared layout). US3 needs the pages of US1 and US2.
- Without the design: T001–T013, then T030, T031, T035 and T036 can proceed.
- Publishing also needs CI (plan, Complexity Tracking); it is a separate feature.

## Parallel Examples

- Foundational: T008, T009 and T010.
- US1: T015, T016 and T017.
- US2: only one test file besides the shared audit, so run it in order.
- US3: T030–T033, then T035 and T036.

## Implementation Strategy

MVP is phases 1–3: the home page with contact. Then add project pages, then discovery, then
full verification. Stop at each checkpoint and check the story on its own.

## Phase 7: Definitive Design (2026-12-27)

- [X] T043 Apply design reference v4 and the new introduction, tests first (`tests/e2e/design.spec.ts`, `src/styles/global.css`, `contenido.md`, `src/content/home.ts`), and redraw the share images
- [ ] T044 (Owner) Supply the photos, and approve one description and caption for each
- [ ] T045 [US1] Show the portrait beside the introduction, rotating as FR-027, tests first
- [X] T046 Apply the approved order of the home and project pages, tests first (`src/pages/index.astro`, `src/pages/proyectos/[slug].astro`, `contenido.md`, `src/styles/global.css`)

Notes (2026-12-27): T013 and T014 were met by the owner's definitive brief and their choice
among HTML mockups, used instead of a Penpot file. T029: no diagram proposed, the texts explain
the projects without one.

Deferred (2026-12-27): the owner closed the implementation and will publish without a photo, so
T044 and T045 stay open for later. T041, the owner's manual review, is not recorded as done.

Closed (2026-12-28): the owner closed the spec and postponed the screen reader review (Orca and
phone). SC-004 is therefore met only for the automated audit. T041, T044 and T045 stay unchecked
as pending work outside this spec.
