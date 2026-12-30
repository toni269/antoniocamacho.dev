# Search and Sharing Contract

<!-- cspell:locale en,es -->
<!-- cspell:ignore hreflang -->

| Item         | English                    | Spanish                    |
| ------------ | -------------------------- | -------------------------- |
| `html lang`  | `en-GB`                    | `es`                       |
| Canonical    | its own address            | its own address            |
| `hreflang`   | `en`, `es`, `x-default`    | the same three             |
| `og:locale`  | `en_GB`, alternate `es_ES` | `es_ES`, alternate `en_GB` |
| Share image  | `/og/en/<id>.png`          | `/og/es/<id>.png`          |
| `inLanguage` | `en-GB`                    | `es-ES`                    |

- `x-default` is the English address. Not-found pages have `noindex` and no `hreflang`.
- The site map lists the eight indexed pages, each with its three alternates.
- `Person` keeps `@id` `https://antoniocamacho.dev/#person`; its texts follow the page.
- `WebSite` keeps one `@id`, lists both languages in `inLanguage` and has no description.
- Each home has its own `ProfilePage`; each project its own `CreativeWork`, linked to its pair
  with `workTranslation` (on the Spanish one) or `translationOfWork` (on the English one).

This replaces the addresses and languages of the spec 004 structured data contract.
