# Quickstart: validating the Personal Website

## Prerequisites

`mise install`, `npm ci`, `npm run test:e2e:install`.

## Automated

| Command                    | Expected                                                        |
| -------------------------- | --------------------------------------------------------------- |
| `npm run quality:full`     | Lint, spelling, types, tests, build and browser tests all pass  |
| `npm run audit:lighthouse` | Every page 95 or more in the four categories (added in phase D) |

## Manual

1. `npm run build && npm run preview`; open the addresses in [contracts/pages.md](contracts/pages.md).
2. Keyboard only: Tab through each page; focus always visible, never trapped; contact reached
   in two activations.
3. Orca with Firefox, then the phone screen reader: headings, landmarks and links make sense.
4. Disable scripts: all content and links work. Set 320 px width: no horizontal scrolling.
5. Show the home page to five people for 10 seconds; at least four say what he does.
6. Review each share image; a real link preview can only be checked once published.

Record results, including failing runs seen before implementation, in `docs/testing.md`.
