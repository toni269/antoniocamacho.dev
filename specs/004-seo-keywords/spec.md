# Feature Specification: SEO and Agreed Keywords

<!-- cspell:locale en,es -->
<!-- cspell:ignore geocodificación -->

**Feature Branch**: `feat/seo-keywords`

**Created**: 2026-12-28

**Status**: Ready for planning — the owner put this feature ahead of the text rewrite on
2026-12-28

**Input**: User description (Spanish, summarized): the owner asked Gemini for SEO advice and
pasted its proposal (titles, descriptions, keywords per page, headings, structured data, sharing
data). The owner wants to agree on the keywords. The proposal is advice to review, not approved
text.

## Clarifications

### Session 2026-12-28

- Q: What may change visibly? → A: A short technical line under each headline and some terms in
  the prose; the narrative headlines stay.
- Q: Which location is stated? → A: Elche, Alicante and remote work.
- Q: What weighs more on the home page? → A: The technologies, with accessibility as support.
- Q: What is true about remote work and should be read on the site? → A: The owner works
  remotely today and wants the next job to be remote too. The site states the fact ("trabajo en
  remoto"); it does not announce a job search.
- Q: Which search title does the home page have? → A:
  `Antonio Camacho Mira | Desarrollador frontend Vue, Angular`.
- Q: Are the keyword list and the scope approved? → A: Yes, both.
- Q: Where is the rewrite that removes the AI tone, and in what order? → A: In a separate
  feature.
- Q: Which goes first, this feature or the rewrite? → A: This one; search texts and structured
  data are reviewed again after the rewrite.
- Q: Does the text shown when a link is shared differ from the search description? → A: Yes, it
  invites to open the page, and it is also written inside each share image.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Recognize the profile at a glance (Priority: P1)

A recruiter or technical lead who finds the site, or lands on it, sees at once that the owner is
a frontend developer, which technologies they use and where they are, without losing the personal
voice of the texts.

**Why this priority**: it helps a human reader even if search traffic never changes.

**Independent Test**: show the search result text and the first screen of each page and ask what
the person does and with what.

**Acceptance Scenarios**:

1. **Given** a search result for any of the four pages, **When** someone reads its title and
   description, **Then** they learn the subject in technical terms and whose work it is.
2. **Given** the home page, **When** someone reads the first screen, **Then** they see the role
   and the main technologies.
3. **Given** a project page, **When** someone reads its opening, **Then** they see the
   technical subject as well as the narrative headline.

---

### User Story 2 - Be found by the words people search (Priority: P2)

Each page uses, in natural sentences, the agreed terms for what it actually describes.

**Why this priority**: it depends on the agreed list and on approved text.

**Independent Test**: check each page against its approved list of terms.

**Acceptance Scenarios**:

1. **Given** the approved list, **When** a page is read, **Then** every term of that page
   appears at least once in a sentence or label that makes sense on its own.
2. **Given** a term describing team work, **When** it appears, **Then** the text does not
   present it as the owner's individual work.

---

### User Story 3 - Describe the person and pages to search engines (Priority: P3)

The data that search engines read describes who the owner is, what each page is and how the
pages relate.

**Why this priority**: it improves understanding of the site, with no guaranteed visible effect.

**Independent Test**: run the public structured data validators on the four pages.

**Acceptance Scenarios**:

1. **Given** the home page, **When** validated, **Then** it is recognized as a profile page of
   one person with role, description, town, university, areas of knowledge and public profiles.
2. **Given** a project page, **When** validated, **Then** it is recognized as a work by that same
   person, with its subject and its position under the home page.

### Edge Cases

- A title or description too long to be shown whole: the important terms come first.
- A term the owner cannot defend in an interview is not used.
- A changed title must not leave an outdated sharing image.
- The not-found page stays out of search results and carries no profile claims.

## Requirements _(mandatory)_

### Approved Keywords

Only terms supported by the current texts are included.

| Page    | Main term                      | Supporting terms                                                                                                               |
| ------- | ------------------------------ | ------------------------------------------------------------------------------------------------------------------------------ |
| Home    | desarrollador frontend         | Vue, Angular, TypeScript, Laravel, accesibilidad web, ingeniero informático, Elche, Alicante, remoto                           |
| Maps    | migración de Mapbox a MapTiler | geocodificación, carga diferida (lazy loading), agrupación de marcadores, caché de peticiones, TypeScript, Sass, Laravel       |
| Gallery | galería multimedia             | portal inmobiliario, carrusel sincronizado, recorridos 360°, YouTube, Vimeo, avatar de IA, Vue, Laravel Blade                  |
| Shop    | tienda online con Angular      | SAP Spartacus, listado de productos (PLP), ficha de producto (PDP), internacionalización, método de pago, reproductor de vídeo |

Secondary, only where the text already tells it: React, Storybook, Craft.js (home, "other work");
desarrollo asistido por IA (how I work); HoloLens, Universidad Miguel Hernández (story).

Not proposed, because the texts do not support them:

| Term from the advice                        | Reason                                                                  |
| ------------------------------------------- | ----------------------------------------------------------------------- |
| "especializado en", "gran escala"           | No text claims a specialization or gives a scale                        |
| WCAG, ARIA                                  | The texts describe practices, not a standard; needs owner confirmation  |
| optimización de costes                      | The cache avoided repeated requests; no cost result is stated           |
| pasarela de pago                            | The text says a payment method, which is not the same                   |
| rendimiento of the gallery, Core Web Vitals | Not stated for those pages                                              |
| "con arquitectura hexagonal" as maps title  | It was a change under way at the same time, not the subject of the work |

### Functional Requirements

- **FR-001**: The owner MUST approve the keyword list before any text changes.
- **FR-002**: Each page MUST have a unique search title of at most 60 characters and a unique
  description of at most 155, with the main term and the most important words first.
  The home title is `Antonio Camacho Mira | Desarrollador frontend Vue, Angular`.
- **FR-003**: The narrative headlines MUST stay as the visible main headings.
- **FR-004**: Visible text MUST gain a short technical line under each headline and agreed terms
  inside the prose.
- **FR-005**: The home page MUST state that the owner is in Elche (Alicante) and works
  remotely, both in visible text and in its description, without announcing a job search.
- **FR-006**: The home page MUST give priority to the technology stack (Vue, Angular,
  TypeScript), with accessibility as a supporting term.
- **FR-007**: Every new or changed text MUST be approved by the owner and recorded in
  `contenido.md` before publication.
- **FR-008**: No text or data may claim a skill, result or role the owner has not confirmed, or
  name the employer or its clients.
- **FR-009**: Terms MUST appear in natural language; no hidden text and no bare keyword lists
  added only for search engines.
- **FR-010**: Search engine data MUST describe the home page as a profile of one person and
  each project as a work by that person, and MUST agree with the visible text.
- **FR-011**: The existing canonical addresses, sharing previews, site map and crawling rules
  MUST keep working, and sharing images MUST match the current texts.
- **FR-012**: Any visible addition MUST be approved in the design reference before it is built.
- **FR-013**: This feature uses the current texts. The rewrite feature MUST check keywords,
  titles, descriptions, technical lines and structured data again against the new texts.
- **FR-014**: If the rewrite removes or changes what supports an approved term, the owner MUST
  decide whether to drop the term or change the text.
- **FR-015**: Each page MUST have an approved invitation text, used as its sharing description
  and drawn in its share image under the narrative headline. The search description stays
  separate.

### Key Entities

- **Keyword set**: per page, one main term and its supporting terms, with approval state.
- **Page description**: search title, description, sharing image and narrative headline.
- **Person profile**: name, role, description, town, university, areas of knowledge, profiles.
- **Project work**: subject, narrative headline, author, position under the home page.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: 100% of the approved terms appear on their page.
- **SC-002**: The four titles and descriptions are unique and within the limits of FR-002.
- **SC-003**: The structured data validators report zero errors on the four pages.
- **SC-004**: Every page keeps 95 or more on mobile in all four Lighthouse categories.
- **SC-005**: At least 4 of 5 people reading only the home title and description say the role
  and at least one technology.

## Assumptions

Approved by the owner on 2026-12-28.

- This feature covers Spanish only; English technical terms are used where they are the usual
  ones. The owner plans an English version later, as a separate feature.
- Search ranking is not a success criterion, because it cannot be guaranteed.
- Sharing images keep the narrative headlines and add the invitation text.
- Project images and their alternative texts are out of scope until images exist.
- Registering the site in a search console and tracking searches are out of scope.
- The advice to change the link texts of the home projects is covered by the technical line
  decided in FR-004, not by replacing the narrative titles.
- The later rewrite feature depends on the approved terms of this one.
