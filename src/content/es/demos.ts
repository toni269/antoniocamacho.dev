/** Demonstration texts, copied literally from contenido.md. All data is invented. */
import { shopWords } from '../shop-words';
import type { Demos } from '../types';

const words = shopWords.es;

export const demos: Demos = {
  intro:
    'No puedo enseñarte las pantallas de los clientes, así que he rehecho la idea de cada una en pequeño. Tócalas, también con el teclado.',
  maps: {
    label: 'Cómo estaba',
    before: 'Antes',
    after: 'Después',
    pages: ['Una página con mapa', 'Otra página', 'Otra más', 'Y otra'],
    ownCode: 'Su propio código',
    service: 'Un solo servicio de direcciones',
    beforeNote:
      'Un cambio de proveedor hay que hacerlo en cada página, una por una.',
    afterNote: 'Un cambio se hace una vez y llega a todas las páginas.',
  },
  gallery: {
    label: 'Álbum de ejemplo',
    previous: 'Anterior',
    next: 'Siguiente',
    names: ['Playa', 'Montaña', 'Mercado', 'Tren', 'Mirador'],
    kinds: ['foto', 'vídeo', 'vista en 360 grados'],
    heading: 'Pruébala',
    intro:
      'No es la galería del cliente. Es un álbum de viaje que he hecho para enseñarte la idea: el carrusel, las miniaturas y la rejilla señalan siempre lo mismo.',
    view: 'Vista',
    views: ['Carrusel', 'Rejilla'],
    open: 'Abrir {name} en el carrusel',
    note: 'Estás en la {pos} de {total}. Todo lee ese mismo número, así que nada se descoloca.',
  },
  shop: {
    label: 'Filtrar productos',
    filters: [...words.filters],
    products: [...words.products],
    brand: words.brand,
    play: words.play,
    pause: words.pause,
    progress: words.progress,
    count:
      'El bloque mantiene su sitio, aunque cambien los productos. Ahora hay {count}.',
    heading: 'Pruébalo',
    intro:
      'No es la tienda del cliente: la he rehecho en pequeño, con productos inventados. Cambia lo que quieras y fíjate en que el bloque de la marca no se mueve de su sitio.',
    filter: 'Filtro',
    media: ['Imagen', 'Vídeo'],
    language: 'Idioma',
    note: 'El bloque sigue en segundo lugar. Ahora hay {count} productos.',
  },
};
