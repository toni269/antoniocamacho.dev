# Research: SEO and Agreed Keywords

<!-- cspell:locale en,es -->

Sources read on 2026-12-28, Google Search Central:
[title links](https://developers.google.com/search/docs/appearance/title-link),
[snippets](https://developers.google.com/search/docs/appearance/snippet),
[profile page](https://developers.google.com/search/docs/appearance/structured-data/profile-page),
[breadcrumb](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb).

## R1 Lengths

- **Decision**: keep 60 (title) and 155 (description) as project limits.
- **Rationale**: Google states no limit; it truncates to fit the device. The limits are a
  margin, not a rule, and important words go first.
- **Alternatives**: no limit (truncation decides what is read).

## R2 Structured data

- **Decision**: home has `WebSite`, `ProfilePage` and `Person`; a project page has
  `CreativeWork`, `BreadcrumbList` and a short `Person` (name and address).
- **Rationale**: a profile page needs a `mainEntity` with a name, and a breadcrumb needs two
  items. An `@id` alone does not describe the author on a project page read by itself. The home
  page is about one person, close to Google's "About Me" example; eligibility is not guaranteed.
- **Alternatives**: `TechArticle` (these are not technical articles); `Person` repeated whole on
  every page (duplicate data); no breadcrumb (position under home is in FR-010 and US3).

## R3 Share images

- **Decision**: take the headline from the project titles and, for the home image, its own
  short text "desarrollador frontend", since the role line grows. Add the invitation text.
- **Rationale**: today it is cut from the search title, so new titles would redraw the images
  with search wording, against the spec assumption.
- **Alternatives**: redraw with the new titles (loses the narrative voice in shared links);
  images without the invitation (the owner wanted it inside the image).
- **Limit**: in small thumbnails the invitation is hard to read; the headline carries them.

## R4 Keeping the keywords

- **Decision**: one module lists each page's terms and the accepted written forms; a test reads
  the page texts.
- **Rationale**: the later rewrite must not drop a term unnoticed (FR-013, FR-014).
- **Alternatives**: manual review (easy to miss); checking built HTML (slower, needs a build).
- **Accepted forms**: "recorridos en 360 grados" counts as "recorridos 360°"; "Blade" next to
  "Laravel" counts as "Laravel Blade".

## R5 Technical line

- **Decision**: a paragraph under each `h1`, not inside it.
- **Rationale**: the narrative headline stays the heading (FR-003).
- **Alternatives**: longer `h1` (changes the voice); hidden text (forbidden by FR-009).
