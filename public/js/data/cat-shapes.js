/* 貓的輪廓 */
export const CAT_PATHS = {
  head: 'M-45,5C-47,-26 -27,-38 0,-38C27,-38 47,-26 45,5C44,27 25,37 0,37C-25,37 -44,27 -45,5Z',
  earL: 'M-43,-6C-48,-32 -45,-55 -39,-60C-30,-59 -14,-45 -7,-34Z',
  earR: 'M7,-34C14,-45 30,-59 39,-60C45,-55 48,-32 43,-6Z',
  stand: 'M-54,-42C-56,-66 -36,-70 -10,-68C14,-68 42,-74 48,-50C52,-26 38,-18 0,-17C-36,-17 -52,-20 -54,-42Z',
  sit: 'M-32,0C-50,-6 -44,-46 -25,-72C-16,-84 16,-84 25,-72C44,-46 50,-6 32,0Z',
  loaf: 'M-60,-9C-66,-46 -32,-59 4,-57C42,-55 62,-37 58,-10C56,2 -57,2 -60,-9Z',
  hang: 'M-22,22C-29,60 -36,112 -27,134C-17,150 17,150 27,134C36,112 29,60 22,22Z',
};

export const HEAD_PATHS = CAT_PATHS.head + CAT_PATHS.earL + CAT_PATHS.earR;

export const SVG_DEFS =
  ['head', 'stand', 'sit', 'loaf', 'hang']
    .map((k) => `<clipPath id="k-${k}"><path d="${k == 'head' ? HEAD_PATHS : CAT_PATHS[k]}"/></clipPath>`)
    .join('') +
  `<linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sky1)"/><stop offset="1" style="stop-color:var(--sky2)"/></linearGradient>
<radialGradient id="gGlow"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>
<radialGradient id="gMask"><stop offset=".35" stop-color="#5b4038"/><stop offset="1" stop-color="#5b4038" stop-opacity="0"/></radialGradient>
<radialGradient id="gMask2"><stop offset=".3" stop-color="#8a7263"/><stop offset="1" stop-color="#8a7263" stop-opacity="0"/></radialGradient>`;

export const HEAD_POS = {
  stand: [44, -80, 0],
  eat: [60, -36, 14],
  sit: [0, -104, 0],
  loaf: [34, -54, 0],
  sleep: [36, -36, 9],
  roll: [52, -30, 112],
  hang: [0, 8, 0],
};
