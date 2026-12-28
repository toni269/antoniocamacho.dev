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
        text: 'No me quedo tranquilo hasta entender cómo funciona algo.',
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
        heading: 'Un ordenador roto',
        paragraphs: [
          'Mi abuelo me regaló un ordenador por mi primera comunión. Yo lo rompía cada dos por tres, porque no sabía lo que hacía con él. Lo curioso es que siempre había una forma de arreglarlo, y yo no entendía cuál.',
          'Para mí era una caja negra, y quise saber qué había dentro.',
        ],
      },
      {
        type: 'subsection',
        heading: 'El camino largo',
        paragraphs: [
          'Empecé por un grado medio de sistemas y redes, donde le cogí el gusto a Linux. Quería seguir con el superior, pero no me llegó la nota de corte. Así que hice bachillerato y acabé en Ingeniería Informática, en la Universidad Miguel Hernández de Elche.',
          'Fue el mejor desvío que pude tomar. Terminé con un 10 en el trabajo final, matrícula de honor y como mejor estudiante de mi promoción. Por el camino desarrollé aplicaciones para las gafas HoloLens, pensadas para personas con problemas de visión tras un derrame cerebral.',
        ],
        note: {
          figure: '10',
          text: 'en el trabajo final, matrícula de honor y como mejor estudiante de mi promoción.',
        },
      },
      {
        type: 'subsection',
        heading: 'Una pandemia de por medio',
        paragraphs: [
          'Cuando salí a buscar trabajo, llegó la pandemia. Pasé esos meses aprendiendo frontend por mi cuenta, para estar listo cuando todo volviera a moverse.',
          'En julio de 2020 entré en la empresa en la que sigo hoy. Quería ser frontend, pero empecé creando procesos de datos para un banco. Un año después surgió la oportunidad de cambiar y no la dejé pasar.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Por fin, el frontend',
        paragraphs: [
          'Mi puerta de entrada fue una web para contratar la luz: ya estaba en marcha, y yo la mantenía y le añadía pantallas. Después llegó la tienda online de una gran marca de moda y perfumería. Y después, el portal inmobiliario en el que trabajo ahora.',
          'Hoy trabajo sobre todo con Vue, Angular y Laravel. La caja negra ha cambiado, pero la curiosidad es la misma.',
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
        heading: 'Aprendo y después lo cuento',
        paragraphs: [
          'Cuando la IA llegó a nuestro proyecto, me puse a estudiar el desarrollo asistido por IA con criterio: con especificaciones claras y reglas que le digan qué hacer y qué no. Luego di varias clases online a mis compañeros para que todos pudiéramos aprovecharla.',
          'Si alguien se atasca, busco cómo se hace y le echo una mano.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Hablo con el cliente',
        paragraphs: [
          'También redacto especificaciones y preparo estimaciones. Si alguien del cliente ve algo raro en la web, lo miramos juntos. A veces es un error y otras, la caché que hace que la página vaya rápida. Mi trabajo es encontrar la causa, explicarla sin tecnicismos y acordar qué hacer. Con los clientes, siempre en inglés.',
        ],
        note: { text: 'Con los clientes, siempre en inglés.' },
      },
      {
        type: 'subsection',
        heading: 'Hago webs que pueda usar cualquiera',
        paragraphs: [
          'No todo el mundo navega con un ratón ni ve la pantalla igual. Por eso cuido la accesibilidad web: me fijo en que todo se pueda usar con el teclado y en que siempre se vea dónde estás. También en que los iconos tengan un nombre que un lector de pantalla pueda leer y en que los colores tengan contraste suficiente.',
          'Son detalles que casi nadie nota cuando están bien, y que dejan a gente fuera cuando faltan.',
        ],
      },
      {
        type: 'subsection',
        heading: 'Hacia dónde voy',
        paragraphs: [
          'Quiero seguir creciendo en frontend y convertirme en alguien a quien el equipo acuda cuando tenga dudas. Y aprender más backend por el camino, que la curiosidad no se me ha pasado.',
        ],
      },
    ],
  },
  {
    id: 'outside',
    heading: 'Cuando cierro el portátil',
    blocks: [
      {
        type: 'paragraph',
        text: 'Hago deporte todos los días y estudio para el B2 de inglés. Las dos cosas funcionan igual: un poco cada día.',
      },
    ],
  },
  {
    id: 'contact',
    heading: '¿Hablamos?',
    blocks: [
      {
        type: 'paragraph',
        text: 'Si algo de esto te ha llamado la atención, escríbeme. Estoy en Elche y trabajo en remoto.',
      },
    ],
  },
];
