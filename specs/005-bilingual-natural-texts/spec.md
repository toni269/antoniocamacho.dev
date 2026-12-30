# Feature Specification: Natural Texts in Spanish and English

<!-- cspell:locale en,es -->

**Feature Branch**: `feat/bilingual-natural-texts`

**Created**: 2026-12-30

**Status**: Ready for planning; addresses confirmed

**Input**: User description (Spanish, summarized): a friend says the site texts sound written by
AI. Review all of them and turn them into natural language, with the writing skills the owner
named (see the plan). Offer the site in Spanish and English, with the
language metadata and canonical addresses adjusted so that everything is search friendly.

## Clarifications

### Session 2026-12-30

- Q: How far may the rewrite go? → A: Wording, headlines and closing lines; the sections and
  the facts stay.
- Q: What is the reference for the owner's voice? → A: Texts the owner wrote without AI, or the
  story told the way the owner would say it.
- Q: May the maps case study say why the provider changed? → A: Yes, as "the cost of the maps had
  to be reduced", with no figures, adjectives or mention of who paid.
- Q: Who did what in the migration? → A: The owner did all the frontend work, including the
  interfaces and classes that make new map features easy to add. A backend developer did the
  cache, the route and the backend requests to the new provider.
- Q: Who did the documentation and study of the migration? → A: The owner.
- Q: Which is the default language? → A: English, to be more international. Spanish is offered
  under `/es`.
- Q: Which English? → A: British.
- Q: Is the visitor redirected or warned by browser language? → A: Neither. A clearly visible
  language switch is enough.
- Q: Which story facts may be added? → A: From childhood the owner wanted to reach university by
  the long route and specialize in computing, and at first also thought of staying in vocational
  training and working in a computer shop. Teaching attracted them: they gave after-school
  computing classes and private lessons to classmates, and in their study group others came to
  them with doubts. Good university teachers of design, web and accessibility guided them to
  frontend.
- Q: May the site explain how the maps cache works? → A: No. It may only say that a request
  cache was added in the backend.
- Q: May a project page lose a section that repeats its opening? → A: Yes. Each page tells its
  problem once, at the top.
- Q: In which order does a project page read? → A: Context before the owner's work, in the
  three projects. The maps page reads: starting point, hardest part, own work, backend,
  result. This replaces the own-work-first order of spec 003.
- Q: May the two languages differ in content? → A: Only where the owner approves it. The English
  home does not say that the owner is studying for a B2 English qualification.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read texts that sound like a person (Priority: P1)

A recruiter or technical lead reads the site in Spanish and hears the owner, not a generic
assistant.

**Why this priority**: the texts present the owner in the first person; sounding machine-written
damages the trust the site exists to build. It delivers value without the English version.

**Independent Test**: the owner and the friend who raised the problem read the rewritten pages
and point out any sentence that still sounds artificial.

**Acceptance Scenarios**:

1. **Given** any Spanish page, **When** it is reviewed against the Spanish list of
   machine-writing patterns, **Then** no strong pattern remains unless the owner chose to keep it.
2. **Given** a rewritten text, **When** it is compared with the previous one, **Then** it states
   no new fact, skill, role or result.
3. **Given** a proposed text, **When** the owner has not approved it, **Then** it is not
   published.

---

### User Story 2 - Read the whole site in English (Priority: P2)

A visitor who does not read Spanish reaches any page in English and finds the same content,
written naturally.

**Why this priority**: it opens the site to international and remote roles. It depends on the
Spanish texts being settled, since they are its source.

**Independent Test**: browse all pages in English, including navigation, photo captions and the
not-found message, without meeting Spanish text.

**Acceptance Scenarios**:

1. **Given** any page, **When** the visitor chooses the other language, **Then** they land on the
   same page in that language.
2. **Given** an English page, **When** the visitor follows internal links, **Then** they stay in
   English.
3. **Given** an English text, **When** compared with its Spanish pair, **Then** both state the
   same facts.

---

### User Story 3 - Be found in the right language (Priority: P3)

Someone searching in Spanish or English is offered the version in their language, and a shared
link previews in the language of the shared page.

**Why this priority**: it only matters once both versions exist.

**Independent Test**: inspect each page's search and sharing information and the site map, and
run public validators after publishing.

**Acceptance Scenarios**:

1. **Given** any indexed page, **When** a search engine reads it, **Then** it learns its
   language, its own preferred address and the address of its pair.
2. **Given** an English page, **When** its link is shared, **Then** title, description and image
   are in English.

### Edge Cases

- A mistyped address, in either language, shows a not-found message that a reader of both
  languages can follow back to the matching home page.
- The browser language changes nothing: nobody is redirected or shown a notice.
- Switching language works without scripts.
- English texts are longer or shorter than Spanish ones and must not break the layout at 320 px.
- Proper names, product names and the university name are not translated wrongly.
- Addresses already published and shared keep working and lead to the same subject.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Every visitor-facing text MUST be reviewed: page texts, project pages, navigation,
  not-found message, photo descriptions and captions, contact labels, search titles and
  descriptions, sharing invitations, share images and search engine data.
- **FR-002**: Every Spanish and English text MUST be reviewed against a written list of the
  patterns that make prose sound machine-written, one list per language.
- **FR-003**: No text may add a fact, skill, role or result the owner has not confirmed, or name
  the employer or its clients.
- **FR-004**: The maps case study MAY add the facts confirmed on 2026-12-30 and MUST keep the
  owner's work apart from the backend developer's.
- **FR-005**: The rewrite MAY change wording, headlines and closing lines; it MUST keep the
  sections and the facts they tell.
- **FR-006**: The rewrite MUST follow the owner's voice as shown in samples written without AI.
- **FR-007**: The owner MUST approve every new or changed text, in both languages, before
  publication; `contenido.md` or an equivalent record MUST keep the approved texts.
- **FR-008**: Every indexed page MUST exist in Spanish and in English with equivalent content.
  English texts MUST use British spelling. A difference in content between the
  languages MUST be approved by the owner and listed in the clarifications.
- **FR-009**: Every page MUST offer a visible way to reach its pair in the other language, named
  in that language. Its look MUST be approved in version 5 of
  the design reference before it is built.
- **FR-010**: Each page MUST declare its language, and any passage in another language MUST be
  marked as such for assistive technology.
- **FR-011**: Each indexed page MUST declare its own canonical address and MUST reference both
  language versions and a default one, reciprocally.
- **FR-012**: Search titles, descriptions, sharing data, share images and search engine data
  MUST be in the language of the page. Both versions MUST describe the same single person.
- **FR-013**: The site map MUST list every indexed page of both languages with its pair.
- **FR-014**: English MUST be served at the default addresses and Spanish under `/es`. Every
  address published today MUST keep leading to the same subject.
- **FR-015**: The language switch MUST be visible without scrolling on every page, at any
  width. The site MUST NOT redirect or show notices by browser language.
- **FR-016**: The approved keywords of spec 004 MUST be checked again against the new Spanish
  texts; if a text stops supporting one, the owner decides whether to drop it or change the text.
- **FR-017**: English keywords MUST be approved by the owner before the English search texts are
  written.
- **FR-018**: Existing accessibility and performance levels MUST be kept in both languages.

### Key Entities

- **Page**: one subject offered in two language versions, each with its own address.
- **Text**: a visitor-facing string, its language, its pair and its approval state.
- **Keyword set**: per page and language, one main term and supporting terms.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: 100% of indexed pages are available in both languages.
- **SC-002**: The owner approves 100% of the published texts.
- **SC-003**: The person who raised the problem reads the home page and one project and flags no
  sentence as machine-written.
- **SC-004**: From any page, the other language is one action away.
- **SC-005**: Language, canonical and structured data checks report zero errors.
- **SC-006**: Every page scores 95 or more out of 100 in performance, accessibility, best
  practices and search readiness.

## Assumptions

- English page addresses use English words (`/projects/maps`), and the current Spanish project
  addresses redirect permanently to their `/es` pair. Confirmed on 2026-12-30.
- The default version declared to search engines is the English one.
- Rewrite and translation are published together, when the whole feature is finished.
- No new pages, no new content and no visual redesign beyond the language switch and
  the order of the project pages.

## Dependencies

- Spec 004 (merged into `develop`), whose FR-013 and FR-014 this feature fulfils.
- Voice samples from the owner, needed before the first rewritten text. Samples stay out of
  the repository.
