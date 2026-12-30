/** Project texts, copied literally from contenido.md and kept equal by tests. */
import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'maps',
    title: 'Cambiar todos los mapas en un mes',
    topic: 'Migración de Mapbox a MapTiler',
    topicTools: ['Mapbox', 'MapTiler'],
    summary:
      'Había que cambiar el proveedor de mapas en todo el portal antes de agosto, mientras pasábamos el código a TypeScript y a una arquitectura hexagonal.',
    done: 'Lo que hice: me encargué de todo el frontend. La búsqueda de direcciones estaba repetida en varias páginas y la reuní en un servicio. Cada mapa se carga solo cuando se va a ver.',
    intro:
      'Había que cambiar el proveedor de mapas en todo el frontend de un portal inmobiliario antes de agosto. Me encargué de esa parte, desde el estudio hasta la documentación.',
    built: {
      heading: 'Cómo quedó',
      paragraphs: [
        'Entre las páginas y el proveedor hay ahora una capa nuestra. Las páginas le piden un mapa o una dirección, y es ella la que habla con MapTiler.',
        'En el backend, un compañero añadió una caché de peticiones.',
      ],
      diagram: {
        label:
          'Esquema: las páginas usan una capa propia, y esa capa usa MapTiler',
        levels: [
          {
            heading: 'Lo que ve la gente',
            boxes: ['Mapa de viviendas', 'Mapa de oficinas'],
          },
          {
            heading: 'La capa que hice',
            boxes: ['Mapas, popups y marcadores', 'Servicio de direcciones'],
          },
          { heading: 'El proveedor', boxes: ['MapTiler'] },
        ],
      },
    },
    decisions: {
      heading: 'Qué decidí y por qué',
      items: [
        {
          heading: 'Interfaces y clases propias.',
          text: 'Adapté el SDK para poder añadir mapas, popups, marcadores o una agrupación de marcadores sin complicaciones.',
        },
        {
          heading: 'Un solo servicio de direcciones.',
          text: 'Convertir coordenadas en una dirección (geocodificación) estaba repetido en varias partes de la web. Lo reuní para cambiarlo en un único sitio.',
        },
        {
          heading: 'Cada mapa se carga cuando toca.',
          text: 'Con carga diferida (lazy loading), un mapa que nadie llega a ver no hace trabajar al navegador.',
        },
      ],
    },
    closing: [
      {
        heading: 'Lo más difícil.',
        text: 'A la vez estábamos pasando el proyecto a una arquitectura hexagonal, de JavaScript a TypeScript y de CSS a Sass. Todo eso era nuevo para nosotros.',
      },
      {
        heading: 'Cómo acabó.',
        text: 'La migración salió a tiempo.',
      },
    ],
    technologies: 'Tecnologías: MapTiler, Mapbox, Laravel, TypeScript y Sass.',
  },
  {
    id: 'gallery',
    title: 'Ver una casa antes de visitarla',
    topic: 'Galería multimedia para un portal inmobiliario',
    summary:
      'Cada vivienda puede tener fotos, vídeos y recorridos en 360 grados. Había que juntarlo todo para que quien la visita sepa rápido cómo es la casa antes de ir.',
    done: 'Lo que hice: la cuadrícula de entrada, la galería con dos carruseles que se mueven a la vez, la vista en rejilla, el formulario y la ventana del avatar de IA que tienen algunas viviendas.',
    intro:
      'Cada vivienda puede tener fotos, vídeos y recorridos en 360 grados. Había que juntarlo todo para que quien la visita sepa rápido cómo es la casa antes de ir.',
    decisions: {
      heading: 'Lo que hice',
      items: [
        {
          heading: 'La cuadrícula de entrada.',
          text: 'Las imágenes que aparecen al abrir la vivienda. Son la primera impresión de la casa.',
        },
        {
          heading: 'Dos carruseles que van a la vez.',
          text: 'Un carrusel sincronizado, con uno grande y otro de miniaturas. En el grande caben fotos, vídeos de YouTube y Vimeo, recorridos en 360 grados y el vídeo del avatar de IA.',
        },
        {
          heading: 'La vista en rejilla.',
          text: 'Para ver todas las imágenes de un vistazo y elegir.',
        },
        {
          heading: 'El avatar de IA.',
          text: 'Algunas viviendas tienen uno que las explica. Hice la ventana que lo muestra mientras sigues mirando la casa.',
        },
        {
          heading: 'Compartir y preguntar.',
          text: 'Una ventana para enviar los datos por correo o por WhatsApp, y el formulario de la propiedad.',
        },
      ],
    },
    closing: [
      {
        heading: 'En equipo.',
        text: 'Renovamos la ficha entera entre todos. Yo me encargué de la parte donde se ve la casa.',
      },
      {
        heading: 'Antes de publicar.',
        text: 'También revisé y mejoré el código de mis compañeros para el despliegue.',
      },
    ],
    technologies: 'Tecnologías: Laravel, Blade y Vue.',
  },
  {
    id: 'shop',
    title: 'Bloques de la marca entre los productos',
    topic: 'Tienda online con Angular y SAP Spartacus',
    topicTools: ['Angular'],
    summary:
      'La marca quería meter su propio contenido dentro del listado, y tenía que encajar con cualquier búsqueda y cualquier filtro.',
    done: 'Lo que hice: ese listado, y los componentes que muestran una imagen o un vídeo con su propio reproductor. También trabajé en la ficha de producto y en las traducciones.',
    intro:
      'Una gran marca de moda y perfumería quería meter su propio contenido dentro del listado de productos, y tenía que encajar con cualquier búsqueda y cualquier filtro.',
    decisions: {
      heading: 'Lo que hice',
      items: [
        {
          heading: 'El listado de productos (PLP).',
          text: 'Lo resolví para que los bloques de la marca encajaran entre los resultados, con cualquier búsqueda y cualquier filtro.',
        },
        {
          heading: 'Imagen o vídeo en el mismo sitio.',
          text: 'Creé componentes que podían mostrar una imagen o un vídeo, con su propio reproductor de vídeo.',
        },
        {
          heading: 'La ficha de producto (PDP).',
          text: 'También trabajé en la página de cada producto y en las traducciones.',
        },
        {
          heading: 'Pagar desde Brasil.',
          text: 'Trabajé en la incorporación de un método de pago para ese país.',
        },
      ],
    },
    closing: [
      {
        heading: 'En equipo.',
        text: 'Entre todos desarrollamos la interfaz de la tienda, la preparamos para varios idiomas (internacionalización) e incluimos los vídeos cuidando el rendimiento.',
      },
      {
        heading: 'Después del lanzamiento.',
        text: 'Seguimos con el mantenimiento y refactorizamos código, para simplificar cosas que se podían haber hecho mejor.',
      },
    ],
    technologies: 'Tecnologías: Angular y SAP Spartacus.',
  },
];
