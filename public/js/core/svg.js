/* 組 SVG 字串的基本圖形，不碰 DOM */
export const COIN_SVG =
  '<svg class="co" viewBox="0 0 8 8" shape-rendering="crispEdges" aria-hidden="true"><path d="M2,0H6V1H7V2H8V6H7V7H6V8H2V7H1V6H0V2H1V1H2Z" fill="#23203f"/><path d="M2,1H6V2H7V6H6V7H2V6H1V2H2Z" fill="#f2c14e"/><path d="M3,2H5V6H3Z" fill="#fff0b0"/></svg>';

export function blob(x, y, r, sd, f, sq = 1) {
  const n = 7,
    p = [];
  for (let i = 0; i < n; i++) {
    const a = (i / n) * 6.283,
      q = r * (0.82 + 0.3 * Math.abs(Math.sin(sd * 7.3 + i * 2.7)));
    p.push([x + Math.cos(a) * q, y + Math.sin(a) * q * sq]);
  }
  let d = '';
  for (let i = 0; i < n; i++) {
    const a = p[i],
      b = p[(i + 1) % n],
      m = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2];
    d += i ? `Q${a.map((v) => v.toFixed(1))} ${m.map((v) => v.toFixed(1))}` : `M${m.map((v) => v.toFixed(1))}`;
  }
  const a = p[0],
    b = p[1];
  d += `Q${a.map((v) => v.toFixed(1))} ${((a[0] + b[0]) / 2).toFixed(1)},${((a[1] + b[1]) / 2).toFixed(1)}Z`;
  return `<path d="${d}" fill="${f}"/>`;
}

export const ellipse = (x, y, a, b, f, t = '') => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${t}/>`;
export const line = (d, f, w = 6) =>
  `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round"/>`;

export const rect = (x, y, w, h, f, r = 0, t = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${t}/>`;

export const plantSVG = (x, y, s) =>
  `<g transform="translate(${x},${y}) scale(${s})">${ellipse(4, 0, 40, 9, 'var(--shadow)')}${[
    [-60, -78, -34],
    [-34, -122, -16],
    [4, -138, 4],
    [42, -112, 20],
    [62, -66, 40],
  ]
    .map(
      ([a, b, r], i) =>
        `<path d="M0,-40Q${a * 0.3},${b * 0.8} ${a},${b}" fill="none" stroke="var(--leaf2)" stroke-width="4"/><g transform="translate(${a},${b}) rotate(${r})"><path d="M0,26C-34,18 -32,-22 0,-36C32,-22 34,18 0,26Z" fill="var(--leaf${i % 2 ? 2 : ''})"/><path d="M0,24V-28M0,8L-14,0M0,8L14,0M0,-8L-11,-15M0,-8L11,-15" stroke="var(--wall)" stroke-width="2" opacity=".5"/></g>`,
    )
    .join(
      '',
    )}<path d="M-30,-46H30L23,0H-23Z" fill="var(--white)"/><path d="M6,-46H30L23,0H4Z" fill="#3a1840" opacity=".12"/>${rect(-33, -52, 66, 12, 'var(--red)', 4)}</g>`;

export const HEART_PATH = 'M-9,-12H-3V-9H3V-12H9V-9H12V-3H9V0H6V3H3V6H-3V3H-6V0H-9V-3H-12V-9H-9Z';

export const pixelBox = (x, y, w, h, f) =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" fill="${f}"/>`;

export const box = (x, y, w, h, f, t = '') => rect(x, y, w, h, f, 0, t);
export const shadow = (w, h = 13) => ellipse(3, 1, w, h, 'var(--shadow)');
