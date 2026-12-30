# Contract: header, menu and contact

<!-- cspell:locale en,es -->
<!-- cspell:ignore popovertarget -->

## Header (every page)

In document order: name (link to the home of the language), menu button, `<nav>` with one list
of five links, language switch (same page, other language). Narrow screens show the language
before the button; wide ones show it after the links.

| Link         | Target on home | Target elsewhere                   |
| ------------ | -------------- | ---------------------------------- |
| Projects     | `#projects`    | home of the language + `#projects` |
| Own projects | `#own`         | same pattern                       |
| How I work   | `#work`        | same pattern                       |
| Story        | `#story`       | same pattern                       |
| Contact      | `#contact`     | same pattern                       |

| State  | Narrow                                | Wide                           |
| ------ | ------------------------------------- | ------------------------------ |
| Closed | name, language, three lines           | links in the header, no button |
| Open   | X, panel below the header, full width | cannot happen with scripts     |

The button is at least 44×44 px, named "Menú" or "Menu", with decorative icons hidden from
screen readers. Closing: the button, Escape, outside, choosing a link, focus leaving the header.

The section links are in the text color, underlined only when pointed at. The language switch is
in the accent color and names the other language in full ("English", "Español"). The links are
inline from 62rem of header width.

## Contact

- Address: `<a href="mailto:hello@antoniocamacho.dev">` showing the address.
- Copy button: hidden unless the browser can copy.
- Status region: empty until a copy succeeds, then "Correo copiado." or its approved English.
