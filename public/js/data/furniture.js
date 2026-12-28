/* 家具：w、h 是大小，d() 畫圖（原點在底部中央），s 是貓可以坐的位置 */
import { box, ellipse, plantSVG, shadow } from '../core/svg.js';

const cushion = (a, b) => [
  [
    -20,
    shadow(88, 18) +
      `<path d="M-84,-8Q-88,12 0,13T84,-8Z" fill="${b}"/>${ellipse(0, -9, 84, 20, a)}${ellipse(0, -10, 58, 12, b, 'opacity=".6"')}`,
  ],
];

const roundTable = (a, b, c) =>
  shadow(66) +
  box(-8, -72, 16, 68, b) +
  `<path d="M-40,2Q-36,-12 0,-12T40,2Z" fill="${b}"/><path d="M-94,-78Q-94,-54 0,-54T94,-78Z" fill="${b}"/>${ellipse(0, -80, 94, 22, a)}${ellipse(-6, -82, 80, 16, c)}`;

export const FURNITURE = {
  mine: {
    n: '你的桌子',
    p: 0,
    w: 94,
    h: 104,
    d: () => [[0, roundTable('var(--wood)', 'var(--wood2)', 'var(--wood3)')]],
    s: [],
  },
  table: {
    n: '客桌',
    p: 40,
    w: 88,
    h: 150,
    d: () => [
      [
        -34,
        box(-30, -134, 60, 10, 'var(--wood2)') +
          box(-30, -124, 8, 120, 'var(--wood2)') +
          box(22, -124, 8, 120, 'var(--wood2)') +
          box(-14, -124, 6, 70, 'var(--wood)') +
          box(6, -124, 6, 70, 'var(--wood)'),
      ],
      [
        0,
        shadow(62) +
          box(-7, -66, 14, 62, '#5a6b8c') +
          `<path d="M-34,2Q-30,-10 0,-10T34,2Z" fill="#5a6b8c"/><path d="M-80,-70Q-80,-50 0,-50T80,-70Z" fill="#c9bfae"/>${ellipse(0, -72, 80, 19, '#fffaf0')}`,
      ],
    ],
    s: [],
  },
  cushR: { n: '粉紅坐墊', p: 15, w: 84, h: 32, d: () => cushion('var(--cloth)', 'var(--cloth2)'), s: [[0, -5, 'any']] },
  cushB: { n: '藍色坐墊', p: 15, w: 84, h: 32, d: () => cushion('#3b74bd', '#2a5894'), s: [[0, -5, 'any']] },
  box: {
    n: '紙箱',
    p: 10,
    w: 70,
    h: 60,
    d: () => [
      [
        -24,
        ellipse(4, 1, 84, 14, 'var(--shadow)') +
          '<path d="M-62,-56H62V-6H-62Z" fill="var(--wood2)"/><path d="M-62,-56L-92,-40L-84,-32L-62,-46ZM62,-56L92,-40L84,-32L62,-46Z" fill="var(--wood3)"/>',
      ],
      [
        1,
        '<path d="M-68,-46H68L64,2H-64Z" fill="var(--wood)"/><path d="M-68,-46L-74,-26H-10L-4,-46Z" fill="var(--wood3)"/><text x="26" y="-14" text-anchor="middle" font-size="18" fill="var(--white)">貓專用</text>',
      ],
    ],
    s: [[0, -14, 'sit']],
  },
  plant: { n: '龜背芋', p: 20, w: 50, h: 150, d: () => [[0, plantSVG(0, 0, 0.86)]], s: [] },
  lamp: {
    n: '立燈',
    p: 35,
    w: 36,
    h: 196,
    d: () => [
      [
        0,
        shadow(34, 9) +
          box(-4, -150, 8, 146, '#4a4560') +
          ellipse(0, -4, 28, 8, '#4a4560') +
          '<path d="M-24,-192H24L38,-144H-38Z" fill="#ffd66b"/><path d="M-30,-160H30L34,-150H-34Z" fill="#e89a3a"/>',
      ],
    ],
    s: [],
  },
  post: {
    n: '貓抓柱',
    p: 45,
    w: 52,
    h: 136,
    d: () => [
      [
        0,
        shadow(54) +
          box(-13, -112, 26, 104, 'var(--rope)') +
          [0, 1, 2, 3, 4, 5, 6, 7]
            .map((i) => `<path d="M-13,${-104 + i * 12}H13" stroke="var(--rope2)" stroke-width="4"/>`)
            .join('') +
          box(-50, -14, 100, 16, 'var(--wood)') +
          box(-50, -126, 100, 16, '#4aa38f') +
          '<path d="M42,-110V-78" stroke="#23203f" stroke-width="3"/><circle cx="42" cy="-70" r="9" fill="var(--red)"/>',
      ],
    ],
    s: [[0, -124, 'loaf']],
  },
  shelf: {
    n: '書櫃',
    p: 70,
    w: 70,
    h: 186,
    d: () => {
      let b = '';
      const C = ['#e4433f', '#3b74bd', '#f2c14e', '#4aa352', '#e76f8a', '#7b5fb5', '#fff6dc'];
      for (let r = 0; r < 3; r++)
        for (let i = 0, x = -54; x < 44; i++) {
          const w = 11 + ((i * 5 + r * 3) % 7),
            h = 30 + ((i * 7 + r * 5) % 12);
          b += box(x, -124 + r * 52 - h + 8, w, h, C[(i * 3 + r * 2) % 7]);
          x += w;
        }
      return [
        [
          0,
          shadow(74) +
            box(-68, -182, 136, 182, 'var(--wood)') +
            box(-58, -170, 116, 156, 'var(--wood2)') +
            [0, 1, 2].map((r) => box(-58, -116 + r * 52, 116, 8, 'var(--wood)')).join('') +
            b,
        ],
      ];
    },
    s: [[0, -180, 'any']],
  },
  sofa: {
    n: '雙人沙發',
    p: 85,
    w: 118,
    h: 100,
    d: () => [
      [
        -14,
        shadow(120, 16) +
          box(-108, -98, 216, 80, '#c0504d') +
          box(-100, -88, 96, 46, '#d9695f') +
          box(4, -88, 96, 46, '#d9695f') +
          box(-102, -46, 204, 40, '#a83f42') +
          box(-96, -52, 94, 20, '#e88176') +
          box(2, -52, 94, 20, '#e88176'),
      ],
      [2, box(-122, -66, 26, 64, '#c0504d') + box(96, -66, 26, 64, '#c0504d')],
    ],
    s: [
      [-48, -36, 'any'],
      [48, -36, 'any'],
    ],
  },
  tank: {
    n: '水族箱',
    p: 120,
    w: 84,
    h: 146,
    d: () => [
      [
        0,
        shadow(84) +
          box(-78, -58, 156, 58, 'var(--wood2)') +
          box(-68, -48, 62, 38, 'var(--wood)') +
          box(6, -48, 62, 38, 'var(--wood)') +
          box(-80, -142, 160, 84, '#4fb6e0') +
          box(-80, -142, 160, 10, '#23203f') +
          box(-74, -70, 148, 10, '#f0d49a') +
          '<path d="M-52,-70Q-62,-92 -50,-112Q-42,-90 -46,-70ZM46,-70Q38,-88 48,-104Q56,-88 52,-70Z" fill="#4aa352"/><path d="M-20,-100Q-6,-112 8,-100L18,-108V-92L8,-100Q-6,-88 -20,-100Z" fill="#f28a3a"/><path d="M30,-122Q20,-130 12,-122L6,-127V-117L12,-122Q20,-114 30,-122Z" fill="#f2c14e"/><circle cx="-34" cy="-120" r="4" fill="#d8f3ff"/><circle cx="-28" cy="-108" r="3" fill="#d8f3ff"/>',
      ],
    ],
    s: [
      [-96, 8, 'sit', 1],
      [96, 8, 'sit', -1],
    ],
  },
  kota: {
    n: '暖桌',
    p: 150,
    w: 112,
    h: 74,
    d: () => [
      [
        0,
        shadow(120, 20) +
          '<path d="M-84,-52L-118,2Q0,18 118,2L84,-52Z" fill="#d9574f"/><path d="M-58,-44L-78,8L-54,10L-38,-44ZM-10,-44L-12,12H14L12,-44ZM58,-44L78,8L54,10L38,-44Z" fill="#f2c14e"/>' +
          box(-92, -66, 184, 18, 'var(--wood)') +
          box(-86, -70, 172, 8, 'var(--wood3)') +
          ellipse(-20, -74, 20, 6, '#fff') +
          '<circle cx="-28" cy="-80" r="8" fill="#f28a3a"/><circle cx="-13" cy="-80" r="8" fill="#f28a3a"/><circle cx="-20" cy="-91" r="8" fill="#f28a3a"/>',
      ],
    ],
    s: [
      [-82, 12, 'loaf', 1],
      [82, 12, 'loaf', -1],
    ],
  },
};
