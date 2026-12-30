# Addresses Contract

<!-- cspell:locale en,es -->
<!-- cspell:ignore hreflang -->

| Page    | English             | Spanish                 |
| ------- | ------------------- | ----------------------- |
| Home    | `/`                 | `/es`                   |
| Maps    | `/projects/maps`    | `/es/proyectos/mapas`   |
| Gallery | `/projects/gallery` | `/es/proyectos/galeria` |
| Shop    | `/projects/shop`    | `/es/proyectos/tienda`  |

| Old address          | Answer                         |
| -------------------- | ------------------------------ |
| `/proyectos/mapas`   | 301 to `/es/proyectos/mapas`   |
| `/proyectos/galeria` | 301 to `/es/proyectos/galeria` |
| `/proyectos/tienda`  | 301 to `/es/proyectos/tienda`  |

| Old share image   | Answer                      |
| ----------------- | --------------------------- |
| `/og/home.png`    | 301 to `/og/es/home.png`    |
| `/og/mapas.png`   | 301 to `/og/es/maps.png`    |
| `/og/galeria.png` | 301 to `/og/es/gallery.png` |
| `/og/tienda.png`  | 301 to `/og/es/shop.png`    |

- An unknown address under `/es` gets the Spanish not-found page; any other, the English one.
- Every page has a link to its pair, written in the other language with its `lang` and
  `hreflang`, visible without scrolling. A not-found page links to the other home.
- No redirect or notice depends on the browser language.
