/* 把存檔裡的家具擺進場景 */
import { floorBottom, floorTop, roomW } from '../core/room.js';
import { clamp, lerp } from '../core/util.js';
import { FURNITURE } from '../data/furniture.js';
import { shop } from '../game.js';
import { cats, rest } from './cats.js';
import { cup, drawCup } from './drinks.js';
import { guestLeaves, guests } from './guests.js';
import { addProp, removeProps, seats, setSeats } from './scene.js';

export let table;
export const placed = () => shop.furn.filter((f) => !f.st && FURNITURE[f.k]);
export const furniturePos = (f) => ({
  x: clamp(f.x * roomW, FURNITURE[f.k].w * 0.7, roomW - FURNITURE[f.k].w * 0.7),
  y: lerp(floorTop(), floorBottom(), f.y),
});

export function placeFurniture() {
  removeProps((p) => p.f);
  setSeats(seats.filter((s) => !s.f));
  const Z = 1.06;
  for (const f of placed()) {
    const D = FURNITURE[f.k],
      { x, y } = furniturePos(f);
    for (const [dy, h] of D.d()) {
      const html = `<g transform="translate(${x},${y}) scale(${Z})">${h}</g>`;
      addProp(y + dy, html, { f });
    }
    D.s.forEach(([a, b, pose, dir], i) =>
      seats.push({
        id: f.id + (i ? '_' + i : ''),
        f,
        x: x + a * Z,
        y: y + b * Z,
        sc: Z,
        sy: f.k == 'box' ? y : y + 1,
        fx: clamp(x + a * Z, 64, roomW - 64),
        fy: clamp(y + 22, floorTop(), floorBottom()),
        pose,
        dir,
      }),
    );
    if (f.k == 'mine') {
      table = { x, y, s: Z, cx: x + 44 * Z, cy: y - 78 * Z };
      seats.push({
        id: 'tab',
        f,
        x: x - 34 * Z,
        y: y - 72 * Z,
        sc: 0.9,
        sy: y + 1,
        fx: clamp(x - 60 * Z, 64, roomW - 64),
        fy: clamp(y + 4, floorTop(), floorBottom()),
        pose: 'sit',
        hid: 1,
      });
      if (cup) {
        delete cup.x;
        delete cup.y;
        cup.sy = y + 2;
        drawCup();
      }
    }
  }
  for (const c of cats)
    if (c.sp) {
      const s = seats.find((q) => q.id == c.sp.id);
      if (s) {
        c.sp = s;
        c.x = s.x;
        c.y = s.y;
      } else {
        c.sp = null;
        c.y = clamp(c.y, floorTop(), floorBottom());
        rest(c, 'sit');
      }
    } else if (c.want) {
      const s = seats.find((q) => q.id == c.want.id);
      if (s != c.want) {
        c.go = null;
        if (c.act != 'jump' && c.act != 'held') rest(c, 'sit');
      }
    }
  for (const g of guests) {
    if (!shop.furn.includes(g.f) || g.f.st) {
      if (g.st != 'out') guestLeaves(g, '座位不見了');
      continue;
    }
    const p = furniturePos(g.f);
    if (g.st == 'in') {
      g.tx = p.x;
      g.ty = p.y - 30;
    } else if (g.st != 'out') {
      g.x = p.x;
      g.y = p.y - 30;
    }
  }
}
