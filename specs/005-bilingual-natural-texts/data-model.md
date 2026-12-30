# Data Model

<!-- cspell:locale en,es -->
<!-- cspell:ignore hreflang -->

| Field                  | Rule                                                             |
| ---------------------- | ---------------------------------------------------------------- |
| `Locale.code`          | `en` or `es`; `en` is the default                                |
| `Page.id`              | `home`, `maps`, `gallery` or `shop`; one address per locale      |
| `Page.title`           | per locale, unique, at most 60 characters                        |
| `Page.description`     | per locale, unique, at most 155 characters                       |
| `Page.invitation`      | per locale, required; drawn in the share image                   |
| `Page.blocks`          | same sections in both locales; owner approved                    |
| `Page.foreignPassage`  | text in another language carries its language code               |
| `Project.id`           | `maps`, `gallery` or `shop`; same value as its `Page.id`         |
| `Project.headline`     | per locale, required                                             |
| `Project.topic`        | per locale, required                                             |
| `Project.partKind`     | `challenge`, `team`, `own` or `context`; never read from a label |
| `Project.technologies` | per locale, required                                             |
| `KeywordSet.mainTerm`  | one per page and locale, approved by the owner                   |
| `KeywordSet.terms`     | each appears in that page's title or visible text                |
| `Profile.jobTitle`     | per locale                                                       |
| `Profile.knowsAbout`   | per locale                                                       |
| `Profile.location`     | shared                                                           |
| `Profile.university`   | shared, a Spanish proper name in both locales                    |

The project identifiers `mapas`, `galeria` and `tienda` become `maps`, `gallery` and `shop`; the
Spanish words remain only inside the Spanish addresses.
