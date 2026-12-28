/* 顏色變數與像素大小（theme.u 是一個像素在房間座標裡的邊長） */
export const theme = {
  u: 3,
  wall: null,
  floor: null,
  v: {
    red: '#e4433f',
    red2: '#a8283a',
    wall: '#3e8f9c',
    wall2: '#357f8e',
    wain: '#274b69',
    wain2: '#1d3a57',
    rail: '#f4e3b2',
    sky1: '#6cc9f2',
    sky2: '#bdeaf5',
    hill: '#6ab04c',
    hill2: '#3f8a45',
    bld: '#f0a35e',
    bld2: '#d97b4a',
    f1: '#d99a5b',
    f2: '#e8b574',
    f3: '#c4834a',
    wood: '#b5652f',
    wood2: '#7a3d22',
    wood3: '#dd9146',
    rug: '#4b3f8f',
    rug2: '#f2c14e',
    leaf: '#4aa352',
    leaf2: '#2c7742',
    shadow: '#7a4a2c',
    rope: '#f4e3b2',
    rope2: '#c9a266',
    cloth: '#e76f8a',
    cloth2: '#b8476b',
    card: '#fff6dc',
    ink: '#23203f',
    soft: '#ffe09a',
    mute: '#6a5a78',
    white: '#ffffff',
  },
};

export const OUTLINE =
  'path:not([stroke]):not([opacity]),rect:not([opacity]):not([fill=transparent]),ellipse:not([stroke]):not([opacity]):not([fill*=shadow]),circle:not([stroke]){stroke:#23203f;stroke-width:var(--px)}path[opacity]{display:none}'.replace(
    /(^|,)(?=[a-z])/g,
    '$1.ol ',
  );

const mix = (a, b, t) =>
  '#' +
  [1, 3, 5]
    .map((i) =>
      Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');

const UI_COLORS = ['card', 'ink', 'soft', 'mute', 'white', 'red', 'red2'];
const colors = {};

export function applyColors(n) {
  for (const [k, v] of Object.entries(theme.v)) {
    let x = v;
    if (n && !UI_COLORS.includes(k) && /^#.{6}$/.test(v)) {
      x = mix(v, '#1a1c4a', 0.52);
      if (k == 'sky1') x = '#141a44';
      if (k == 'sky2') x = '#4a4488';
    }
    colors[k] = x;
    document.documentElement.style.setProperty('--' + k, x);
  }
  document.documentElement.style.colorScheme = 'light';
}

export const resolveColors = (s) =>
  s.replace(/var\(--([\w]+)\)/g, (_, k) => (k == 'px' ? theme.u : colors[k] || '#888'));
