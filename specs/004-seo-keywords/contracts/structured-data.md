# Structured Data Contract

<!-- cspell:locale en,es -->
<!-- cspell:ignore geocodificación profilepage -->

One `application/ld+json` block per indexed page, with `@context` and `@graph`. The not-found
page keeps only `WebSite` and the short `Person`. Addresses come from `siteUrl`.

## Home

| Node          | Properties                                                                                                    |
| ------------- | ------------------------------------------------------------------------------------------------------------- |
| `WebSite`     | `@id` `#website`, `name`, `url`, `inLanguage` `es-ES`, `description`, `publisher` → `#person`                 |
| `ProfilePage` | `@id` `#profilepage`, `url`, `name`, `inLanguage`, `isPartOf` → `#website`, `mainEntity` → `#person`          |
| `Person`      | `@id` `#person`, `name`, `url`, `jobTitle`, `description`, `homeLocation`, `alumniOf`, `knowsAbout`, `sameAs` |

- `jobTitle`: "Desarrollador frontend". `description`: the home description.
- `homeLocation`: `Place` with `PostalAddress` Elche, Alicante, `ES`.
- `alumniOf`: `CollegeOrUniversity` "Universidad Miguel Hernández de Elche".
- `knowsAbout`: Vue.js, Angular, TypeScript, Laravel, React, Sass, SAP Spartacus, Storybook,
  Accesibilidad web, Desarrollo asistido por IA.

## Project page

| Node             | Properties                                                                                                      |
| ---------------- | --------------------------------------------------------------------------------------------------------------- |
| `CreativeWork`   | `@id` `<page>#work`, `url`, `name` (technical line), `headline`, `description`, `inLanguage`, `author`, `about` |
| `BreadcrumbList` | two `ListItem`: "Inicio" → `siteUrl`, then the technical line → page address                                    |
| `Person`         | `@id` `#person`, `name`, `url`                                                                                  |

`about` is the tools named in the technical line (Mapbox and MapTiler; Angular), then the
page's keyword list without its main term. No claim appears that the visible text
does not make.
