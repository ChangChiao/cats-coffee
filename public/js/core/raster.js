/* 把 SVG 畫成點陣圖，做出像素風 */
import { OUTLINE, resolveColors } from './theme.js';
import { SVG_DEFS } from '../data/cat-shapes.js';

export const thickOutline = (h) => h.replace(/stroke-width="2\.[46]0*"/g, `stroke-width="4.2"`);

/* 點陣化：背景、家具、像素貓 */
export async function rasterize(html, x, y, w, h, sc, css = '') {
  const s = resolveColors(html),
    st = resolveColors(css);
  const W = Math.max(1, Math.round(w * sc)),
    H = Math.max(1, Math.round(h * sc));
  const src = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="${x} ${y} ${w} ${h}"><style>${st}</style><defs>${resolveColors(SVG_DEFS)}</defs>${s}</svg>`;
  const im = new Image();
  im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
  await im.decode();
  const c = document.createElement('canvas');
  c.width = W;
  c.height = H;
  const g = c.getContext('2d', { willReadFrequently: true });
  g.drawImage(im, 0, 0, W, H);
  {
    const pal = [...new Set((s + st).match(/#[0-9a-f]{6}\b/gi) || [])].concat(['#ffffff', '#23203f']),
      P = [];
    for (const p of pal) {
      const a = [1, 3, 5].map((i) => parseInt(p.slice(i, i + 2), 16));
      P.push(
        a,
        a.map((v) => (v * 0.86) | 0),
      );
    }
    const d = g.getImageData(0, 0, W, H),
      D = d.data,
      m = new Map();
    for (let i = 0; i < D.length; i += 4) {
      if (D[i + 3] < 120) {
        D[i + 3] = 0;
        continue;
      }
      const k = ((D[i] >> 2) << 12) | ((D[i + 1] >> 2) << 6) | (D[i + 2] >> 2);
      let b = m.get(k);
      if (!b) {
        let q = 1e9;
        for (const p of P) {
          const e = (p[0] - D[i]) ** 2 * 0.9 + (p[1] - D[i + 1]) ** 2 * 1.4 + (p[2] - D[i + 2]) ** 2 * 0.7;
          if (e < q) {
            q = e;
            b = p;
          }
        }
        m.set(k, b);
      }
      D[i] = b[0];
      D[i + 1] = b[1];
      D[i + 2] = b[2];
      D[i + 3] = 255;
    }
    g.putImageData(d, 0, 0);
  }
  return c;
}

export async function pixelate(e, n = 44, ol) {
  if (!e) return;
  const v = e.getAttribute('viewBox').split(' ').map(Number),
    c = await rasterize(ol ? `<g class="ol">${e.innerHTML}</g>` : e.innerHTML, ...v, n / v[2], ol ? OUTLINE : '');
  e.innerHTML = `<image x="${v[0]}" y="${v[1]}" width="${v[2]}" height="${v[3]}" href="${c.toDataURL()}"/>`;
}
