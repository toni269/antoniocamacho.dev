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
      'Había que reducir el coste de los mapas, así que cambiamos de proveedor en todo el frontend antes de agosto.',
    parts: [
      {
        kind: 'context',
        label: 'El problema.',
        text: 'El portal inmobiliario usaba Mapbox para casi todo lo que tenía que ver con mapas: mostrar viviendas y oficinas, la agrupación de marcadores cercanos o convertir unas coordenadas en una dirección. Funcionaba bien, pero había que reducir el coste de los mapas.',
      },
      {
        kind: 'challenge',
        label: 'El reto.',
        text: 'Pasar todo el frontend a MapTiler en un mes, antes de agosto.',
      },
      {
        kind: 'team',
        label: 'Lo que hicimos.',
        text: 'Migramos los mapas, los marcadores y la búsqueda de direcciones a MapTiler. Un compañero de backend añadió además una caché de peticiones en el backend.',
      },
      {
        kind: 'own',
        label: 'Mi parte.',
        text: 'Me encargué de todo el frontend y también del estudio y la documentación. Adapté el SDK para que fuera más fácil de usar y creé interfaces y clases para poder añadir mapas, popups, clusters o marcadores sin complicaciones. La búsqueda de direcciones (geocodificación) estaba repetida en varias partes de la web, así que la reuní en un único servicio. También optimicé la carga de recursos y el dibujado de los mapas, con carga diferida (lazy loading) para que cada uno se cargue solo cuando se va a mostrar.',
      },
      {
        kind: 'context',
        label: 'Lo más difícil.',
        text: 'A la vez estábamos pasando el proyecto a una arquitectura hexagonal, de JavaScript a TypeScript y de CSS a Sass, y todo eso era nuevo para nosotros.',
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
    title: 'Las fotos y los vídeos de cada vivienda',
    topic: 'Galería multimedia para un portal inmobiliario',
    summary:
      'Juntamos fotos, vídeos y recorridos en 360 grados en una galería, para que puedas ver cómo es la casa antes de ir.',
    parts: [
      {
        kind: 'context',
        label: 'El problema.',
        text: 'La ficha de una vivienda tiene muchos datos y muchas fotos, y quien la visita quiere saber rápido cómo es la casa antes de ir a verla.',
      },
      {
        kind: 'team',
        label: 'El proyecto.',
        text: 'Renovamos la ficha entera entre todo el equipo. Algunas viviendas tienen además un avatar creado con IA que las explica en vídeo.',
      },
      {
        kind: 'own',
        label: 'Mi parte.',
        text: 'Me encargué de la parte donde se ve la casa:',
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
        label: 'El avatar.',
        text: 'Si la vivienda tiene avatar, puedes abrirlo en una ventana que sale por la izquierda y moverla a donde quieras, para que te cuente la casa mientras sigues mirando.',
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
    title: 'Bloques de la marca dentro del listado de productos',
    topic: 'Tienda online con Angular y SAP Spartacus',
    topicTools: ['Angular'],
    summary:
      'La marca quería meter su propio contenido entre los resultados de búsqueda, y tenía que encajar con cualquier filtro.',
    parts: [
      {
        kind: 'context',
        label: 'El problema.',
        text: 'Una gran marca de moda y perfumería no quería que su listado de productos fuera solo una cuadrícula. Quería poder meter sus propios bloques entre los resultados de búsqueda.',
      },
      {
        kind: 'challenge',
        label: 'El reto.',
        text: 'Los resultados cambian con cada búsqueda y cada filtro, y los bloques tenían que encajar siempre.',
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
        text: 'Ya en mantenimiento, refactorizamos código para simplificar cosas que se podían haber hecho mejor.',
      },
    ],
    technologies: 'Tecnologías: Angular y SAP Spartacus.',
  },
];

/** The technologies of a project without their label. */
export function technologyList(project: Project) {
  return project.technologies.replace('Tecnologías: ', '');
}
