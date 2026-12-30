/** Home page texts, copied literally from contenido.md and kept equal by tests. */
import type { HomeSection } from '../types';

export const homeSections: HomeSection[] = [
  {
    id: 'cover',
    heading:
      'Hola, soy Antonio. Llevo más de seis años en software, los últimos cinco haciendo frontend.',
    blocks: [
      {
        type: 'paragraph',
        text: 'Ahora trabajo en el portal de una inmobiliaria internacional, con Vue, Laravel y TypeScript. Antes, en la tienda de una gran marca de moda y perfumería, con Angular.',
      },
      {
        type: 'paragraph',
        text: 'Soy ingeniero informático. Me gusta entender cómo funcionan las cosas por dentro, y que luego las pueda usar cualquiera.',
      },
      {
        type: 'shortcuts',
        parts: [
          { text: 'Vivo en Elche (Alicante) y trabajo en remoto. ' },
          { text: 'Mira lo que he hecho', href: '#projects' },
          { text: ' o ' },
          { text: 'escríbeme', href: '#contact' },
          { text: '.' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    heading: 'Tres cosas que he resuelto',
    blocks: [],
  },
  {
    id: 'more',
    heading: 'Y también',
    blocks: [
      {
        type: 'list',
        items: [
          'Los componentes base del portal: botones, cuadrículas, formularios y una subida de archivos a medida. Muchos están en Storybook.',
          'La búsqueda de viviendas, con filtros nuevos, y un cuadro de búsqueda con IA.',
          'Un editor de páginas con Craft.js y React. Aprendí React desde cero, en cerca de un mes, para llegar a la entrega.',
        ],
      },
    ],
  },
  {
    id: 'own',
    heading: 'Por mi cuenta',
    blocks: [
      {
        type: 'own-project',
        title: 'Un lector de manga para una consola portátil',
        href: 'https://github.com/toni269/goodluckos-manga-reader',
        text: 'Lee capítulos sin conexión, los agrupa por serie y recuerda la página en la que te quedaste. Se maneja con los botones de la consola y está en español e inglés.',
        technologies: 'C, SDL2 y Linux',
      },
      {
        type: 'own-project',
        title: 'Esta web',
        href: 'https://github.com/toni269/antoniocamacho.dev',
        text: 'La hago con IA, a partir de especificaciones que escribo y reviso. Antes de publicar un cambio, unas pruebas la recorren en el navegador, buscan fallos de accesibilidad y miden lo que tarda en cargar. El código está abierto, por si quieres mirarlo.',
        technologies: 'Astro, TypeScript, Playwright y Spec Kit',
      },
    ],
  },
  {
    id: 'work',
    heading: 'Cómo trabajo',
    blocks: [
      {
        type: 'subsection',
        heading: 'Aprendo algo y lo comparto',
        paragraphs: [
          'Cuando la IA llegó al proyecto, estudié el desarrollo asistido por IA, con especificaciones y reglas claras, y di varias clases online a mis compañeros. También reviso su código antes de publicar.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Hablo con el cliente, en inglés',
        paragraphs: [
          'Redacto especificaciones y preparo estimaciones. Si ven algo raro, busco la causa, la explico sin tecnicismos y acordamos qué hacer.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Cuido la accesibilidad web',
        paragraphs: [
          'Todo se usa con el teclado, siempre se ve dónde estás, los iconos tienen nombre y los colores, contraste. Esta página también se puede usar solo con el teclado.',
        ],
      },
    ],
  },
  {
    id: 'story',
    heading: 'Mi historia',
    blocks: [
      {
        type: 'dates',
        entries: [
          { period: '2021 a hoy', role: 'Desarrollador frontend' },
          { period: '2020 a 2021', role: 'Ingeniero de datos, en banca' },
          { period: '2018 a 2019', role: 'Aplicaciones para HoloLens' },
          {
            period: '2015 a 2019',
            role: 'Ingeniería Informática, Universidad Miguel Hernández de Elche',
          },
        ],
      },
      {
        type: 'paragraph',
        text: 'Mi abuelo me regaló un ordenador por mi primera comunión y yo lo rompía cada dos por tres. Siempre había una forma de arreglarlo, pero yo no la entendía, y quise saber cómo funcionaba por dentro.',
      },
      {
        type: 'paragraph',
        text: 'Empecé por un grado medio, donde le cogí el gusto a Linux. No me llegó la nota para el superior, así que hice bachillerato y acabé en Ingeniería Informática. Saqué matrícula de honor en el trabajo final y fui el mejor estudiante de mi promoción.',
      },
      {
        type: 'paragraph',
        text: 'Justo cuando iba a buscar trabajo llegó la pandemia, y aproveché para aprender frontend por mi cuenta. Entré en mi empresa haciendo procesos de datos para un banco y, en cuanto pude, me cambié a lo que quería hacer.',
      },
      {
        type: 'paragraph',
        text: 'Fuera del trabajo hago deporte todos los días y estudio para el B2 de inglés.',
      },
    ],
  },
  {
    id: 'contact',
    heading: 'Escríbeme',
    blocks: [
      {
        type: 'paragraph',
        text: 'Si quieres saber más de algún proyecto o tienes uno entre manos, cuéntamelo.',
      },
    ],
  },
];
