/* 整間店的重畫流程，以及場上的物件（props）和貓的座位（seats） */
import { tone } from '../core/audio.js';
import { $, actorLayer, addGroup, onActivate, stage, SVG_NS } from '../core/dom.js';
import { rasterize } from '../core/raster.js';
import { floorTop, horizon, resizeRoom, roomH, roomW, scale } from '../core/room.js';
import { applyColors, resolveColors, theme } from '../core/theme.js';
import { lerp } from '../core/util.js';
import { FLOORS, WALLS } from '../data/decor.js';
import { level, shop } from '../game.js';
import { renderFrame } from '../ui/album.js';
import { renderMarker } from '../ui/decorate.js';
import { openMenu } from '../ui/dialogs.js';
import { say } from '../ui/toast.js';
import { addCatTree, backdropSVG, fixedSeats, hotspotsSVG, roomLayout } from './backdrop.js';
import { resetSprites } from './cat-draw.js';
import { cats, reseatCats } from './cats.js';
import { artCss, isNight, nightCss, setNight } from './daylight.js';
import { cup, replaceCup } from './drinks.js';
import { placeFurniture } from './furniture.js';
import { guests, redrawGuests } from './guests.js';
import { placeHolidayProps } from './holidays.js';
import { items } from './items.js';
import { nextWeather, setWindow } from './weather.js';

export let seats = [];
export const setSeats = (list) => (seats = list);
export let props = [];

export function addProp(sy, html, extra) {
  const o = { sy, el: addGroup(html, actorLayer, 'pr'), html, ...extra };
  props.push(o);
  bake(o);
  return o;
}

export function removeProps(match) {
  props = props.filter((p) => !match(p) || p.el.remove());
}

export let built = false;
let backdrop = '';
let paintId = 0;
let lampXs = [];

export async function paintBackdrop() {
  const t = ++paintId,
    sc = 1 / theme.u;
  try {
    const c = await rasterize(backdrop, 0, 0, roomW, roomH, sc, artCss());
    if (t != paintId) return;
    const g = $('BG');
    g.width = c.width;
    g.height = c.height;
    const x = g.getContext('2d');
    x.drawImage(c, 0, 0);
    if (isNight) {
      x.fillStyle = '#ffb84d';
      const u = theme.u,
        E = (X, Y, a, b, o) => {
          x.globalAlpha = o;
          for (let j = -b; j <= b; j += u) {
            const w = Math.round((a * Math.sqrt(1 - (j * j) / b / b)) / u);
            x.fillRect(Math.round(X / u) - w, Math.round((Y + j) / u), w * 2, 1);
          }
          x.globalAlpha = 1;
        };
      for (const l of lampXs)
        for (const [r, o] of [
          [1, 0.09],
          [0.74, 0.1],
          [0.48, 0.12],
          [0.24, 0.16],
        ])
          E(l, 96, 210 * r, 170 * r, o);
      const f = lerp(horizon, roomH, 0.56);
      for (const [r, o] of [
        [1, 0.09],
        [0.76, 0.09],
        [0.5, 0.1],
      ])
        E(roomW / 2, f, roomW * 0.46 * r, (roomH - horizon) * 0.46 * r, o);
    }
  } catch (e) {
    console.error('bg', e);
  }
  if (t == paintId) props.forEach(bake);
}

export async function bake(o) {
  o.src ??= o.html;
  const n = (o.bk = (o.bk || 0) + 1);
  const p = addGroup(o.src, actorLayer),
    b = p.getBBox();
  p.remove();
  if (!b.width) return;
  const u = theme.u,
    q = 0,
    x = Math.floor((b.x - q) / u - 1) * u,
    y = Math.floor((b.y - q) / u - 1) * u,
    w = Math.ceil((b.width + 2 * q) / u + 2) * u,
    h = Math.ceil((b.height + 2 * q) / u + 2) * u,
    tx = /<text[\s\S]*?<\/text>/g;
  try {
    const c = await rasterize(
      '<g class="ol">' + o.src.replace(tx, '') + '</g>',
      x,
      y,
      w,
      h,
      1 / u,
      o.raw ? nightCss() : artCss(),
    );
    if (o.bk != n) return;
    const l = document.createElementNS(SVG_NS, 'g');
    l.innerHTML = resolveColors(o.src);
    l.querySelectorAll('path,rect,ellipse,circle').forEach(
      (e) => e.getAttribute('fill') != 'transparent' && e.remove(),
    );
    o.el.innerHTML = `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${c.toDataURL()}"/>` + l.innerHTML;
  } catch (e) {
    console.error('prop', e);
  }
}

/* 重畫整間店。視窗大小、店面等級、壁紙地板或節日改變時呼叫 */
export function buildScene() {
  const r = $('scene').getBoundingClientRect();
  if (r.width < 10 || r.height < 10) return;
  const k = scale;
  resizeRoom(r, level().ex);
  if (k != scale) resetSprites();
  stage.setAttribute('viewBox', `0 0 ${roomW} ${roomH}`);
  const room = roomLayout();
  backdrop = backdropSVG(room);
  lampXs = room.lamps;
  $('back').innerHTML = hotspotsSVG(room);
  paintBackdrop();
  removeProps(() => true);
  setSeats(fixedSeats(room));
  addCatTree(room.tree);
  seats.forEach((s) => {
    s.fy ??= floorTop() + 6;
  });
  placeFurniture();
  placeHolidayProps(room.wide);
  setWindow(room.win);
  redrawGuests();
  renderMarker();
  renderFrame();
  replaceCup();
  reseatCats();
  built = true;
  document.querySelectorAll('.lamp').forEach((l) =>
    onActivate(l, () => {
      setNight(!isNight);
      tone(900, 500, 0.05, 'square', 0.04);
      say(isNight ? '關燈了，貓開始想睡' : '開店囉');
    }),
  );
  onActivate($('board'), openMenu);
  onActivate($('winB'), nextWeather);
}

/* 依 y 排前後，前面的蓋住後面的 */
export function sortLayers() {
  // 前後順序
  const all = [
    ...props.map((p) => [p.sy, p.el]),
    ...cats.map((c) => [c.ssy, c.el]),
    ...guests.map((g) => [g.y + (g.st == 'in' || g.st == 'out' ? 30 : 0), g.el]),
    ...guests.filter((g) => g.cup).map((g) => [g.csy, g.cup]),
    ...items.map((i) => [i.sy, i.el]),
    ...(cup ? [[cup.sy, cup.el]] : []),
  ].sort((a, b) => a[0] - b[0]);
  let n = actorLayer.firstChild;
  for (const [, e] of all) {
    if (e === n) n = n.nextSibling;
    else actorLayer.insertBefore(e, n);
  }
}

export function applyDecor() {
  const w = WALLS[shop.wall] || WALLS.brick,
    f = FLOORS[shop.floor] || FLOORS.wood;
  Object.assign(theme.v, w.v, f.v);
  theme.wall = w.f;
  theme.floor = f.f;
  applyColors(isNight);
}
