/** The invented drawings of the demonstrations, as in the canvas. They use the page's colors. */
export interface Drawing {
  /** Filled like the page. */
  f?: string;
  /** Filled with the accent color. */
  a?: string;
  /** Lines only. */
  l?: string;
  /** Accent, drawn over the lines. */
  t?: string;
  /** Text color on the accent, without outline. */
  o?: string;
}

const R = (x: number, y: number, w: number, h: number) =>
  `M${x} ${y} h${w} v${h} h-${w} Z `;
const C = (x: number, y: number, r: number) =>
  `M${x - r} ${y} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 -${2 * r} 0 Z `;
const awning = (n: number) => `M${20 + n * 20} 18 h20 v16 q-10 11 -20 0 Z `;

/** Beach, mountain, market, train and viewpoint. */
export const photos: Drawing[] = [
  {
    f: C(124, 26, 11),
    a: 'M34 54 Q58 22 82 54 Z',
    l: 'M0 46 H28 M88 46 H160 M100 54 q5 -4 10 0 t10 0 t10 0 M0 70 Q80 58 160 74 M58 34 V84 M76 88 L106 82 L110 87 L80 94 Z',
  },
  {
    f: 'M46 100 L100 18 L154 100 Z',
    a: C(34, 24, 9),
    l: 'M0 74 L36 42 L66 70 M84 42 L93 38 L100 47 L107 38 L116 42 M12 100 v-14 m-6 6 l6 -9 l6 9 M30 100 v-18 m-7 8 l7 -11 l7 11',
  },
  {
    f: awning(1) + awning(3) + awning(5) + R(28, 64, 104, 22),
    a: awning(0) + awning(2) + awning(4),
    l:
      'M26 42 V94 M134 42 V94 M0 94 H160 ' +
      [40, 56, 72, 88, 104, 120].map((x) => C(x, 58, 6)).join(''),
  },
  {
    f: 'M0 32 H110 Q140 34 150 72 H0 Z',
    l:
      R(8, 40, 18, 12) +
      R(34, 40, 18, 12) +
      R(100, 40, 14, 12) +
      'M0 60 H146 M0 80 H160 M0 86 H160 M16 80 v6 M46 80 v6 M76 80 v6 M106 80 v6 M136 80 v6',
    t: C(76, 50, 16),
    o: 'M71 41 L86 50 L71 59 Z',
  },
  {
    f: 'M0 16 Q80 34 160 16 V84 Q80 66 0 84 Z',
    a: C(130, 38, 7),
    l: 'M6 80 L38 42 L62 70 M50 68 L92 36 L126 74 M54 88 q26 10 52 0 m-7 -4 l8 3 l-5 7',
  },
];

const bottle = (wide: boolean): Drawing =>
  wide
    ? { f: R(50, 42, 60, 52), l: R(70, 18, 20, 14) + 'M75 32 v10 M85 32 v10' }
    : { f: R(62, 30, 36, 66), l: R(72, 14, 16, 16) };

/** The six products, in the order of their names. */
export const goods: Drawing[] = [
  { ...bottle(true), a: C(80, 68, 11) },
  {
    f: R(44, 46, 72, 46),
    a: R(74, 56, 12, 9),
    l: 'M62 46 V36 Q62 20 80 20 Q98 20 98 36 V46 M44 60 H74 M86 60 H116',
  },
  { ...bottle(false), a: 'M68 66 H92 A12 12 0 0 1 68 66 Z' },
  {
    f: 'M66 14 H72 Q80 27 88 14 H94 L91 44 L114 98 H46 L69 44 Z',
    a: R(68, 41, 24, 5),
    l: 'M70 98 L76 54 M90 98 L84 54',
  },
  { ...bottle(true), a: 'M62 72 q9 -9 18 0 t18 0 v10 h-36 Z' },
  {
    f: 'M12 46 H148 V64 H12 Z',
    a: R(60, 38, 8, 34) + R(92, 38, 8, 34),
    l: 'M68 38 H92 M68 72 H92 M80 55 H100 ' + C(116, 55, 1.5) + C(128, 55, 1.5),
  },
];

export const brandScene: Drawing = {
  a: C(112, 44, 13),
  l: 'M20 110 V42 H52 V110 M28 42 V26 H44 V42 M84 110 Q88 66 112 66 Q136 66 140 110 M66 24 l6 6 M66 36 h-8 M78 18 v-8',
};
