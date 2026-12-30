# Research: Natural Texts in Spanish and English

<!-- cspell:locale en,es -->
<!-- cspell:ignore humanizador hreflang -->

## R1 Routing

- **Decision**: our own route table and one page file per address shape.
- **Rationale**: the English and Spanish addresses use different words. Astro's built-in i18n
  expects the same structure in every language.
- **Rejected**: Astro i18n (no slug mapping in its
  [guide](https://docs.astro.build/en/guides/internationalization/)); an i18n library (new
  dependency for eight pages).

## R2 Old addresses

- **Decision**: a `_redirects` file with permanent redirects.
- **Evidence**: Workers static assets
  [support it](https://developers.cloudflare.com/workers/static-assets/redirects/) without a
  script; checked locally.
- **Rejected**: pages with a refresh tag (no 301); a Worker script (runtime code for three rules).

## R3 Not-found pages

- **Decision**: `404.html` in English and `es/404.html` in Spanish.
- **Evidence**: the
  [nearest one is served](https://developers.cloudflare.com/workers/static-assets/routing/static-site-generation/);
  checked locally.

## R4 Language annotations

- **Decision**: `hreflang` `en`, `es` and `x-default` (English), in the head and the site map;
  every version lists itself and its pair.
- **Evidence**:
  [Google's rules](https://developers.google.com/search/docs/specialty/international/localized-versions).
  A language without a region is valid, so British texts are not limited to one country.
- **Note**: `lang` is `en-GB` and `es`.

## R5 Browser tests

- **Decision**: Playwright starts `wrangler dev`.
- **Rationale**: `astro preview` does not apply `_redirects`.
- **Rejected**: testing only the file's text (does not prove the behavior).

## R6 Texts

- **Decision**: one module per language with shared types, so a missing text fails the type
  check; each language has its approved text file, compared by test.
- **Order**: Spanish first, then English from the approved Spanish.
- **Approval**: texts are shown to the owner page by page, before and after.

## R7 Structured data

- **Decision**: same person `@id` in both languages; a project's Spanish work declares
  `workTranslation` and the English one `translationOfWork`, because Spanish is the source.
