# Research: Home Page Redesign

<!-- cspell:locale en,es -->
<!-- cspell:ignore popovertarget focusout -->

## Menu panel

**Decision**: one `<nav popover>` opened by one `<button popovertarget>`.
The browser gives open and close, Escape, touching outside, focus return and the expanded state.
The mockup confirmed them in Chromium. Wide screens override the popover's hidden style and show
the same `<nav>` in the header.

**Rejected**: `<dialog>` (modal, needs a script to open, covers the header); `<details>` (no
Escape, poor fit for a navigation); a scripted panel (more code for what the platform does).

**Needs care**:

- Browsers without popover: style the panel only inside `@supports selector(:popover-open)`, so
  the links stay visible in the header.
- Panel position: below the header with CSS anchor positioning, with a fixed offset where it is
  not supported. No script measures the header.
- Page scroll is locked behind the panel only when scripts run. Without them a locked page could
  not be scrolled back after choosing a link.
- Entry from the right: `@starting-style` and `transition-behavior: allow-discrete`, only under
  `prefers-reduced-motion: no-preference`.
- Narrow or wide: a container query at the existing `58rem`, so larger text also gets the menu.

References: MDN "Popover API", "@starting-style" and "CSS anchor positioning".

## Script

**Decision**: a small component script, only for: close the panel when a link is chosen, when
focus leaves the header or when the button is no longer displayed; show and run "Copiar correo".

**Rejected**: an interface framework (cost in performance, nothing needs it).

## Copy the address

**Decision**: `navigator.clipboard.writeText`. The button is served hidden and shown only if the
browser can copy. Success is written into a `role="status"` region that is already in the page,
only after the copy resolves. **Rejected**: the deprecated `execCommand('copy')`.

## Tab icon

**Decision**: `favicon.svg` from the approved drawing, plus `favicon.ico` (16 and 32 px) generated
once from it, for browsers and tools that ask for that address. **Rejected**: PNG sets and a web
app manifest, which the spec does not ask for.

## Contact band

**Decision**: the section stays inside `<main>` and paints to both edges with `box-shadow` and
`clip-path`, so nothing overflows. **Rejected**: moving it to `<footer>`; it is one of the
page's sections and nothing else belongs in a footer.

## Semantics

Found: the story dates need a list (`<dl>`), the `.end` wrapper in the header goes, `.noted`
goes. `.mine` on project pages stays as a `<div>` because it only groups for styling.
