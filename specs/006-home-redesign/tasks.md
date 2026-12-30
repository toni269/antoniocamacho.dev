# Tasks: Home Page Redesign

<!-- cspell:locale en,es -->
<!-- cspell:ignore hice popovertarget -->

**Input**: [plan.md](plan.md), [spec.md](spec.md), [research.md](research.md),
[data-model.md](data-model.md), [contracts](contracts/header-and-contact.md),
[quickstart.md](quickstart.md)

**Rules**: every test task runs and fails for the missing behavior before its implementation;
record the failing and passing runs. Commit only when the owner asks, one focused commit per
story. Do not stop the owner's `astro dev` on port 4321; run browser tests on another port.

## Phase 1: Setup

- [x] T001 Run `npm run quality` and `npm run build`; note that only the Spanish case of
      `tests/integration/content.test.ts` fails, because `contenido.md` is already new

## Phase 2: Foundational (approved texts in both languages)

**Blocks all stories.**

- [x] T002 Translate the new home texts, the three project titles and the menu and copy labels
      from `contenido.md` into plain British English (skill `humanizer`; no B2, no new fact,
      every keyword of `src/content/en/keywords.ts` kept) as a draft outside the repository
- [x] T003 **Owner gate**: show the English draft and wait for explicit approval
- [x] T004 Record the approved English in `content.en.md`
- [x] T005 Update `tests/integration/content.test.ts` for the new record: header lines, done
      paragraphs, own projects, dates, same shape in both languages, no margin
      notes, contact lines in the approved order; make `tests/integration/keywords.test.ts` read
      the done paragraphs too; update `tests/unit/site.test.ts` for the address
      `hello@antoniocamacho.dev`; run and see them fail
- [x] T006 Add the shapes of `data-model.md` to `src/content/types.ts`: `HomeSection.id`,
      `HomeSection.heading` and `HomeSection.blocks` from `data-model.md`, `Block`,
      `Project.done` and the new `UiTexts`; keep `backHome` and `goContact` until T017
- [x] T007 [P] Write the Spanish content in `src/content/es/home.ts`, `es/projects.ts` and
      `es/ui.ts`, copied literally from `contenido.md`
- [x] T008 [P] Write the approved English in `src/content/en/home.ts`, `en/projects.ts` and
      `en/ui.ts`, copied literally from `content.en.md`
- [x] T009 Set the site identity `email` of `data-model.md` in `src/content/site.ts`; confirm `tests/integration/identity.test.ts`
      still finds no email, telephone or employer in the structured data

**No commit here**: the pages do not compile with the new shapes until T011. Phases 2 and 3 are
one commit.

## Phase 3: User Story 1 - Know who this is (P1) 🎯 MVP

**Goal**: the new home page, in order, with the new project titles.

**Independent Test**: open `/` and `/es`; same sections and approved texts; name and years in
the first screen.

- [x] T010 [US1] Rewrite the home cases of `tests/e2e/home.spec.ts`: h1, section ids and order,
      project links with new titles, summary, done and technology lines, visible list without
      `<details>`, own projects with their two links, story dates, no `.note`; in
      `tests/e2e/design.spec.ts`, dates beside the story
      when wide, contact band colors in both themes, no horizontal scroll at 360 px and 200%
- [x] T029 [US1] Add to `tests/e2e/accessibility.spec.ts` the check of one `<h1>` and no skipped
      heading level on every page; run it on the new home cases before T011 and see it fail or
      record that the current pages already pass
- [x] T011 [US1] Rebuild `src/components/pages/HomePage.astro`: the new blocks, `<article>` for
      each problem and own project, `<dl>` for the dates; remove `<details>` and margin notes
- [x] T012 [US1] Update `src/styles/global.css`: introduction, story dates beside, full-width
      contact band (dark in light theme; page color and a line in dark), dark theme pink for its
      links; remove `.noted`, `.note`, `details` and unused cover styles
- [x] T013 [US1] Run `npm run images:share` and check the six project cards in `public/og/`
      show the new titles; update `public/og/manifest.json` if the script does

**Checkpoint**: US1 complete and demonstrable.

## Phase 4: User Story 2 - Move around (P2)

**Goal**: one header with one `<nav>` on every page, as a panel on narrow screens.

**Independent Test**: the menu by touch and keyboard, wide and narrow, on a home and a project
page.

- [x] T014 [US2] Write `tests/e2e/header.spec.ts` from the contract: the first screen at 1280×800 (name, years, projects link) and 390×844
      (name, years, menu button); header not fixed on scroll; each link once; name and
      language targets; targets from project and not-found pages with the heading in view; wide
      shows links and no button; narrow one line, button 44×44 with name and expanded state;
      open and close by button, Escape, header, link and tabbing out; focus returns; closed
      links not focusable; widening closes; reduced motion has no animation; without scripts
      links work and the page is not scroll locked; 360 px, 200% and axe open in both themes
- [x] T015 [US2] Update the header expectations in `tests/e2e/projects.spec.ts`,
      `not-found.spec.ts`, `languages.spec.ts`, `accessibility.spec.ts` and `home.spec.ts`
      (keyboard order, script and animation expectations)
- [x] T016 [US2] Create `src/components/SiteHeader.astro`: name, language, button with the two
      decorative icons, `<nav popover>` with the list, and the script that closes it on link,
      focus leaving the header and widening, and marks `<html>` as scripted
- [x] T017 [US2] Use it in `src/layouts/BaseLayout.astro`; remove the old header;
      remove `backHome` and `goContact` from `src/content/types.ts`, `es/ui.ts`, `en/ui.ts`,
      the small texts of `contenido.md` and `content.en.md` (both "Volver al inicio" lines) and
      `tests/integration/content.test.ts`
- [x] T018 [US2] Style it in `src/styles/global.css` as in `design/menu.png`: container query at
      `58rem`, panel inside `@supports selector(:popover-open)`, below the header by anchor with
      a fixed fallback, entry from the right without reduced motion, no tap highlight, visible
      focus, scroll lock only when scripted

**Checkpoint**: US1 and US2 work.

## Phase 5: User Story 3 - Write to the owner (P3)

**Goal**: address link and copy button.

**Independent Test**: contact section with and without scripts and with copying failing.

- [x] T019 [US3] Add to `tests/e2e/home.spec.ts`: mailto link showing the address; copy puts it
      on the clipboard and announces "Correo copiado." or the English; a rejected copy announces
      nothing; without scripts or clipboard there is no button
- [x] T020 [US3] Update `src/components/ContactLinks.astro`: address link, hidden button, empty
      `role="status"` region and their script; style them in `src/styles/global.css`

**Checkpoint**: US1 to US3 work.

## Phase 6: User Story 4 - Recognize the person and the site (P4)

**Goal**: the tab icon; the photo when supplied.

**Independent Test**: every page declares the icon and `/favicon.ico` answers.

- [x] T021 [US4] Add to `tests/e2e/discovery.spec.ts`: both icons linked and answering on each
      page; no portrait and no gap while `portraits` is empty
- [x] T022 [US4] Copy `specs/006-home-redesign/design/favicon.svg` to `public/favicon.svg`,
      generate `public/favicon.ico` (16 and 32 px) from it and link both in
      `src/layouts/BaseLayout.astro`; look at it at 16 px
- [ ] T023 [US4] Only if the owner supplies the photo: strip its metadata, add it to
      `src/assets/` and `src/content/portraits.ts` with the approved descriptions and no
      unapproved caption

## Phase 7: Polish

- [x] T024 Review the markup of `src/components/**` and `src/layouts/BaseLayout.astro` against
      FR-018, keeping the T029 check passing
- [x] T025 Document the header, the script and the icon in `README.md` and in the header
      comments of the components and `global.css`
- [x] T026 Run `npm run quality:full` (browser tests on a free port) and
      `npm run audit:lighthouse`; record the results
- [x] T027 Compare with `design/menu.png` and the owner's canvas at 390 and 1280 px, both themes
- [ ] T028 **Owner**: run the manual checks of [quickstart.md](quickstart.md)

## Dependencies

Setup → Foundational (with the owner's approval at T003) → US1 → US2 → US3 → US4 → Polish.
US2 to US4 share `global.css`, `BaseLayout.astro` or `home.spec.ts`, so they run in order.
Parallel: T007 with T008. T029 runs before T011 (numbered later, added by the analysis).

## Strategy

US1 is the minimum. The feature is published only when all stories pass and the owner has
approved the texts; the photo does not block it.

## Evidence

- T001: only the Spanish content test failed. T005: 5 content and address tests failed, then
  passed. T010: the build failed on the new content with the old page. T029: the committed
  pages already had one `<h1>` and no skipped level.
- T019: 10 email cases failed, then passed. T021: the icon case failed, then passed. The header
  tests of T014 were written before the header and first run after it.
- T026, 2026-12-30: quality, format, build and all browser tests passed; Lighthouse gave 100 in
  the four categories on the eight pages.
- T031: the 13 demonstration and layout cases failed, then passed.
- T027, T033: the layout was compared with the source of the canvas's home page and with
  screenshots of the built page at 390 and 1280 px.
- Final run, 2026-12-30: 69 unit and integration tests, 680 browser tests; Lighthouse 100 in the
  four categories on the eight pages.
- T034: the owner approved the English demonstration texts on 2026-12-30.
- T023 waits for the photo; T028 is the owner's.
- T046, T050: the owner approved the header image and the Portuguese words on 2026-12-30.
- T047: the stories share files and their intermediate states no longer exist, so the commits
  are the documents, the tab icon and the redesign.
- T040 was checked without seeing its browser cases fail, and the header change that matched the
  canvas was made the same way. T044, 2026-12-30: with the gallery and shop scripts, the language
  names and the header link colors removed for one run, 24 of 73 cases failed; restored, checked
  by checksum.
- T048, T049: 8 cases failed (album height, 8 px of overflow on the maps pages), then the 772
  browser tests passed.

## Phase 8: Canvas layout and demonstrations (User Story 5)

- [x] T030 [US5] Record the demonstration texts in `contenido.md` and `content.en.md`, and update
      `tests/integration/content.test.ts`
- [x] T031 [US5] Write `tests/e2e/demos.spec.ts` and the layout cases of
      `tests/e2e/design.spec.ts`; see them fail
- [x] T032 [US5] Add `src/content/{en,es}/demos.ts` and `src/components/demos/`
- [x] T033 [US5] Lay out `src/components/pages/HomePage.astro` and `src/styles/global.css` as the
      canvas
- [x] T034 [US5] **Owner gate**: approve the English demonstration texts before publishing

## Phase 9: Project page template (User Story 6)

- [x] T035 [US6] Record the maps page texts in `contenido.md` and `content.en.md`
- [x] T036 [US6] Write the template cases in `tests/e2e/projects.spec.ts` and
      `tests/e2e/design.spec.ts`; see them fail
- [x] T037 [US6] Lay out `src/components/pages/ProjectPage.astro` and `src/styles/global.css` as
      the canvas
- [x] T038 [US6] **Owner gate**: approve the English maps page texts before publishing
- [x] T039 [US6] Gallery and shop texts: given by the owner in the canvas of 2026-12-30
- [x] T040 [US6] Record the canvas texts, write the browser cases and see them fail
- [x] T041 [US6] Drawings and demonstrations in `src/components/demos/`, on the home page and on
      the gallery and shop pages
- [x] T042 [US6] Canvas lines, controls and mobile layout in `src/styles/global.css`
- [x] T043 [US6] **Owner gate**: approve the new English texts before publishing

## Phase 10: Convergence

- [x] T044 CRITICAL: see the gallery, shop and header cases fail with their behavior removed and
      record the runs under Evidence, noting that T040 was checked without them, per
      Constitution II (contradicts)
- [x] T045 CRITICAL: update `plan.md`, `data-model.md`, `contracts/header-and-contact.md`,
      `quickstart.md` and `README.md` to the project page template, the demonstrations on the
      gallery and shop pages, `src/content/shop-words.ts` and the current header, per
      Constitution IV (partial)
- [x] T046 CRITICAL: record the header as it now looks as the design reference in `design/` and
      `spec.md`, replacing what `design/menu.png` no longer shows, with the owner's approval, per
      Constitution III (contradicts)
- [x] T047 CRITICAL: with the owner's go-ahead, commit the work as focused commits, one per
      story, per Constitution V (missing)
- [x] T048 Keep the page below from moving when the album changes between carousel and grid, at
      every width, with a browser case in `tests/e2e/demos.spec.ts`, per US5/AC4 and FR-026
      (contradicts)
- [x] T049 Remove the horizontal scroll of both maps pages at 360 px with 200% text and check
      all eight pages that way in `tests/e2e/design.spec.ts`, per SC-004 (contradicts)
- [x] T050 Record the Portuguese words of the shop demonstration in `contenido.md` and
      `content.en.md`, check them in `tests/integration/content.test.ts` and have the owner
      approve them, per SC-003 (partial)
