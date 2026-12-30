# Quickstart: validating SEO and Keywords

## Automated

| Command                    | Expected                                              |
| -------------------------- | ----------------------------------------------------- |
| `npm run quality:full`     | All checks, build and browser tests pass              |
| `npm run audit:lighthouse` | Every page 95 or more in the four categories          |
| `npm run images:share`     | Redraws the four images; a second run changes nothing |

## Manual (owner)

1. `npm run build && npm run preview`; read the four pages against
   [contracts/texts.md](contracts/texts.md), also at 320 px.
2. Paste each page's source into validator.schema.org: no errors. After publishing, run Google's
   Rich Results Test on the public addresses.
3. Show the home title and description to five people: four say the role and one technology.

Record results in `docs/testing.md`.
