/** Project texts, copied literally from contenido.md and kept equal by tests. */
export interface ProjectPart {
  /**
   * `team` and `own` separate the team's work from the owner's; `challenge` opens the page;
   * the rest is `context`.
   */
  kind: 'challenge' | 'team' | 'own' | 'context';
  label: string;
  text: string;
  list?: string[];
}

export interface Project {
  slug: 'mapas' | 'galeria' | 'tienda';
  title: string;
  /** The technical subject, shown under the headline. */
  topic: string;
  /** Tools the topic names, listed on their own in the structured data. */
  topicTools?: string[];
  summary: string;
  parts: ProjectPart[];
  technologies: string;
  deadline?: string;
}

export const projects: Project[] = [
  {
    slug: 'mapas',
    title: 'Cambiar todos los mapas en un mes',
    topic: 'Migración de Mapbox a MapTiler',
    topicTools: ['Mapbox', 'MapTiler'],
    summary:
      'Funcionaban bien, pero había que cambiar de proveedor en todo el frontend, y había que hacerlo antes de agosto.',
    parts: [
      {
        kind: 'context',
        label: 'El problema.',
        text: 'El portal inmobiliario usaba Mapbox para casi todo lo que tenía que ver con mapas: mostrar viviendas y oficinas, la agrupación de marcadores cercanos o convertir unas coordenadas en una dirección. Funcionaba bien, pero había que cambiar de proveedor.',
      },
      {
        kind: 'challenge',
        label: 'El reto.',
        text: 'Pasar todo el frontend a MapTiler en un mes, antes de agosto.',
      },
      {
        kind: 'team',
        label: 'Lo que hicimos.',
        text: 'Migramos la visualización de los mapas, los marcadores y la búsqueda de direcciones. No nos quedamos en cambiar una herramienta por otra: también añadimos una caché de peticiones en el backend, que las intercepta para no repetir la misma consulta dos veces.',
      },
      {
        kind: 'own',
        label: 'Mi parte.',
        text: 'La búsqueda de direcciones (geocodificación) estaba repetida en varias partes de la web. La reuní en un único servicio, tanto para pasar de una dirección a un punto del mapa como al revés. También hice que cada mapa use carga diferida (lazy loading): solo se carga cuando se va a mostrar.',
      },
      {
        kind: 'context',
        label: 'Lo más difícil.',
        text: 'Los mapas no eran lo único que cambiaba. A la vez estábamos pasando el proyecto a una arquitectura hexagonal, de JavaScript a TypeScript y de CSS a Sass, y para nosotros todo eso era nuevo. Era como cambiar las ruedas y el motor en el mismo viaje.',
      },
      {
        kind: 'context',
        label: 'El resultado.',
        text: 'La migración salió en el mes previsto.',
      },
    ],
    technologies: 'Tecnologías: MapTiler, Mapbox, Laravel, TypeScript y Sass.',
    deadline: 'Un mes, antes de agosto',
  },
  {
    slug: 'galeria',
    title: 'Visitar una casa sin salir de la tuya',
    topic: 'Galería multimedia para un portal inmobiliario',
    summary:
      'Fotos, vídeos y recorridos en 360 grados en una misma galería, para hacerte una idea antes de ir a verla.',
    parts: [
      {
        kind: 'context',
        label: 'El problema.',
        text: 'La ficha de una vivienda tiene muchos datos y muchas fotos. Quien la visita quiere hacerse una idea rápida de cómo es la casa antes de ir a verla.',
      },
      {
        kind: 'team',
        label: 'El proyecto.',
        text: 'Entre todo el equipo renovamos la ficha entera. Algunas viviendas tienen además un avatar creado con IA que las explica en vídeo.',
      },
      {
        kind: 'own',
        label: 'Mi parte.',
        text: 'Me encargué de cómo se ve la casa:',
        list: [
          'La primera impresión: la cuadrícula de imágenes que aparece al entrar.',
          'La galería: un carrusel sincronizado, con uno grande y otro de miniaturas que se mueven a la vez. En el grande caben fotos, vídeos de YouTube y Vimeo, recorridos en 360 grados y el vídeo del avatar de IA.',
          'La vista en rejilla: para ver todas las imágenes de un vistazo y elegir.',
          'Compartir la casa: una ventana para enviar los datos por correo o por WhatsApp.',
          'El formulario de la propiedad.',
        ],
      },
      {
        kind: 'own',
        label: 'Un guía que te acompaña.',
        text: 'Si la vivienda tiene avatar, puedes abrirlo en una ventana que aparece por el lado izquierdo y moverla a donde quieras. Así te cuenta cómo es la casa mientras sigues mirando.',
      },
      {
        kind: 'own',
        label: 'Antes de publicar.',
        text: 'También revisé y mejoré el código de mis compañeros para el despliegue.',
      },
    ],
    technologies: 'Tecnologías: Laravel, Blade y Vue.',
  },
  {
    slug: 'tienda',
    title: 'Una tienda que cada marca puede componer',
    topic: 'Tienda online con Angular y SAP Spartacus',
    topicTools: ['Angular'],
    summary:
      'Un listado de productos que mezcla los resultados de búsqueda con contenido propio, sin que se note la costura.',
    parts: [
      {
        kind: 'context',
        label: 'El problema.',
        text: 'Una gran marca de moda y perfumería quería que su listado de productos fuera algo más que una cuadrícula: poder intercalar sus propios bloques entre los resultados de búsqueda.',
      },
      {
        kind: 'challenge',
        label: 'El reto.',
        text: 'Los resultados cambian con cada búsqueda y cada filtro, así que los bloques tenían que encajar siempre, de forma dinámica.',
      },
      {
        kind: 'team',
        label: 'Lo que hicimos.',
        text: 'Entre todo el equipo desarrollamos la interfaz de la tienda, la preparamos para varios idiomas (internacionalización) e incluimos los vídeos cuidando el rendimiento. Cuando estuvo estable, seguimos con el mantenimiento.',
      },
      {
        kind: 'own',
        label: 'Mi parte.',
        text: 'Resolví ese listado de productos (PLP) y creé componentes que podían mostrar una imagen o un vídeo con su propio reproductor de vídeo. También trabajé en la ficha de producto (PDP), en las traducciones y en la incorporación de un método de pago para Brasil.',
      },
      {
        kind: 'team',
        label: 'Después del lanzamiento.',
        text: 'Ya en mantenimiento, refactorizamos código para dejar más simple lo que se podía haber hecho mejor.',
      },
    ],
    technologies: 'Tecnologías: Angular y SAP Spartacus.',
  },
];

/** The technologies of a project without their label. */
export function technologyList(project: Project) {
  return project.technologies.replace('Tecnologías: ', '');
}
