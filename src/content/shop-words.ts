/** The words of the invented shop, in the languages its demonstration switches between. */
export const shopWords = {
  es: {
    name: 'Español',
    filters: ['Todo', 'Perfumes', 'Moda'],
    products: [
      'Perfume floral',
      'Bolso pequeño',
      'Perfume cítrico',
      'Vestido largo',
      'Colonia fresca',
      'Cinturón',
    ],
    brand: 'Contenido de la marca',
    play: 'Reproducir',
    pause: 'Pausar',
    progress: 'Avance del vídeo',
  },
  en: {
    name: 'English',
    filters: ['All', 'Perfumes', 'Fashion'],
    products: [
      'Floral perfume',
      'Small handbag',
      'Citrus perfume',
      'Long dress',
      'Fresh cologne',
      'Belt',
    ],
    brand: 'Content from the brand',
    play: 'Play',
    pause: 'Pause',
    progress: 'Video progress',
  },
  'pt-BR': {
    name: 'Português',
    filters: ['Tudo', 'Perfumes', 'Moda'],
    products: [
      'Perfume floral',
      'Bolsa pequena',
      'Perfume cítrico',
      'Vestido longo',
      'Colônia fresca',
      'Cinto',
    ],
    brand: 'Conteúdo da marca',
    play: 'Reproduzir',
    pause: 'Pausar',
    progress: 'Progresso do vídeo',
  },
} as const;

export type ShopLanguage = keyof typeof shopWords;
