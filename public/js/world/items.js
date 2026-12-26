/* 地上的小魚乾和毛線球 */
import { crunch, tone } from '../core/audio.js';
import { actorLayer, addGroup, setAttr } from '../core/dom.js';
import { ACTOR_SCALE, floorBottom, floorTop, roomW } from '../core/room.js';
import { ellipse } from '../core/svg.js';
import { clamp, pick, rand } from '../core/util.js';
import { addLove, cats, isFree, nearestCats, rest, walk } from './cats.js';
import { addHeart, bubble } from './effects.js';
import { heldYarn, pointer } from './pointer.js';
import { bake } from './scene.js';

export let items = [];

export function dropFish(x, y) {
  y = clamp(y, floorTop(), floorBottom());
  x = clamp(x, 70, roomW - 70);
  if (items.filter((i) => i.k == 'fish').length >= 8) items.find((i) => i.k == 'fish').dead = 1;
  const s = ACTOR_SCALE,
    o = {
      k: 'fish',
      x,
      y,
      z: 120,
      sy: y,
      el: addGroup(
        `<g transform="scale(${s * 1.15})">${ellipse(0, 2, 24, 5, 'var(--shadow)')}<path d="M-20,-7Q-6,-18 12,-8L24,-16Q21,-7 24,1L12,-6Q-6,4 -20,-7Z" fill="#8fa3b5" stroke="#4d5f70" stroke-width="2" stroke-linejoin="round"/><circle cx="-12" cy="-8" r="1.800" fill="#22303c"/><path d="M-5,-12Q-2,-7 -5,-3" fill="none" stroke="#4d5f70" stroke-width="1.500"/></g>`,
        actorLayer,
      ),
      t: 0,
    };
  bakeItem(o);
  items.push(o);
  tone(500, 250, 0.08, 'triangle', 0.08);
  lureCats(o);
}

function lureCats(o) {
  for (const c of cats) c.k = c.stray ? 0.12 : c.fav == 'fish' ? 0.45 : 1;
  for (const c of nearestCats(o.x, o.y, 2)) {
    const d = c.x < o.x ? -1 : 1;
    walk(c, o.x + d * 62 * ACTOR_SCALE, o.y, true, () => {
      if (o.dead || o.by) {
        rest(c, 'sit', 3);
        bubble(c, '我的呢？');
        return;
      }
      o.by = c;
      c.dir = -d;
      c.act = 'eat';
      c.pose = 'stand';
      c.t = 1.7;
      crunch();
      c.food = o;
    });
  }
}

export function bakeItem(o, q) {
  const e = q ? o.el.querySelector(q) : o.el,
    t = { el: e, src: e.innerHTML, raw: 1 };
  bake(t);
}

export function addYarn(x, y) {
  const f = pick([
    ['#e8472e', '#b52f1f'],
    ['#3b74bd', '#27528c'],
    ['#ffd66b', '#d29a2c'],
    ['#f08fb0', '#c75f86'],
  ]);
  const bs = items.filter((i) => i.k == 'yarn');
  if (bs.length >= 3) bs[0].dead = 1;
  const o = {
    k: 'yarn',
    x,
    y,
    z: 0,
    vx: 0,
    vy: 0,
    r: 0,
    t: 0,
    sy: y,
    el: addGroup(
      `${ellipse(0, 2, 20, 5, 'var(--shadow)')}<g class="b"><circle cy="-19" r="20" fill="${f[0]}"/><path d="M-18,-26Q0,-12 18,-26M-20,-17Q0,-2 20,-17M-10,-36Q2,-20 -10,-2M2,-39Q16,-20 4,0" fill="none" stroke="${f[1]}" stroke-width="3"/></g>`,
      actorLayer,
    ),
  };
  bakeItem(o, '.b');
  items.push(o);
  return o;
}

export function stepItems(dt) {
  for (const o of items) {
    o.t += dt;
    if (o.k == 'fish') {
      o.z = Math.max(0, o.z - dt * 520);
      setAttr(o.el, 'transform', `translate(${o.x},${o.y - o.z})`);
      if (o.t > 9 && !o.by && !o.dead) {
        o.t = 0;
        lureCats(o);
      }
    } else {
      if (o == heldYarn) {
        o.x = pointer.x;
        o.y = pointer.y + 18;
        o.sy = 1e5;
      } else {
        if (o.y < floorTop()) {
          o.vy = Math.max(o.vy, 0) + 1500 * dt;
        } else if (o.y > floorBottom()) {
          o.y = floorBottom();
          o.vy *= -0.6;
        } else {
          const f = Math.exp(-dt * 1.05);
          o.vx *= f;
          o.vy *= Math.exp(-dt * 2.6);
        }
        if (o.y < floorTop() && o.y + o.vy * dt >= floorTop()) {
          o.vy *= 0.25;
        }
        o.x += o.vx * dt;
        o.y += o.vy * dt;
        if (o.x < 30 || o.x > roomW - 30) {
          o.x = clamp(o.x, 30, roomW - 30);
          o.vx *= -0.8;
        }
        o.sy = o.y;
        o.ct = (o.ct || 0) - dt;
        if (o.ct < 0 && o.t < 16) {
          o.ct = 0.3;
          for (const c of o.ch || []) {
            if (!isFree(c)) continue;
            const s = ACTOR_SCALE;
            if (!c.sp && Math.hypot(c.x - o.x, c.y - o.y) < 74 * s && c.cool <= 0) {
              c.cool = 1;
              const a = rand(6.28);
              o.vx = Math.cos(a) * rand(260, 560);
              o.vy = Math.sin(a) * rand(80, 200);
              addLove(c, c.fav == 'yarn' ? 2 : 1);
              if (rand() < 0.4) addHeart(c);
              tone(260, 420, 0.07, 'sine', 0.06);
              c.go = null;
              rest(c, 'sit', 0.8);
              c.watch = 1;
            } else if (c.cool <= 0.4)
              walk(c, o.x + o.vx * 0.25, o.y, true, () => {
                rest(c, 'sit', 1.5);
              });
          }
        }
        if (o.t > 24) o.dead = 1;
      }
      const s = ACTOR_SCALE;
      o.r += (((o.vx * dt) / 20) * 57) / s;
      setAttr(o.el, 'transform', `translate(${o.x.toFixed(1)},${o.y.toFixed(1)}) scale(${s})`);
      setAttr(o.el.querySelector('.b'), 'transform', `rotate(${(o.r % 360).toFixed(0)} 0 -19)`);
    }
    if (o.dead) o.el.remove();
  }
  items = items.filter((o) => !o.dead);
}
