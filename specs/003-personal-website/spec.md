# Feature Specification: Personal Website

<!-- cspell:ignore maggieappleton sarasoueidan ohhelloana quedo tranquilo entender cómo funciona -->

**Feature Branch**: `feat/personal-website`

**Created**: 2026-12-26

**Status**: Closed on 2026-12-28 — implemented and published. The owner postponed the screen
reader review of SC-004; it has not been done. The other manual checks (T041) and the portrait
(T044, T045) are not done either.

**Input**: User description (Spanish, summarized here only where noted): "Web personal de Antonio
Camacho Mira, desarrollador frontend. Sustituye la página WIP actual de antoniocamacho.dev."
The goal is that someone in HR, or a technical lead, who searches the owner's name or receives
the link understands who he is and wants to interview him. It is an "about me" site that reads
as a narrative, not an online résumé.

## Clarifications

### Session 2026-12-27

- Q: Which design references guide the design? → A: So far only what to avoid: anything that
  looks like a template or AI-made, identical cards in a grid, alternating color bands, flat
  filler drawings, and giant headlines with a button below. Positive references are **pending**
  and must be supplied before the design reference of FR-018 is drafted.
- Q: Are the listed assumptions accepted? → A: Yes, all six.
- Q: Does the content wait for the visual design? → A: No. The owner asked to focus on content
  now and design later. Pages are first built with browser default styles (design reference
  v0); FR-016 to FR-018 and FR-026 apply to the later design.
- Q: Which design is used while there are no references? → A: The owner asked for a generic
  one chosen by the implementer to be attractive to HR readers. It is provisional.
- Q: Which typeface and colors, and is there a dark theme? → A: IBM Plex with the "Bosque"
  palette, in light and dark themes. The theme follows the device preference, with no button
  (implementer's recommendation, applied as the owner did not choose otherwise). Dark mode is
  now in scope; this replaces the earlier exclusion and assumption.
- Q: Which design is final? → A: The owner's definitive brief of 2026-12-27, which replaces every
  earlier reference. Base: maggieappleton.com/about (life told in prose, photo beside, air) and
  sarasoueidan.com (direct greeting, large introduction, careful accessibility); from
  ohhelloana.blog/about only the honest, captioned photos. Text in a column on the left with the
  photo beside it (after the introduction on narrow screens), projects as a plain list, one accent
  color for links, hierarchy by type and space, no cards, shadows, decorative icons, giant headline
  or cover button, and a background that is neither gray nor light cream. The owner chose proposal A
  of two: Schibsted Grotesk on blue with a raspberry accent.
- Q: How does the site introduce the owner? → A: "Desarrollador frontend", then "No me quedo
  tranquilo hasta entender cómo funciona algo.", then the line about the current work.
- Q: What order does a reader who may hire the owner need? → A: After a design review on
  2026-12-27 the owner approved: introduction, a sentence linking to projects, story and contact,
  the three projects with their technologies, the story, how I work, outside work and contact.
  "También he trabajado en" opens on demand. Two facts repeat as margin notes on wide screens. A
  project page opens with its challenge (or its summary), then the owner's own work, marked by an
  accent line, then the rest, with deadline and technologies beside it. This replaces the earlier
  section order and the "Leer la historia completa" links.
- Q: Can the site be published without the email address or the portrait? → A: Yes. It is
  published without the "Correo" link and without the portrait, leaving no visible gaps; both
  are added later.
- Q: What addresses do the three project pages have? → A: `/proyectos/mapas`,
  `/proyectos/galeria` and `/proyectos/tienda`.
- Q: Does a project page link to the other projects? → A: Yes, it ends with the titles of the
  other two as text links.
- Q: Which screen readers are used for the manual review? → A: Orca with Firefox on the owner's
  computer, and the screen reader of the owner's phone (VoiceOver or TalkBack).
- Q: What image appears when a link is shared while there is no portrait? → A: A text-only
  image for each page, with the owner's name and that page's title, in the site's style.

## User Scenarios & Testing _(mandatory)_

The site language is Spanish. Audiences:

- **HR reader**: spends about one minute. Wants to know who he is, what he does and how to
  contact him.
- **Technical lead**: wants to see which problems he solved and what his own part was.

### User Story 1 - Understand who Antonio is and contact him (Priority: P1)

A visitor opens the home page, understands who Antonio is and what he does, and can reach
him through a contact link.

**Why this priority**: It is the reason the site exists and is a usable product on its own.

**Independent Test**: Show the home page to someone who does not know him; after 10 seconds
they state his occupation. Then ask them to reach the contact options.

**Acceptance Scenarios**:

1. **Given** a visitor on the home page, **When** it loads, **Then** they see, in this order:
   cover, his story, three projects, how he works, outside work, and contact.
2. **Given** any page, **When** the visitor wants to contact him, **Then** they reach the
   contact links in at most two actions.
3. **Given** a keyboard-only visitor, **When** they move through the page, **Then** every
   control is reachable and operable, focus is always visible and never trapped.
4. **Given** scripting is disabled, **When** the page loads, **Then** all content and links
   remain readable and usable.

---

### User Story 2 - Read a project in depth and return (Priority: P2)

A technical lead opens one of the three projects (maps, property gallery, online store),
reads what the team did and, separately, what Antonio did, and returns to the home page.

**Why this priority**: It provides the evidence that turns interest into an interview.

**Independent Test**: From the home page open each project page, identify the team's work and
his own work, and return to the home page using the page's own navigation.

**Acceptance Scenarios**:

1. **Given** the home page, **When** the visitor chooses a project, **Then** its own page opens.
2. **Given** a project page, **When** it is read, **Then** the team's work and Antonio's work
   are presented as distinct, labelled parts.
3. **Given** a project page reached directly from a shared link or search result, **When** the
   visitor wants the rest of the site, **Then** they can go to the home page and to contact.
4. **Given** a visitor at the end of a project page, **When** they want to keep reading,
   **Then** they can open either of the other two projects from a link with its title.

---

### User Story 3 - Find the site by name and share it (Priority: P3)

Someone searches "Antonio Camacho Mira" or pastes the link into a message.

**Why this priority**: It brings visitors in, but depends on the pages existing.

**Independent Test**: Inspect each page's search and sharing information, validate it, and
preview a shared link.

**Acceptance Scenarios**:

1. **Given** a search service reads any page, **When** it processes it, **Then** it finds a
   distinct title and description, the full name, and that the page may be indexed.
2. **Given** a page link is shared, **When** the preview is generated, **Then** it shows a
   title, description and image that correspond to that page.

### Edge Cases

- At 320 px width or with text enlarged to 200%, nothing is clipped or needs horizontal
  scrolling.
- If an image fails to load, its text alternative is available and the layout does not shift.
- With reduced motion requested, no non-essential motion occurs.
- An address that does not exist shows a page that leads back to the home page.
- If a required text is absent from the content source, it is visibly flagged during
  development and the site is not published with it.

## Requirements _(mandatory)_

### Functional Requirements

**Content and structure**

- **FR-001**: The site MUST replace the current WIP page with a home page and one page for
  each of three projects: maps, property gallery and online store.
- **FR-024**: The project pages MUST be published at `/proyectos/mapas`, `/proyectos/galeria`
  and `/proyectos/tienda`.
- **FR-025**: Each project page MUST end with text links to the other two projects, labelled
  with their titles from `contenido.md`.
- **FR-002**: The home page MUST present, in order: cover, story, the three projects, how he
  works, outside work, and contact.
- **FR-003**: Each project page MUST separate what the team did from what Antonio did.
- **FR-004**: All texts MUST come literally from the owner's `contenido.md`, without rewriting,
  summarizing or adding text. This includes titles, descriptions, link labels and image
  alternative texts. Any missing text MUST be flagged and asked for.
- **FR-020**: Bracketed notes in `contenido.md` are instructions, not publishable text.
- **FR-021**: The home page MUST include every block of `contenido.md` under its cover, story,
  projects (with the "También he trabajado en" list), how he works (with "Hacia dónde voy"),
  outside work and contact parts.
- **FR-005**: Every page MUST offer a way back to the home page (except the home page itself)
  and a way to reach contact.
- **FR-006**: Contact MUST be offered only through links; there MUST be no form.
- **FR-007**: Published content, including images, their file names and hidden metadata, MUST
  NOT contain client names or cost figures.
- **FR-008**: The site MUST NOT say he is looking for work, and MUST NOT publish a phone
  number, postal address or link to a résumé.

**Accessibility and resilience**

- **FR-009**: The whole site MUST be usable by keyboard, with always-visible focus and no
  focus traps.
- **FR-010**: Every page MUST meet WCAG 2.2 level AA and respect the reduced-motion preference.
- **FR-011**: Every page MUST work from 320 px width upwards.
- **FR-012**: All content and navigation MUST be available without scripting.
- **FR-013**: Images MUST reserve their space before loading. Those visible on first view
  MUST load first; the rest MUST be deferred until needed.

**Discovery**

- **FR-014**: Pages MUST be indexable and carry the information needed to be found by the
  full name and to show a correct preview when shared.
- **FR-026**: Each page's share preview image MUST be text only, showing the owner's name and
  that page's title from `contenido.md`, in the site's visual style.
- **FR-015**: Existing identity information (name, site and LinkedIn profile, from feature 001) MUST be preserved and MUST stay consistent with the visible content.

**Visual design**

- **FR-016**: The design MUST look made by a person for this person. Typography and text lead;
  every visual element MUST carry information.
- **FR-017**: The design MUST NOT use: a huge headline with a button and photo beside it,
  identical cards in a grid, alternating color bands, geometric filler illustrations,
  gradients, decorative icons, or scroll animations.
- **FR-018**: The visual direction MUST be defined from references chosen by the owner and
  approved by him, as a versioned design reference, before any component is built.
- **FR-023**: Contact link labels MUST be "Correo", "LinkedIn" and "GitHub"; the GitHub
  destination is `https://github.com/toni269`. Until the owner supplies the email address, the
  "Correo" link MUST be omitted.
- **FR-027**: With more than one portrait, each load of the home page MUST show one at random,
  never the last one shown, without changing it while reading; all share one proportion with
  reserved space, only the shown file is downloaded, and each has its own description and a short
  caption approved by the owner. Without scripting, or with a single photo, the mug photo shows.
  Waits for the owner's photos.
- **FR-019**: The portrait, once supplied, MUST be the owner's photo with the mug. Until then
  every page, including its share preview, MUST look complete without it. No client screenshots
  exist or may be used. A project page MAY include an original diagram only if it explains
  something concrete; otherwise it is text only. Diagrams and their alternative texts MUST be
  approved by the owner.
- **FR-022**: Published text MUST NOT mention costs.

### Out of Scope

Blog, English version, theme switch button, analytics, cookies and contact form.

### Superseded Behavior

This feature replaces the WIP page's messages and Design Baseline v3 of feature 001, including
the LinkedIn halo and rocket interaction (features 001 and 002). Following the device's light or
dark preference is kept. Their tests are updated accordingly.

### Content Gaps

To be supplied by the owner. The email address and portrait were deferred on 2026-12-27 and
do not block planning or publishing:

- Email address.
- The original portrait image file.
- Alternative text for any diagram, proposed once it exists and approved by the owner.

### Key Entities

- **Home section**: one of the six ordered parts of the home page and its texts.
- **Project**: title, summary shown on the home page, team's work, owner's work, images.
- **Contact link**: label and destination.
- **Page sharing information**: title, description and preview image per page.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: After 10 seconds on the home page, at least 4 of 5 people who do not know him
  correctly say what he does.
- **SC-002**: Contact is reachable from every page in at most two actions.
- **SC-003**: Every page of the production build scores 95 or more on mobile in all four
  Lighthouse categories (the measure named by the owner).
- **SC-004**: An automated accessibility audit reports zero errors on every page, and a manual
  review by keyboard, with Orca and Firefox, and with the screen reader of the owner's phone
  finds no blocking problem.
- **SC-005**: A reader can state, for each project, what the owner did as distinct from the team.
- **SC-006**: 100% of published text matches `contenido.md`, with no missing-text flags left.
- **SC-007**: Every page works without scripting and at 320 px with no horizontal scrolling.

## Assumptions

The owner approved all of these on 2026-12-27.

- An "action" is one click, tap or key activation; scrolling and moving focus do not count.
- Contact destinations are the ones listed in `contenido.md`; the confirmed LinkedIn profile
  is among them.
- The site follows the device's light or dark preference.
- SC-001 is checked informally with five people.
- Being indexable and well described is in scope; a particular search ranking is not
  guaranteed.
- Feature 001's limits (100 KiB per page, no external requests) were set for the WIP page.
  Images make the size limit unrealistic, so it is dropped in favor of SC-003; no external
  requests is kept.
- Publishing, hosting and pipelines are handled outside this feature.
