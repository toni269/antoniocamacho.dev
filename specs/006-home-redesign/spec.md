# Feature Specification: Home Page Redesign

<!-- cspell:locale en,es -->
<!-- cspell:ignore Rediseño -->

**Feature Branch**: `feat/home-redesign`

**Created**: 2026-12-30

**Status**: Draft

**Input**: User description: "Redesign the content and order of the home page so that whoever
opens it knows in a few seconds who I am, how much experience I have, what I have done and how
to write to me. Add a photo and an icon for the browser tab."

This is the first of three deliveries. On 2026-12-30 the owner added the interactive
demonstrations to it, and then the project page template of the canvas. The approved Spanish texts are in [contenido.md](../../contenido.md);
notes for the next delivery are in [next-delivery.md](next-delivery.md).

**Design reference**: the owner's canvas "Rediseño de antoniocamacho.dev" (version of
2026-12-30) for the page, [design/header.png](design/header.png) for the header and menu (approved
by the owner on the same day; it replaces the look of [design/menu.png](design/menu.png)) and
[design/favicon.svg](design/favicon.svg) for the tab icon, approved by the owner on the same day.
Where the canvas differs from this document, this document wins.

## Clarifications

### Session 2026-12-30

- Q: Which project titles are used? → A: The new home titles, on the project pages too, in both
  languages. Addresses do not change and each page keeps its line naming the subject.
- Q: What about the approved keywords the new texts dropped? → A: Keep all of them; the owner
  changed the home texts so they are said.
- Q: What must be seen on a phone without scrolling? → A: The name, the years of experience and
  the menu button.
- Q: Which tab icon? → A: An "A" with a dot, readable at 16 px on light and dark tabs.
- Q: Which facts were corrected? → A: A home may have photos, videos and tours, only some have
  an AI avatar, and the pandemic arrived just as the owner was going to look for work.
- Q: How does the menu look? → A: Three lines that become an X in the same place, fully
  accessible, in the colors of the design; a panel as wide as the screen that leaves the header
  uncovered; no fixed header.
- Q: Are the demonstrations part of this delivery? → A: Yes, together with the layout of the
  canvas.
- Q: How does the contact block look? → A: Dark in the light theme; in the dark theme, the page
  background with a dividing line. Colors stay as today.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Know who this is and what they have done (Priority: P1)

Someone who searched the owner's name opens the home page and reads who the owner is, their
experience, what they have solved, what they build on their own, how they work and their story,
in that order.

**Why this priority**: it is the reason for the redesign.

**Independent Test**: open both languages and compare sections and texts with the approved ones.

**Acceptance Scenarios**:

1. **Given** a desktop screen of 1280×800, **When** the home page opens, **Then** the name, the
   years of experience and a link to the projects are visible without scrolling.
2. **Given** a phone of 390×844, **When** the home page opens, **Then** the name, the years of
   experience and the menu button are visible without scrolling.
3. **Given** either language, **When** the page is read, **Then** it has the same sections in the
   same order, and the list of other work is visible without opening anything.

---

### User Story 2 - Move around from any screen (Priority: P2)

A visitor reaches any section from the header, on a wide screen or through a menu on a phone.

**Why this priority**: the longer page needs it.

**Independent Test**: use the menu by touch, keyboard and screen reader at both widths.

**Acceptance Scenarios**:

1. **Given** a wide screen, **Then** the five section links are in the header beside the language
   switch, and there is no menu or close button.
2. **Given** a narrow screen, **Then** the header is one line with the name, the language switch
   and a menu button (three lines). It opens a panel with the same links below the header, as
   wide as the screen, entering from the right.
3. **Given** the open panel, **Then** the menu button shows an X in the same place, and the
   header stays visible. Pressing it, Escape or touching outside closes the panel, and focus
   returns to that button.
4. **Given** the open panel, **When** a link is chosen, **Then** it closes and shows the section.
5. **Given** the closed panel, **Then** its links cannot be focused, and screen readers know
   whether it is open.
6. **Given** reduced motion, **Then** the panel appears without animation.
7. **Given** scripts are on and the panel open, **When** the screen becomes wide, **Then** the links are back in the
   header and nothing is left on top of the page.
8. **Given** scripts are off, **Then** the links still work.
9. **Given** a project page in either language, **When** a menu link is chosen, **Then** the
   matching home section of that language opens with its heading in view.

---

### User Story 3 - Write to the owner (Priority: P3)

A visitor writes an email from the page or copies the address.

**Why this priority**: the page offers no email today.

**Independent Test**: use the address link and the copy button, with and without scripts.

**Acceptance Scenarios**:

1. **Given** the contact section, **When** the visitor uses the address, **Then** their mail
   program opens with that address.
2. **Given** copying works, **When** "Copiar correo" is used, **Then** the address is copied and
   "Correo copiado." is shown and announced to screen readers.
3. **Given** copying fails, **When** the button is used, **Then** no success is announced and the
   address stays visible and selectable.
4. **Given** scripts are off, **Then** the address link works and no button that does nothing is
   shown.

---

### User Story 4 - Recognize the person and the site (Priority: P4)

The home page shows the owner's photo and the browser tab shows the site's own icon.

**Why this priority**: the page is complete without them.

**Independent Test**: open the page with and without a photo supplied, and check the tab.

**Acceptance Scenarios**:

1. **Given** no photo has been supplied, **Then** there is no gap or placeholder and the text
   takes its place.
2. **Given** a photo, **Then** it is beside the introduction on wide screens and below it on
   phones, with a description in each language and no location or camera data.
3. **Given** any page, **Then** the tab shows the site's icon and asking for it never fails.

### User Story 5 - Try the three solved problems (Priority: P5)

Beside each solved problem a small demonstration recreates the idea with invented data, without
looking like any client's site.

**Why this priority**: the page is complete without it.

**Independent Test**: use the three by keyboard, touch and screen reader, and without scripts.

**Acceptance Scenarios**:

1. **Given** the maps demonstration, **When** "Antes" or "Después" is chosen, **Then** the four
   pages show their own code or one shared address service, with the matching sentence.
2. **Given** the gallery, **Then** one large view and five thumbnails always point at the same
   item; "Anterior", "Siguiente" or a thumbnail change it, and it wraps around.
3. **Given** the shop, **When** a filter is chosen, **Then** the brand block stays second and the
   number of products is shown.
4. **Given** any of them, **Then** screen readers know the chosen option and what changed, nothing
   moves on its own and the rest of the page does not jump.
5. **Given** scripts are off, **Then** the first state is shown and there is no button that does
   nothing.

### User Story 6 - Read how a project was decided (Priority: P6)

Each project page follows the template of the canvas, so a technical lead sees how the work was
thought through.

**Why this priority**: the pages already tell each project.

**Independent Test**: open the three pages in both languages, wide and narrow, without scripts.

**Acceptance Scenarios**:

1. **Given** the maps page, **Then** it shows, in this order, summary, how it ended up with a
   three-level diagram, what was decided and why, the hardest part and how it ended.
2. **Given** the gallery and shop pages, **Then** each shows the texts of the canvas and its own
   demonstration: carousel and grid for the album; filters, image or video, and language for the
   shop, with the brand block always second.
3. **Given** any project page, **Then** it ends with a link to the next project.

### Edge Cases

- 360 px wide and text at 200%: no horizontal scrolling, the header included.
- Both color themes, the contact section included.
- With text at 200% on a narrow screen the header may take more than one line.
- With scripts off, choosing a link in the open panel moves to the section, but the panel stays
  open until it is closed. The owner accepts this.
- With scripts on, moving with the Tab key past the last link of the open panel closes it, so
  focus never goes to content hidden behind it. With scripts off it does not close.
- Old links to a section of the current page still open the page.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The home page MUST follow this order: header, introduction, three solved problems,
  other work, own projects, how the owner works, story, contact.
- **FR-002**: Every page MUST have the same header: the owner's name linking home, links to
  projects, own projects, how I work, story and contact, and the other language. Each link MUST
  appear only once in the page's header. It behaves as in User Story 2.
- **FR-019**: The owner's name in the header MUST link to the home page of the current language;
  it replaces "Volver al inicio".
- **FR-020**: From a page other than the home, each menu link, "Contacto" included while that
  page has no contact section of its own, MUST lead to the matching section of the home page in
  the same language.
- **FR-021**: The language switch MUST lead to the same page in the other language.
- **FR-022**: After jumping to a section, its heading MUST be visible and not covered by the
  header.
- **FR-003**: The Spanish texts of [contenido.md](../../contenido.md) MUST be published
  literally.
- **FR-004**: The English texts MUST be plain British English without stock phrases, MUST NOT
  mention the B2 study, and MUST be approved by the owner before publication.
- **FR-005**: The margin notes MUST be removed. The story dates MUST sit beside the story on wide
  screens.
- **FR-006**: The three problem headings MUST keep linking to their current pages.
- **FR-007**: The only email published MUST be `hello@antoniocamacho.dev`, in both languages, as
  an ordinary email link with a copy button (User Story 3).
- **FR-008**: The photo MUST follow User Story 4. No caption is published unless approved.
- **FR-009**: The site MUST have its own tab icon, an "A" with a dot, readable at 16 px on light and dark
  tabs. The owner approved the drawing on 2026-12-30.
- **FR-010**: Colors, typeface, light and dark themes and page addresses MUST NOT change.
- **FR-011**: The site MUST NOT name any client or the employer, and MUST NOT publish a résumé,
  telephone or postal address.
- **FR-012**: There MUST be no decorative cards or icons, level bars, technology badges or
  numbered sections. Technologies appear as one plain line of text.
- **FR-013**: Everything MUST work by keyboard with visible focus, and the current accessibility
  and performance levels MUST be kept in both languages.
- **FR-014**: Project pages MUST use the new titles in both languages and keep their addresses
  and their line naming the subject.
- **FR-015**: Every approved keyword MUST still be said on its page, in both languages.
- **FR-016**: The contact block MUST be dark in the light theme, and in the dark theme use the
  page background with a dividing line.
- **FR-017**: A successful copy MUST be announced only when the address was really copied.
- **FR-023**: One button opens and closes the panel. It shows three lines when closed and an X
  when open, in the text color of each theme, is at least 44×44 px, shows visible focus and is
  named "Menú" ("Menu") for screen readers, which also learn whether it is open. It is the
  exception to FR-012.
- **FR-024**: The header MUST NOT stay fixed while scrolling, and the panel MUST NOT cover it.
- **FR-025**: The page MUST follow the layout of the canvas: wide, large headings, and two
  columns where it has them, one column on narrow screens or with large text.
- **FR-026**: The three demonstrations MUST behave as in User Story 5, use only invented data,
  work at 360 px, with 200% text and in both themes, and keep the performance level.
- **FR-027**: Project pages MUST follow the canvas template, keeping the site's header and each
  page's technical subject line, and MUST show only parts that have approved texts.
- **FR-028**: The diagram MUST be legible on narrow screens, have a description for screen
  readers, and work without scripts and in both themes.
- **FR-029**: The maps page MUST say a colleague added the request cache and not explain it.
- **FR-030**: The demonstrations MUST use the drawings of the canvas; the video MUST move only
  after the visitor starts it.
- **FR-018**: On every page, each part MUST be marked as what it is (header, navigation, main
  content, section, list, link or button), with one main heading and no skipped heading levels.
  Extra descriptions for assistive technology are added only where that is not enough.

## Success Criteria _(mandatory)_

- **SC-001**: Without scrolling, name and years of experience are visible at 1280×800 with a
  link to the projects, and at 390×844 with the menu button.
- **SC-002**: Both languages have the same sections in the same order.
- **SC-003**: 100% of the published texts are approved by the owner.
- **SC-004**: No horizontal scrolling at 360 px, also with text at 200%.
- **SC-005**: Zero automatic accessibility violations in both themes.
- **SC-006**: Every page scores 95 or more in the current audit's four categories.
- **SC-007**: On every page, each menu link appears exactly once in the header.

## Assumptions

- The menu header replaces "Volver al inicio" and "Ir a contacto" on project and not-found
  pages, whose section links lead to the home page.
- Search titles, search descriptions and sharing texts stay as they are. Share images are redrawn
  where a title changes.
- `hello@antoniocamacho.dev` receives mail; the owner tested it on 2026-12-30.
- Out of scope: blog, analytics and a contact form. The gallery and shop pages take their
  texts and demonstrations from the canvas of 2026-12-30.
