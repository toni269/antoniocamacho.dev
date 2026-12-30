# Data Model: Home Page Redesign

<!-- cspell:locale en,es -->

Content only, typed in `src/content/types.ts`, one copy per language with the same shape.

## HomeSection

| Field     | Rule                                                                          |
| --------- | ----------------------------------------------------------------------------- |
| `id`      | `cover`, `projects`, `more`, `own`, `work`, `story`, `contact`, in this order |
| `heading` | required                                                                      |
| `blocks`  | ordered                                                                       |

`outside` and the margin `note` disappear. `list` is always visible.

## Block

- `paragraph`: text.
- `shortcuts`: sentence with links to `#projects` and `#contact`.
- `subsection`: heading, paragraphs.
- `list`: items (`more`).
- `own-project` (new): title, link, text, one plain line of technologies.
- `dates` (new): pairs of period and role (`story`).

## Project

- `title`, `topic`: the headline and the line naming the subject.
- `summary`, `done`: the paragraphs of the home page.
- `intro`: opens the project page.
- `built` (maps only): heading, paragraphs and a diagram with a description and levels of boxes.
- `decisions`: a heading and titled rows.
- `closing`: the two titled columns that end the page.
- `technologies`: one line.

## Demos

In `src/content/{en,es}/demos.ts`: the introduction and the texts of the three demonstrations,
those only on the gallery and shop pages included. `src/content/shop-words.ts` holds the names
the shop demonstration switches between (Spanish, English and Brazilian Portuguese).

## UiTexts

- Removed: `backHome`, `goContact`, `deadline`, `technologies`.
- Added: `menu`, `nav` labels (projects, own, work, story, contact), `copyEmail`, `copied`,
  `nextProject`.

## Site identity

`email` is `hello@antoniocamacho.dev`.
