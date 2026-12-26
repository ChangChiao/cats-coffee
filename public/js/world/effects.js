/* 愛心、碎片和對話泡泡 */
import { addGroup, fxLayer } from '../core/dom.js';
import { roomW, scale } from '../core/room.js';
import { HEART_PATH } from '../core/svg.js';
import { clamp, rand } from '../core/util.js';
import { catScale } from './cats.js';

let particles = [];
export let time = 0;
export const tick = (dt) => (time += dt);

export function addParticle(h, x, y, vx, vy, l, g = 0) {
  if (particles.length > 70) return;
  const e = addGroup(h, fxLayer);
  particles.push({ e, x, y, vx, vy, l, L: l, g });
}

export const addHeart = (c) =>
  addParticle(
    `<path d="${HEART_PATH}" fill="#e8472e" stroke="#fff" stroke-width="1.500" transform="scale(${rand(1.1, 1.9)})"/>`,
    c.x + rand(-34, 34),
    c.y - c.z - 90 * catScale(c) + rand(-20, 14),
    rand(-18, 18),
    rand(-70, -40),
    1.3,
  );

export function bubble(c, t) {
  if (c.bb) {
    c.bb.e.remove();
    particles = particles.filter((p) => p != c.bb);
  }
  const f = (15 / scale) * Math.max(1, Math.min(scale, 1.15)),
    w = t.length * f + f * 1.4,
    h = f * 1.9,
    o = {
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      l: 1.9,
      L: 1.9,
      g: 0,
      c,
      w,
      h,
      e: addGroup(
        `<path d="M-7,-1L0,${f * 0.55}L7,-1Z" fill="var(--card)"/><rect x="${-w / 2}" y="${-h}" width="${w}" height="${h}" rx="0" fill="var(--card)" stroke="#23203f" stroke-width="4"/><text y="${-h / 2 + f * 0.36}" text-anchor="middle" font-size="${f}" fill="var(--ink)">${t}</text>`,
        fxLayer,
      ),
    };
  particles.push((c.bb = o));
}

export function stepParticles(dt) {
  for (const p of particles) {
    p.l -= dt;
    if (p.c) {
      const s = catScale(p.c),
        hd = p.c.act == 'held';
      p.x = clamp(p.c.x, p.w / 2 + 8, roomW - p.w / 2 - 8);
      p.y = Math.max(
        p.h + 30,
        hd
          ? p.c.y - 64
          : p.c.y - p.c.z - ({ sit: 172, stand: 148, loaf: 122, sleep: 104, roll: 92, g: 200 }[p.c.pose] || 150) * s,
      );
    } else {
      p.vy += p.g * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
    p.e.setAttribute('transform', `translate(${p.x.toFixed(1)},${p.y.toFixed(1)})`);
    p.e.setAttribute('opacity', clamp((p.l / p.L) * 3, 0, 1));
    if (p.l <= 0) p.e.remove();
  }
  particles = particles.filter((p) => p.l > 0);
}
