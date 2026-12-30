/** Home page texts, copied literally from contenido.md and kept equal by tests. */
export type Block =
  | { type: 'paragraph'; text: string }
  | {
      type: 'subsection';
      heading: string;
      paragraphs: string[];
      /** A fact repeated from the paragraphs, shown in the margin. */
      note?: { figure?: string; text: string };
    }
  | { type: 'shortcuts'; parts: { text: string; href?: string }[] }
  | { type: 'list'; heading: string; items: string[] };

export interface HomeSection {
  id: 'cover' | 'story' | 'projects' | 'work' | 'outside' | 'contact';
  heading: string;
  blocks: Block[];
}

export const homeSections: HomeSection[] = [
  {
    id: 'cover',
    heading: 'Antonio Camacho Mira',
    blocks: [
      {
        type: 'paragraph',
        text: 'Desarrollador frontend e ingeniero informático',
      },
      {
        type: 'paragraph',
        text: 'Vue, Angular, TypeScript y Laravel. En Elche (Alicante), en remoto.',
      },
      {
        type: 'paragraph',
        text: 'Me gusta entender cómo funcionan las cosas por dentro.',
      },
      {
        type: 'paragraph',
        text: 'Ahora trabajo en el portal de una inmobiliaria internacional.',
      },
      {
        type: 'shortcuts',
        parts: [
          { text: 'Puedes ver ' },
          { text: 'lo que he construido', href: '#proyectos' },
          { text: ', leer ' },
          { text: 'cómo acabé aquí', href: '#historia' },
          { text: ' o ' },
          { text: 'escribirme', href: '#contacto' },
          { text: '.' },
        ],
      },
    ],
  },
  {
    id: 'projects',
    heading: 'Tres proyectos',
    blocks: [
      {
        type: 'list',
        heading: 'También he trabajado en',
        items: [
          'Un editor de páginas en React, hecho con Craft.js para una sección de financiación. Hacía falta una mano para llegar a la entrega, así que aprendí React desde cero, en cerca de un mes.',
          'Las piezas de la interfaz del portal inmobiliario: botones, cuadrículas, campos de formulario y una subida de archivos hecha a medida, para que todo tenga el mismo aspecto. Muchas están también en Storybook.',
          'La página de búsqueda de viviendas, renovada de arriba abajo y con filtros nuevos. Y, aparte, un cuadro de búsqueda con IA y pestañas configurables.',
          'Portadas regionales que cada socio de la inmobiliaria puede personalizar.',
        ],
      },
    ],
  },
  {
    id: 'story',
    heading: 'Mi historia',
    blocks: [
      {
        type: 'subsection',
        heading: 'Cómo empezó',
        paragraphs: [
          'Mi abuelo me regaló un ordenador por mi primera comunión y yo lo rompía cada dos por tres, porque no sabía lo que hacía con él. Siempre había una forma de arreglarlo, pero yo no la entendía, así que me entró interés por saber cómo funcionaba por dentro.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Los estudios',
        paragraphs: [
          'De pequeño ya quería ir a la universidad, aunque por el camino largo: grado medio, superior y universidad, para especializarme en informática. Empecé por el grado medio de sistemas y redes, donde le cogí el gusto a Linux, y al principio también pensé en quedarme en la FP y trabajar en una tienda de ordenadores. Pero quería saber más. No me llegó la nota de corte para el superior, así que hice bachillerato y acabé estudiando Ingeniería Informática en la Universidad Miguel Hernández de Elche.',
          'Me fue muy bien: saqué un 10 en el trabajo final, matrícula de honor y como mejor estudiante de mi promoción. Durante la carrera también hice aplicaciones para las gafas HoloLens, pensadas para personas con problemas de visión después de un derrame cerebral. Tuve muy buenos profesores de diseño, web y accesibilidad, que me orientaron hacia el frontend.',
        ],
        note: {
          figure: '10',
          text: 'en el trabajo final, matrícula de honor y como mejor estudiante de mi promoción.',
        },
      },
      {
        type: 'subsection',
        heading: 'La pandemia',
        paragraphs: [
          'Justo cuando iba a buscar trabajo llegó la pandemia, y aproveché esos meses para aprender frontend por mi cuenta.',
          'En julio de 2020 entré en la empresa en la que sigo. Yo quería hacer frontend, pero empecé creando procesos de datos para un banco. Al año surgió la oportunidad de cambiar y la aproveché.',
        ],
      },
      {
        type: 'subsection',
        heading: 'El frontend',
        paragraphs: [
          'Lo primero fue una web para contratar la luz, que ya estaba en marcha: la mantenía y le añadía pantallas. Después pasé a la tienda online de una gran marca de moda y perfumería, y de ahí al portal inmobiliario en el que estoy ahora. Hoy trabajo sobre todo con Vue, Angular y Laravel.',
        ],
      },
    ],
  },
  {
    id: 'work',
    heading: 'Cómo trabajo',
    blocks: [
      {
        type: 'subsection',
        heading: 'Con el equipo',
        paragraphs: [
          'Siempre me ha atraído enseñar. Di extraescolares de informática y clases particulares a compañeros de la carrera, y en el grupo de estudio nos ayudábamos y recurrían a mí cuando tenían dudas.',
          'Cuando la IA llegó a nuestro proyecto, me puse a estudiar el desarrollo asistido por IA con criterio, con especificaciones claras y reglas sobre qué hacer y qué no. Luego di varias clases online a mis compañeros para que todos pudiéramos aprovecharla. Y si alguien se atasca, busco cómo se hace y le echo una mano.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Con el cliente',
        paragraphs: [
          'También redacto especificaciones y preparo estimaciones. Si alguien del cliente ve algo raro en la web, lo miramos juntos, porque a veces es un error y otras es la caché que hace que la página vaya rápida. Busco la causa, la explico sin tecnicismos y acordamos qué hacer. Con los clientes, siempre en inglés.',
        ],
        note: { text: 'Con los clientes, siempre en inglés.' },
      },
      {
        type: 'subsection',
        heading: 'Accesibilidad',
        paragraphs: [
          'No todo el mundo usa un ratón ni ve la pantalla igual, así que cuido la accesibilidad web. Me fijo en que todo se pueda usar con el teclado, en que siempre se vea dónde estás, en que los iconos tengan un nombre que pueda leer un lector de pantalla y en que los colores tengan contraste suficiente.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Lo que quiero ahora',
        paragraphs: [
          'Quiero seguir mejorando en frontend y que el equipo pueda acudir a mí cuando tenga dudas. También quiero aprender más backend.',
        ],
      },
    ],
  },
  {
    id: 'outside',
    heading: 'Fuera del trabajo',
    blocks: [
      {
        type: 'paragraph',
        text: 'Hago deporte todos los días y estoy estudiando para el B2 de inglés.',
      },
    ],
  },
  {
    id: 'contact',
    heading: 'Contacto',
    blocks: [
      {
        type: 'paragraph',
        text: 'Si quieres preguntarme algo, escríbeme. Estoy en Elche y trabajo en remoto.',
      },
    ],
  },
];
