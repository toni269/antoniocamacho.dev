/** Navigation, not-found and search texts, copied literally from contenido.md. */
export interface PageMeta {
  path: '/' | '/proyectos/mapas' | '/proyectos/galeria' | '/proyectos/tienda';
  title: string;
  description: string;
}

export const ui = {
  backHome: 'Volver al inicio',
  goContact: 'Ir a contacto',
  skipToContent: 'Saltar al contenido',
  /** The label of the not-found text, used as its heading and title. */
  notFoundHeading: 'Página no encontrada',
  notFoundMessage:
    'He buscado por dentro y esta página no está. Revisa la dirección o vuelve al inicio.',
  portraitAlt:
    'Antonio, con barba larga, señala la taza que tiene en la mano con cara divertida.',
};

export const pages: PageMeta[] = [
  {
    path: '/',
    title: 'Antonio Camacho Mira, desarrollador frontend',
    description:
      'Desarrollador frontend en Elche. Mi historia, tres proyectos contados por dentro y cómo trabajo.',
  },
  {
    path: '/proyectos/mapas',
    title: 'Cambiar todos los mapas en un mes | Antonio Camacho Mira',
    description:
      'Cómo migramos los mapas de un portal inmobiliario en un mes, y qué parte hice yo.',
  },
  {
    path: '/proyectos/galeria',
    title: 'Visitar una casa sin salir de la tuya | Antonio Camacho Mira',
    description:
      'Una galería con fotos, vídeos y recorridos en 360 grados para un portal inmobiliario.',
  },
  {
    path: '/proyectos/tienda',
    title: 'Una tienda que cada marca puede componer | Antonio Camacho Mira',
    description:
      'Un listado de productos que combina resultados de búsqueda y contenido de la marca.',
  },
];
