/* 畫一隻貓 */
import { blob, ellipse, line } from '../core/svg.js';
import { CAT_PATHS } from '../data/cat-shapes.js';
import { catSave } from '../game.js';

function eyeSVG(x, f) {
  return (
    ellipse(x, 3, 10.5, 12.5, '#0d0b1a') +
    ellipse(x, 4, 7.5, 9, f) +
    `<g class="pu">${ellipse(x, 4, 4.4, 8, '#0d0b1a')}<rect x="${x}" y="-6" width="6" height="6" fill="#fff"/></g>`
  );
}

const SPOTS = {
  stand: [
    [-38, -54],
    [-20, -58],
    [-2, -56],
    [17, -58],
    [-30, -36],
    [-10, -38],
    [10, -38],
    [30, -42],
  ],
  loaf: [
    [-42, -34],
    [-24, -46],
    [-4, -48],
    [16, -46],
    [-32, -18],
    [-12, -26],
    [8, -24],
    [38, -20],
  ],
  sit: [
    [-27, -48],
    [27, -48],
    [-34, -24],
    [34, -24],
    [-18, -64],
    [18, -64],
  ],
  hang: [
    [-20, 56],
    [20, 60],
    [-24, 84],
    [24, 88],
    [-26, 112],
    [26, 114],
  ],
};

function furPattern(c, k) {
  const C = c.c,
    D = c.c2,
    W = c.w;
  let s = '';
  switch (c.kind) {
    case 'tabby':
      if (k == 'head')
        s =
          line('M0,-42V-24M-12,-40L-10,-25M12,-40L10,-25', C, 5) +
          line('M-47,2L-33,5M-46,14L-33,14M47,2L33,5M46,14L33,14', C, 4.5);
      if (k == 'stand')
        s = line('M-40,-74Q-34,-58 -40,-44M-22,-74Q-16,-56 -22,-40M-4,-74Q2,-56 -4,-40M14,-74Q20,-58 14,-44', C, 7);
      if (k == 'loaf') s = line('M-44,-54Q-36,-38 -44,-24M-24,-62Q-16,-44 -24,-28M-4,-64Q4,-46 -4,-30', C, 7);
      if (k == 'sit')
        s = line('M-40,-52Q-28,-52 -22,-46M-46,-34Q-32,-34 -26,-28M40,-52Q28,-52 22,-46M46,-34Q32,-34 26,-28', C, 6);
      if (k == 'hang')
        s = line(
          'M-36,60Q-22,60 -16,66M-36,82Q-24,82 -18,88M-38,106Q-26,106 -20,110M36,60Q22,60 16,66M36,82Q24,82 18,88M38,106Q26,106 20,110',
          C,
          6,
        );
      break;
    case 'spot':
      if (k == 'head')
        s =
          line('M0,-42V-26M-11,-40L-10,-26M11,-40L10,-26', C, 4) +
          line('M-47,4L-34,6M47,4L34,6M-45,15L-34,14M45,15L34,14', C, 4);
      else s = SPOTS[k].map(([x, y], i) => blob(x, y, 7.5, i + 1, C, 0.8) + blob(x, y, 3.6, i + 3, D, 0.8)).join('');
      break;
    case 'calico':
      if (k == 'head') s = blob(-30, -30, 30, 1, C) + blob(32, -32, 29, 2, D);
      if (k == 'stand') s = blob(-38, -62, 24, 3, D) + blob(2, -64, 21, 4, C) + blob(38, -34, 12, 5, D);
      if (k == 'loaf') s = blob(-42, -36, 24, 3, D) + blob(-4, -54, 21, 4, C) + blob(46, -14, 12, 5, D);
      if (k == 'sit') s = blob(-34, -28, 20, 3, D) + blob(32, -52, 19, 4, C);
      if (k == 'hang') s = blob(-22, 70, 18, 3, D) + blob(24, 104, 19, 4, C);
      break;
    case 'tortie':
      if (k == 'head')
        s =
          `<path d="M0,-64L0,8Q-14,34 -50,40L-60,-64Z" fill="${C}"/>` +
          blob(-26, -22, 12, 2, c.b) +
          blob(24, -22, 11, 3, C) +
          blob(32, 20, 11, 5, D) +
          blob(-34, 20, 9, 6, D);
      else
        s = SPOTS[k]
          .map(([x, y], i) => blob(x, y, i % 2 ? 13 : 10, i * 1.7 + k.length, i % 3 == 1 ? D : C, 0.8))
          .join('');
      break;
    case 'cow':
      if (k == 'head')
        s = `<path d="M-60,-70H60V-6Q40,14 28,0Q10,-14 0,-38Q-10,-14 -26,4Q-42,16 -60,-2Z" fill="${C}"/>`;
      if (k == 'stand') s = blob(-32, -58, 23, 2, C) + blob(16, -60, 18, 5, C) + blob(-8, -24, 10, 7, C);
      if (k == 'loaf') s = blob(-38, -40, 23, 2, C) + blob(8, -52, 19, 5, C);
      if (k == 'sit') s = blob(-36, -34, 19, 2, C) + blob(33, -20, 17, 5, C) + blob(22, -66, 12, 3, C);
      if (k == 'hang') s = blob(-22, 96, 20, 2, C) + blob(22, 60, 15, 5, C);
      break;
    case 'tux':
      if (k == 'head') s = `<path d="M0,-22Q7,4 26,13Q32,30 14,42H-14Q-32,30 -26,13Q-7,4 0,-22Z" fill="${C}"/>`;
      if (k == 'stand') s = ellipse(44, -34, 19, 24, C) + ellipse(4, -16, 42, 8, C);
      if (k == 'loaf') s = ellipse(46, -14, 20, 24, C);
      if (k == 'sit') s = `<path d="M-17,-84H17Q20,-54 0,-30Q-20,-54 -17,-84Z" fill="${C}"/>`;
      if (k == 'hang') s = ellipse(0, 70, 14, 58, C);
      break;
    case 'point':
    case 'rag':
      if (k == 'head')
        s =
          ellipse(0, 8, c.kind == 'rag' ? 48 : 40, 38, `url(#gMask${c.kind == 'rag' ? 2 : ''})`) +
          `<path d="${CAT_PATHS.earL + CAT_PATHS.earR}" fill="${C}"/>` +
          (c.kind == 'rag' ? '<path d="M0,-26Q7,4 25,14Q30,30 14,42H-14Q-30,30 -25,14Q-7,4 0,-26Z" fill="#fff"/>' : '');
      if (k == 'stand') s = ellipse(-52, -46, 26, 24, C, 'opacity=".28"');
      if (k == 'loaf') s = ellipse(-54, -24, 26, 26, C, 'opacity=".28"');
      if (k == 'sit') s = ellipse(0, 2, 46, 16, C, 'opacity=".25"');
      if (k == 'hang') s = ellipse(0, 146, 34, 24, C, 'opacity=".3"');
  }
  if (W) {
    if (k == 'head') s += ellipse(0, 24, 21, 15, W);
    if (k == 'stand') s += ellipse(42, -32, 15, 18, W);
    if (k == 'sit') s += ellipse(0, -52, 14, 26, W);
    if (k == 'hang') s += ellipse(0, 86, 12, 46, W);
    if (k == 'loaf') s += ellipse(50, -14, 14, 16, W);
  }
  const sh = {
    head: 'M-60,50V8Q-30,38 6,34Q36,30 60,-10V50Z',
    stand: 'M-60,0V-38Q-20,-26 10,-28Q38,-30 60,-52V0Z',
    sit: 'M-60,10V-14Q-6,-2 24,-26Q34,-46 26,-84H60V10Z',
    loaf: 'M-70,10V-22Q-20,-6 20,-12Q50,-18 66,-42V10Z',
    hang: 'M60,0H16Q24,90 10,132Q-6,142 -40,132V160H60Z',
  }[k];
  return s + `<path d="${sh}" fill="#3a1840" opacity="${0.2}"/>`;
}

const furShape = (c, k, d = CAT_PATHS[k]) =>
  `<path d="${d}" fill="${c.b}"/><g clip-path="url(#k-${k})">${furPattern(c, k)}</g><path d="${d}" fill="none" stroke="${c.l}" stroke-width="2.6" stroke-linejoin="round"/>`;

const legColor = (c) => (c.kind == 'point' ? c.c : c.kind == 'rag' ? '#cdbcae' : c.b);

const legSVG = (c, cls, x, y, h, far) =>
  `<g class="${cls}" data-x="${x}" data-y="${y}" transform="translate(${x},${y})"><path d="M-8,-6V${h - 7}Q-9,${h} 0,${h}H5Q12,${h} 10,${h - 8}L8,${h - 12}V-6Z" fill="${legColor(c)}" stroke="${c.l}" stroke-width="2.4"/>${c.paw ? `<path d="M-7.6,${h - 9}V${h - 7}Q-8,${h - 1} 0,${h - 1}H5Q10.500,${h - 1} 9,${h - 8}L8,${h - 11}Z" fill="${c.paw}"/>` : ''}${far ? `<path d="M-8,-6V${h - 7}Q-9,${h} 0,${h}H5Q12,${h} 10,${h - 8}L8,${h - 12}V-6Z" fill="#2a1030" opacity=".16"/>` : ''}</g>`;

const pawSVG = (c, x, y, a = 11, b = 7.5) =>
  ellipse(x, y, a, b, c.paw || legColor(c), `stroke="${c.l}" stroke-width="2.4"`) +
  line(`M${x - 3},${y + 1}V${y + b - 1.5}M${x + 3},${y + 1}V${y + b - 1.5}`, c.l, 1.5);

const accessorySVG = (a) =>
  ({
    bell: `<path d="M-27,30Q0,45 27,30" fill="none" stroke="#d93f2b" stroke-width="7" stroke-linecap="round"/><circle cy="42" r="7.5" fill="#ffcf4d" stroke="#a8741a" stroke-width="2"/><path d="M-3.500,43H3.500M0,43V48" stroke="#a8741a" stroke-width="2"/>`,
    bow: `<path d="M0,41L-21,30Q-26,42 -21,54ZM0,41L21,30Q26,42 21,54Z" fill="#d93f2b" stroke="#8d1f12" stroke-width="2.4" stroke-linejoin="round"/><circle cy="41" r="6" fill="#ef6a54" stroke="#8d1f12" stroke-width="2.4"/>`,
    scarf: `<path d="M12,38L26,72L10,75L2,42Z" fill="#2f61a3" stroke="#1c3f70" stroke-width="2.4"/><path d="M8,58L20,55M11,67L23,64" stroke="#ffd66b" stroke-width="4"/><path d="M-32,24Q0,48 32,24L34,36Q0,60 -34,36Z" fill="#3b74bd" stroke="#1c3f70" stroke-width="2.4" stroke-linejoin="round"/><path d="M-18,36L-20,46M0,41V52M18,36L20,46" stroke="#ffd66b" stroke-width="4"/>`,
  })[a] || '';

const HAT_SVG =
  '<path d="M-25,-34C-20,-62 0,-82 34,-66C40,-62 42,-52 38,-46C32,-54 24,-54 24,-34Z" fill="#d93f2b" stroke="#8d1f12" stroke-width="2.4"/><rect x="-30" y="-42" width="60" height="13" rx="6.500" fill="#fff" stroke="#b7a9b5" stroke-width="2"/><circle cx="39" cy="-45" r="8" fill="#fff" stroke="#b7a9b5" stroke-width="2"/>';

export function headSVG(c) {
  const dark = c.dk,
    m = dark && c.kind != 'tux' ? '#e9b9a8' : c.kind == 'point' ? '#f3d9c6' : '#5a3a40',
    nose = dark && c.kind != 'tux' ? '#c98583' : c.kind == 'point' ? '#2f2020' : '#e87f7f',
    er = c.ear || '#f7b6ac',
    lid =
      c.kind == 'point'
        ? '#f3d9c6'
        : dark && c.kind != 'tux'
          ? '#f3d3b8'
          : c.kind == 'cow' || c.kind == 'tux'
            ? '#c8bccb'
            : c.kind == 'calico'
              ? '#8d5a3a'
              : '#4a2f38';
  const eye = eyeSVG;
  return (
    (c.kind == 'rag'
      ? `<path d="M-46,14Q-58,26 -46,32Q-50,46 -34,46Q-30,58 -16,52Q0,66 16,52Q30,58 34,46Q50,46 46,32Q58,26 46,14Z" fill="#fff" stroke="${c.l}" stroke-width="2.400"/>`
      : '') +
    `<g class="ac"></g>${furShape(c, 'head', CAT_PATHS.earL)}<path d="${CAT_PATHS.earR}" fill="${c.b}"/><path d="${CAT_PATHS.head}" fill="${c.b}"/><g clip-path="url(#k-head)">${furPattern(c, 'head')}</g>
<path d="M-38,-24C-41,-38 -39,-48 -37,-50C-31,-48 -23,-41 -18,-35ZM38,-24C41,-38 39,-48 37,-50C31,-48 23,-41 18,-35Z" fill="${er}"/>
<path d="M-44,-10C-48,-34 -45,-55 -39,-60C-30,-59 -17,-48 -10,-37Q0,-39 10,-37C17,-48 30,-59 39,-60C45,-55 48,-34 44,-10C47,20 34,37 0,37C-34,37 -47,20 -44,-10Z" fill="none" stroke="${c.l}" stroke-width="2.600" stroke-linejoin="round"/>
<g class="eo">${eye(-20, c.eye)}${eye(20, c.eye2 || c.eye)}</g>
<g class="ec" display="none">${line('M-29,6Q-20,-7 -11,6M11,6Q20,-7 29,6', lid, 3.6)}</g><g class="es" display="none">${line('M-29,3Q-20,12 -11,3M11,3Q20,12 29,3', lid, 3.6)}</g>
${ellipse(-31, 17, 7, 4, '#f0685e', 'opacity=".32"')}${ellipse(31, 17, 7, 4, '#f0685e', 'opacity=".32"')}
<path d="M-5,13.500Q0,11.500 5,13.500Q3,19 0,19.500Q-3,19 -5,13.500Z" fill="${nose}"/>
<path class="mo" d="M-9,22Q-5,27.500 0,21.500Q5,27.500 9,22" fill="none" stroke="${m}" stroke-width="2.200" stroke-linecap="round"/><path class="mw" display="none" d="M-7,22.500Q0,20 7,22.500Q6,33 0,33Q-6,33 -7,22.500Z" fill="#a8323a" stroke="${m}" stroke-width="2"/>
<path d="M-34,20L-58,16M-34,25L-57,29M34,20L58,16M34,25L57,29" stroke="${dark ? '#cfc6d4' : '#8f7f8c'}" stroke-width="1.500" stroke-linecap="round" opacity=".8"/><g class="hat"></g>`
  );
}

export function bodySVG(c) {
  const tc = c.kind == 'point' || c.kind == 'rag' ? c.c : c.kind == 'calico' ? c.c2 : c.kind == 'cow' ? c.c : c.b;
  const ring = ['tabby', 'spot'].includes(c.kind) ? c.c : c.kind == 'tortie' ? c.c : '';
  const ltail = `<path d="M-54,-14Q-62,3 -30,2Q-6,1 10,-3" fill="none" stroke="${c.l}" stroke-width="17" stroke-linecap="round"/><path d="M-54,-14Q-62,3 -30,2Q-6,1 10,-3" fill="none" stroke="${tc}" stroke-width="12.500" stroke-linecap="round"/>${ring ? `<path d="M-54,-14Q-62,3 -30,2Q-6,1 6,-2" fill="none" stroke="${ring}" stroke-width="12.500" stroke-dasharray="6 11"/>` : ''}`;
  return `<g class="tl"><path stroke="${c.l}" stroke-width="16.500" fill="none" stroke-linecap="round"/><path stroke="${tc}" stroke-width="12" fill="none" stroke-linecap="round"/>${ring ? `<path stroke="${ring}" stroke-width="12" fill="none" stroke-dasharray="6 9"/>` : ''}</g>
<g class="p" data-p="stand">${legSVG(c, 'lg', -30, -28, 27, 1)}${legSVG(c, 'lg', 30, -28, 27, 1)}${furShape(c, 'stand')}${legSVG(c, 'lg', -40, -27, 27)}${legSVG(c, 'lg', 20, -27, 27)}</g>
<g class="p" data-p="sit">${furShape(c, 'sit')}${line('M-34,-4Q-38,-26 -20,-30M34,-4Q38,-26 20,-30', c.l, 2)}${`<path d="M-15,-38V-6M15,-38V-6M0,-26V-6" stroke="${c.l}" stroke-width="2" stroke-linecap="round" opacity=".55"/>`}${pawSVG(c, -11, -3)}${pawSVG(c, 11, -3)}${pawSVG(c, -32, -2, 10, 6)}${pawSVG(c, 32, -2, 10, 6)}</g>
<g class="p" data-p="loaf">${furShape(c, 'loaf')}${ltail}${pawSVG(c, 30, -3, 11, 6)}${pawSVG(c, 48, -4, 11, 6)}</g>
<g class="p" data-p="roll">${furShape(c, 'loaf')}${ellipse(-6, -34, 34, 18, c.kind == 'solid' && c.id == 'mm' ? '#55505e' : '#fff6ea', 'opacity=".85"')}<g class="kk">${[
    [-36, -44, -16],
    [-18, -50, -6],
    [10, -50, 8],
    [24, -44, 18],
  ]
    .map(
      ([x, y, r]) =>
        `<g transform="translate(${x},${y}) rotate(${r})"><path d="M-7,8V-14Q-7,-22 0,-22Q7,-22 7,-14V8" fill="${c.paw || legColor(c)}" stroke="${c.l}" stroke-width="2.400"/><circle cy="-13" r="3.200" fill="#f0938c"/></g>`,
    )
    .join('')}</g></g>
<g class="p" data-p="hang">${[
    [-17, 138],
    [17, 138],
  ]
    .map(
      ([x, y]) =>
        `<path d="M${x - 8},${y - 8}V${y + 18}Q${x},${y + 30} ${x + 8},${y + 18}V${y - 8}" fill="${c.paw || legColor(c)}" stroke="${c.l}" stroke-width="2.400"/>`,
    )
    .join(
      '',
    )}${furShape(c, 'hang')}${[-1, 1].map((s) => `<path d="M${s * 16},34Q${s * 42},40 ${s * 46},60Q${s * 44},72 ${s * 33},66Q${s * 30},54 ${s * 18},54" fill="${c.paw || legColor(c)}" stroke="${c.l}" stroke-width="2.400"/>`).join('')}</g>
<g class="hd">${headSVG(c)}</g><g class="gp" display="none"><path d="M10,-40Q26,-58 16,-78" fill="none" stroke="${c.l}" stroke-width="20" stroke-linecap="round"/><path d="M10,-40Q26,-58 16,-78" fill="none" stroke="${c.paw || legColor(c)}" stroke-width="15.500" stroke-linecap="round"/></g>`;
}

export const wearAccessory = (root, c) => {
  const a = catSave(c).acc;
  root.querySelector('.ac').innerHTML = accessorySVG(a);
  root.querySelector('.hat').innerHTML = a == 'hat' ? HAT_SVG : '';
};
