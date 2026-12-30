# Quickstart: validate the redesign

```bash
npm run quality:full      # lint, format, spelling, types, unit, build, browser tests
npm run audit:lighthouse  # 95 or more on the eight pages
```

If `astro dev` holds port 4321, run the browser tests with a temporary configuration on another
port.

Expected: all pass, with the published texts equal to `contenido.md` and `content.en.md`.

## Owner's manual checks, on a real phone and computer

1. First screen: name, years and, on the phone, the menu button.
2. Menu: open, choose a link, open again, close with X; rotate the phone while open.
3. The same with keyboard only, and with a screen reader if available.
4. Address link opens the mail program; copy and paste gives the address.
5. Both themes, the contact band included; the tab icon in light and dark.
6. Both languages, from a project page too.
7. The three demonstrations of the home page, and those of the gallery and shop pages: carousel
   and grid, filters, image or video, play and pause, and language.
