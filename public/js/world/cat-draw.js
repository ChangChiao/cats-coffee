/* 把貓的狀態畫到畫面上。每個姿勢只點陣化一次，之後用快取的圖 */
import { calm, setAttr, show, SVG_NS } from '../core/dom.js';
import { HELD_SCALE } from '../core/room.js';
import { rasterize } from '../core/raster.js';
import { theme } from '../core/theme.js';
import { lerp, rand } from '../core/util.js';
import { HEAD_POS } from '../data/cat-shapes.js';
import { catSave } from '../game.js';
import { cats, catScale } from './cats.js';
import { addParticle, time } from './effects.js';
import { feather, pointer, tool } from './pointer.js';

const spriteCache = new Map();
let rendering = 0;

export function resetSprites() {
  spriteCache.clear();
  for (const c of cats) c.key = '';
}

export function drawCat(c, dt) {
  // 動作每秒只換四格，像點陣動畫
  const T = Math.floor(time * 4) / 4;
  const ph = (Math.round((c.ph * 4) / Math.PI) * Math.PI) / 4;
  const q = c.q,
    p = c.pose,
    s = c.act == 'held' ? HELD_SCALE : catScale(c),
    sl = p == 'sleep',
    body = sl ? 'loaf' : p;
  for (const e of q.ps) show(e, e.dataset.p == body);
  c.ssy = c.act == 'held' ? 1e5 : c.j ? Math.max(c.j.sy, c.y) : c.sp ? c.sp.sy : c.y;
  const run = c.go?.run,
    mv = c.act == 'walk',
    snap = (v) => (Math.round(v / theme.u) * theme.u).toFixed(2);
  setAttr(c.el, 'transform', `translate(${snap(c.x)},${snap(c.y - c.z)}) scale(${c.dir},1)`);
  show(q.sh, c.act != 'held');
  setAttr(q.sh, 'cx', p == 'sit' ? 2 : 0);
  setAttr(q.sh, 'cy', (c.z / s + 1).toFixed(1));
  setAttr(q.sh, 'rx', body == 'sit' ? 46 : 62);
  setAttr(q.sh, 'ry', c.sp ? 5 : 10);
  if (c.j) show(q.sh, false);
  if (p == 'stand')
    q.lg.forEach((e, i) => {
      const a = c.j ? (i % 2 ? -52 : 48) : mv ? Math.sin(ph * 2 + [0, Math.PI, Math.PI, 0][i]) * (run ? 44 : 24) : 0;
      setAttr(e, 'transform', `translate(${e.dataset.x},${e.dataset.y}) rotate(${a.toFixed(1)})`);
    });
  // 頭
  const k = c.act == 'eat' ? 'eat' : p,
    h = HEAD_POS[k];
  let [hx, hy, hr] = h;
  if (c.act == 'eat') hy += Math.sign(Math.sin(time * 14)) * 4;
  c.lick = (c.lick || 0) - dt;
  const gr = (c.groom || c.lick > 0) && c.act == 'rest' && p == 'sit' && c.petT < 0 && c.watch < 0;
  if (gr) hr += 12;
  if (c.swat > 0) hr += 10;
  show(q.gp, gr || c.swat > 0);
  setAttr(
    q.gp,
    'transform',
    c.swat > 0
      ? 'translate(34,-6) rotate(34)'
      : gr
        ? `translate(0,${(Math.sign(Math.sin(time * 6)) * 4 - 6).toFixed(1)})`
        : '',
  );
  setAttr(q.hd, 'transform', `translate(${hx.toFixed(1)},${hy.toFixed(1)}) rotate(${hr.toFixed(1)})`);
  // 眼睛
  c.bl -= dt;
  if (c.bl < -0.13) c.bl = rand(2, 6);
  const hap = c.happy > 0 || c.act == 'eat' || gr,
    z = sl && c.happy <= 0;
  show(q.eo, !hap && !z && c.bl > 0);
  show(q.ec, hap && !z);
  show(q.es, z || (!hap && c.bl <= 0));
  show(q.mw, c.mw > 0);
  show(q.mo, !(c.mw > 0));
  if (!z && !hap) {
    const ax = tool == 'wand' && pointer.on ? feather.x : pointer.x,
      ay = tool == 'wand' && pointer.on ? feather.y : pointer.y,
      X = pointer.on ? ax - c.x : 0,
      Y = pointer.on ? ay - (c.y + hy * s) : 0,
      d = Math.hypot(X, Y) || 1;
    c.ax = lerp(c.ax, (X / d) * 3 * c.dir, dt * 8);
    const t = `translate(${pointer.on ? Math.round(c.ax / 2) * 3 : 0},0)`;
    q.pu.forEach((e) => setAttr(e, 'transform', t));
  }
  // 尾巴
  show(q.tg, body != 'loaf' && body != 'roll');
  if (p == 'stand' || p == 'sit' || p == 'hang') {
    const w = calm ? 0 : Math.round(Math.sin(T * 2.2 + c.ph)),
      d =
        p == 'stand'
          ? `M-46,-52C-72,-52 ${-74 + w * 5},-84 ${-66 + w * 9},-${100 + w * 3}` +
            `S${-60 + w * 20},-122 ${-70 + w * 18},-126`
          : p == 'sit'
            ? `M24,-9C54,2 ${68 + w * 4},-14 ${62 + w * 5},-34S${58 + w * 12},-56 ${70 + w * 10},-62`
            : `M0,138C4,164 ${w * 12},178 ${w * 20},196S${w * 22 + w * 8},208 ${w * 26 + 12},214`;
    q.tl.forEach((e) => setAttr(e, 'd', d));
  }
  if (z && !calm && rand() < dt * 0.35)
    addParticle(
      `<text font-size="22" fill="var(--white)" stroke="var(--wain)" stroke-width="4" paint-order="stroke">z</text>`,
      c.x + c.dir * 44 * s,
      c.y - 70 * s,
      8,
      -26,
      1.8,
    );
  updateSprite(c);
}

function updateSprite(c) {
  const q = c.q,
    g = (e) => e._a?.transform || '',
    v = (e) => e._a?.display || '',
    s =
      c.id +
      [
        c.act == 'eat' ? 'e' : '',
        c.pose,
        ...(c.pose == 'stand' ? q.lg.map(g) : []),
        q.tl[0]._a?.d,
        g(q.hd),
        v(q.eo),
        v(q.ec),
        v(q.es),
        v(q.mw),
        v(q.gp),
        v(q.gp) == 'inline' ? g(q.gp) : '',
        v(q.eo) == 'inline' ? g(q.pu[0]) : '',
        v(q.sh),
        catSave(c).acc,
      ].join('|');
  if (c.key == s) return;
  const h = spriteCache.get(s),
    u = theme.u,
    x = -Math.ceil(120 / u) * u,
    y = -Math.ceil(222 / u) * u,
    w = -2 * x,
    H = Math.ceil(470 / u) * u;
  if (h && h !== 1) {
    c.key = s;
    if (!c.im) {
      c.im = document.createElementNS(SVG_NS, 'image');
      c.el.append(c.im);
    }
    const m = c.im;
    m.setAttribute('x', x);
    m.setAttribute('y', y);
    m.setAttribute('width', w);
    m.setAttribute('height', H);
    m.setAttribute('href', h);
    return;
  }
  if (!h && rendering < 6) {
    rendering++;
    spriteCache.set(s, 1);
    const U = u;
    rasterize(`<g transform="scale(1.06)">${c.rig.innerHTML}</g>`, x, y, w, H, 1 / u)
      .then((k) => {
        if (theme.u == U) spriteCache.set(s, k.toDataURL());
      })
      .catch(() => spriteCache.delete(s))
      .finally(() => rendering--);
  }
}
