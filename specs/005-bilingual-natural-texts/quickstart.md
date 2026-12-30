# Quickstart: validating the two languages

<!-- cspell:locale en,es -->
<!-- cspell:ignore hreflang -->

## Automated

| Command                    | Expected                                           |
| -------------------------- | -------------------------------------------------- |
| `npm run quality:full`     | All checks, build and browser tests pass           |
| `npm run audit:lighthouse` | Eight pages with 95 or more in the four categories |
| `npm run images:share`     | Draws eight images; a second run changes nothing   |

## Manual (owner)

1. Read the eight pages, also at 320 px, against `contenido.md` and `content.en.md`.
2. Open the three old addresses and two mistyped ones; compare with
   [contracts/routes.md](contracts/routes.md).
3. Paste each page into validator.schema.org.
4. Ask the friend who raised the problem to read the home page and one project.
5. After publishing: resubmit the site map in Search Console, and run the Rich Results Test and
   LinkedIn Post Inspector on one page of each language.

Record results in `docs/testing.md`.
