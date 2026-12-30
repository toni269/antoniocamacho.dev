/** Navigation, not-found and search texts, copied literally from contenido.md. */
export interface PageMeta {
  path: '/' | '/proyectos/mapas' | '/proyectos/galeria' | '/proyectos/tienda';
  title: string;
  description: string;
  /** Sharing description, also drawn in the share image. */
  invitation: string;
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
    title: 'Antonio Camacho Mira | Desarrollador frontend Vue, Angular',
    description:
      'Desarrollador frontend e ingeniero informático en Elche (Alicante), en remoto. Vue, Angular, TypeScript, Laravel y accesibilidad web.',
    invitation:
      'No me quedo tranquilo hasta entender cómo funciona algo. Mi historia y tres proyectos por dentro.',
  },
  {
    path: '/proyectos/mapas',
    title: 'Migración de Mapbox a MapTiler | Antonio Camacho Mira',
    description:
      'Cómo migramos en un mes los mapas de un portal inmobiliario de Mapbox a MapTiler, con geocodificación, carga diferida y caché en el backend.',
    invitation:
      'Había que cambiar de mapas en todo el frontend antes de agosto. Así lo hicimos.',
  },
  {
    path: '/proyectos/galeria',
    title: 'Galería multimedia inmobiliaria | Antonio Camacho Mira',
    description:
      'Galería multimedia de un portal inmobiliario en Vue y Laravel Blade: carrusel sincronizado, YouTube, Vimeo, recorridos 360° y avatar de IA.',
    invitation:
      'Fotos, vídeos y recorridos en 360 grados, para hacerte una idea de la casa antes de ir a verla.',
  },
  {
    path: '/proyectos/tienda',
    title: 'Tienda online con Angular | Antonio Camacho Mira',
    description:
      'Tienda online con Angular y SAP Spartacus: listado de productos (PLP) con contenido propio, ficha de producto, idiomas y pago para Brasil.',
    invitation:
      'Un listado de productos que mezcla los resultados de búsqueda con contenido propio.',
  },
];
