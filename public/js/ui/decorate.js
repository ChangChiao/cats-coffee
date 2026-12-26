/* 佈置模式：拖曳家具 */
import { $, addGroup, fxLayer } from '../core/dom.js';
import { floorBottom, floorTop, roomW, scale } from '../core/room.js';
import { theme } from '../core/theme.js';
import { clamp, rand } from '../core/util.js';
import { FURNITURE } from '../data/furniture.js';
import { saveGame } from '../game.js';
import { setMode } from './mode.js';
import { openShop } from './shop.js';
import { say } from './toast.js';
import { cats, leap, rest } from '../world/cats.js';
import { furniturePos, placed, placeFurniture } from '../world/furniture.js';
import { props } from '../world/scene.js';

let selected = null;
let drag = null;
let marker = null;

export function renderMarker() {
  marker?.remove();
  marker = null;
  $('dStore').disabled = !selected || selected.k == 'mine';
  $('dSel').textContent = selected ? FURNITURE[selected.k].n : '點一件家具';
  if (!selected) return;
  const D = FURNITURE[selected.k],
    { x, y } = furniturePos(selected),
    a = D.w * 1.1,
    h = D.h * 1.1;
  marker = addGroup(
    `<rect x="${x - a}" y="${y - h}" width="${a * 2}" height="${h + 20}" fill="none" stroke="#fff6dc" stroke-width="${3 / scale}" stroke-dasharray="${8 / scale} ${6 / scale}"/>`,
    fxLayer,
  );
}

export function selectFurniture(f) {
  selected = f;
  drag = null;
  renderMarker();
}

const furnitureAt = (x, y) =>
  placed()
    .filter((f) => {
      const p = furniturePos(f),
        D = FURNITURE[f.k];
      return Math.abs(x - p.x) < D.w * 1.06 && y < p.y + 16 && y > p.y - D.h * 1.06;
    })
    .sort((a, b) => b.y - a.y)[0];

export function decorateDown(x, y) {
  selected = furnitureAt(x, y) || null;
  renderMarker();
  if (!selected) return;
  const p = furniturePos(selected);
  drag = { ox: x - p.x, oy: y - p.y, x0: p.x, y0: p.y };
  for (const c of cats)
    if (c.sp?.f == selected) {
      c.sp = null;
      leap(c, clamp(c.x + rand(-90, 90), 64, roomW - 64), clamp(p.y + 50, floorTop(), floorBottom()), 30, () =>
        rest(c, 'sit'),
      );
    }
}

export function decorateMove(x, y) {
  if (!drag) return;
  const D = FURNITURE[selected.k];
  selected.x = clamp((x - drag.ox) / roomW, (D.w * 0.7) / roomW, 1 - (D.w * 0.7) / roomW);
  selected.y = clamp((y - drag.oy - floorTop()) / (floorBottom() - floorTop()), 0, 1);
  const p = furniturePos(selected),
    u = theme.u,
    dx = Math.round((p.x - drag.x0) / u) * u,
    dy = Math.round((p.y - drag.y0) / u) * u;
  for (const o of props)
    if (o.f == selected) {
      o.el.setAttribute('transform', `translate(${dx},${dy})`);
      o.s0 ??= o.sy;
      o.sy = o.s0 + dy;
    }
  renderMarker();
}

export function decorateUp() {
  if (!drag) return;
  drag = null;
  placeFurniture();
  renderMarker();
  saveGame();
}

export function initDecorate() {
  $('dStore').onclick = () => {
    if (!selected || selected.k == 'mine') return;
    selected.st = 1;
    say(`${FURNITURE[selected.k].n}收進倉庫了`);
    selected = null;
    placeFurniture();
    renderMarker();
    saveGame();
  };
  $('dDone').onclick = () => setMode('play');
  $('dShop').onclick = () => openShop('furn');
}
