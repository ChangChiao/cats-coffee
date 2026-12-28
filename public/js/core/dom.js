/* DOM 與 SVG 圖層的存取 */
export const $ = (i) => document.getElementById(i);
export const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;

export function download(filename, blob) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 9000);
}

export const stage = $('S');
export const actorLayer = $('mid');
export const fxLayer = $('fx');
export const SVG_NS = 'http://www.w3.org/2000/svg';

export const addGroup = (h, par, cls) => {
  const g = document.createElementNS(SVG_NS, 'g');
  if (cls) g.setAttribute('class', cls);
  g.innerHTML = h;
  par.append(g);
  return g;
};

export const onActivate = (e, f) => {
  e.addEventListener('pointerdown', (v) => v.stopPropagation());
  e.addEventListener('click', f);
  e.addEventListener('keydown', (v) => {
    if (v.key == 'Enter' || v.key == ' ') {
      v.preventDefault();
      f();
    }
  });
};

export const setAttr = (e, k, v) => {
  const m = (e._a ??= {});
  if (m[k] !== v) {
    m[k] = v;
    e.setAttribute(k, v);
  }
};

export const show = (e, v) => setAttr(e, 'display', v ? 'inline' : 'none');
