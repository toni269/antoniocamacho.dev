# Page Contract

| Address              | File                     | Indexed |
| -------------------- | ------------------------ | ------- |
| `/`                  | `index.html`             | Yes     |
| `/proyectos/mapas`   | `proyectos/mapas.html`   | Yes     |
| `/proyectos/galeria` | `proyectos/galeria.html` | Yes     |
| `/proyectos/tienda`  | `proyectos/tienda.html`  | Yes     |
| unknown address      | `404.html`               | No      |

Also published: `/sitemap.xml`, `/robots.txt`, `/og/<page>.png`.

## Every page

- `lang="es"`, one `h1`, headings in order, `header`, `main` and `footer` landmarks as needed.
- First focusable element: "Saltar al contenido".
- No script except the structured data block; no request to another origin.
- Indexed pages: unique title and description, canonical address, Open Graph title,
  description, address and image.

## Navigation

- Home: "Ir a contacto" leads to `#contacto`; a sentence under the introduction links to
  `#proyectos`, `#historia` and `#contacto`; each project title links to its page.
- Project pages: "Volver al inicio", "Ir a contacto" (leads to `/#contacto`), and the titles
  of the other two projects at the end.
- Not found: "Volver al inicio" and "Ir a contacto".
- Contact: "Correo" (only with an address), "LinkedIn", "GitHub", in the same tab.
