---
description: 'Task list for SEO and agreed keywords'
---

# Tasks: SEO and Agreed Keywords

<!-- cspell:locale en,es -->

**Input**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts/](contracts/), [quickstart.md](quickstart.md)

**Tests**: required (constitution, principle II). Write them first, run them, record the failing
run in `docs/testing.md`, then implement. Texts are copied literally from
[contracts/texts.md](contracts/texts.md) and go into `contenido.md` and the content modules in
the same change.

**Commits**: one per phase, on `feat/seo-keywords`.

## Phase 1: Setup

- [X] T001 Run `npm ci` and `npm run quality:full` on `feat/seo-keywords` and record the starting result in `docs/testing.md`

## Phase 2: Foundational

- [X] T002 Create `src/content/profile.ts` with job title, location, university and known topics, taking the values from `contracts/structured-data.md` (`data-model.md` `Person profile.job title`, `Person profile.location`, `Person profile.university`, `Person profile.knows about`); no imports, so the image script can load it

## Phase 3: User Story 1 - Recognize the profile at a glance (P1) 🎯 MVP

**Goal**: titles, descriptions, technical lines and shared links say what each page is about.

**Independent Test**: read the head tags, the first screen and the share image of the four pages.

### Tests

- [X] T003 [P] [US1] Extend `tests/unit/page-meta.test.ts`: title and description lengths, unique values and a non-empty invitation (`data-model.md` `Page meta.title`, `Page meta.description`, `Page meta.invitation`)
- [X] T004 [P] [US1] Update `tests/integration/share-images.test.ts`: heading is the project title, or the job title in lower case for home, and each card carries its invitation (`data-model.md` `Share card.heading`, `Share card.invitation`)
- [X] T005 [P] [US1] Update `tests/e2e/discovery.spec.ts`: `og:description` is the invitation, `meta[name=description]` stays the search description
- [X] T006 [P] [US1] Extend `tests/e2e/design.spec.ts`: one `.topic` paragraph follows the `h1` on the four pages (after `.role` on home), in body size and the muted color

### Implementation

- [X] T007 [US1] In `src/content/ui.ts` set the four titles and descriptions and add `invitation` to `PageMeta` (`data-model.md` `Page meta.invitation`); update "Títulos y descripciones" in `contenido.md` (title, description, invitation per page) and `published()` in `tests/integration/content.test.ts`
- [X] T008 [US1] In `src/layouts/BaseLayout.astro` use the invitation for `og:description`
- [X] T009 [US1] Add the technical lines (`data-model.md` `Page meta.topic`): a cover paragraph after the role line in `src/content/home.ts`, a `topic` field in `src/content/projects.ts`, both in `contenido.md` and `published()` in `tests/integration/content.test.ts`
- [X] T010 [US1] Render the lines with class `topic`: add it to `coverStyles` in `src/pages/index.astro`, place it under the `h1` in `src/pages/proyectos/[slug].astro`, and style it in `src/styles/global.css`
- [X] T011 [US1] In `scripts/generate-share-images.mjs` take headings from `src/content/projects.ts` and `src/content/profile.ts`, draw the invitation with the layout of `contracts/texts.md`, run `npm run images:share`, look at the four PNGs in `public/og/` and commit them with `public/og/manifest.json`

**Checkpoint**: US1 works on its own.

## Phase 4: User Story 2 - Be found by the words people search (P2)

**Goal**: every approved term appears naturally on its page.

**Independent Test**: the keyword test passes and each sentence reads well.

### Tests

- [X] T012 [US2] Create `src/content/keywords.ts` (main term and terms with accepted forms per path, from "Approved Keywords" in `spec.md` and research R4; `data-model.md` `Keyword set.main term`, `Keyword set.terms with accepted forms`) and `tests/integration/keywords.test.ts`: each term appears, ignoring case, in that page's title or visible text; secondary home terms included

### Implementation

- [X] T013 [US2] Apply the home rows of "Prose changes" in `contracts/texts.md` to `src/content/home.ts` and `contenido.md`
- [X] T014 [US2] Apply the Maps, Gallery and Shop rows of "Prose changes" to `src/content/projects.ts` and `contenido.md`

**Checkpoint**: US1 and US2 work.

## Phase 5: User Story 3 - Describe the person and pages to search engines (P3)

**Goal**: the structured data of `contracts/structured-data.md`.

**Independent Test**: each built page has one valid graph.

### Tests

- [X] T015 [P] [US3] Rewrite `tests/unit/structured-data.test.ts` for the home, project and not-found graphs, keeping the escaping and HTTPS cases (`data-model.md` `Person profile.addresses`, `Project work.headline`, `Project work.author`)
- [X] T016 [P] [US3] Update `tests/integration/identity.test.ts` for the new graph and add to `tests/e2e/discovery.spec.ts` that every page has one parseable block with the node types of the contract

### Implementation

- [X] T017 [US3] Make `buildStructuredData` in `src/lib/structured-data.ts` take the page (home, project or none), using `src/content/profile.ts`, `src/content/ui.ts`, `src/content/projects.ts` and `src/content/keywords.ts` (`data-model.md` `Project work.topic`, `Project work.description`, `Project work.about`)
- [X] T018 [US3] Pass the current page to it in `src/layouts/BaseLayout.astro`

**Checkpoint**: the three stories work.

## Phase 6: Verification and Documentation

- [ ] T019 [P] Update "Content and pages" in `docs/development.md`: keywords, invitation text, share images and structured data
- [ ] T020 Run `npm run quality:full`, `npm run audit:lighthouse` and a second `npm run images:share` (no change), check the pages at 320 px, and record the results in `docs/testing.md`
- [ ] T021 (Owner) Follow the manual steps of `specs/004-seo-keywords/quickstart.md`: validators, five-person check, and after publishing the Rich Results Test and LinkedIn Post Inspector

## Dependencies

- T001, T002, then US1, US2, US3 in order. US2 needs the technical lines of US1. US3 needs the
  texts of US1 and the keyword module of US2.
- Within US1: T007 before T008 and T011; T009 before T010 and T011.
- T021 does not block the pull request; its publishing checks run afterwards.

## Parallel Examples

- US1 tests: T003 to T006.
- US3 tests: T015 and T016.
- Implementation tasks share `contenido.md`, so they run one after another.

## Implementation Strategy

MVP is phases 1 to 3. Then add the prose terms, then the structured data, then verify. Stop at
each checkpoint and check the story on its own.
