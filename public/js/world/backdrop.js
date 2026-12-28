/* 背景：牆、窗、吧台、燈和地毯 */
import { floorBottom, floorTop, horizon, roomH, roomW } from '../core/room.js';
import { box, ellipse, plantSVG, rect } from '../core/svg.js';
import { theme } from '../core/theme.js';
import { lerp } from '../core/util.js';
import { garlandSVG } from './holidays.js';
import { addProp, seats } from './scene.js';

/* 這個視窗大小下，固定擺設各在哪裡。寬螢幕才放得下吧台 */
export function roomLayout() {
  const wide = roomW > 1130,
    wy = horizon - 96,
    win = { x: roomW * 0.045, y: 50, w: Math.min(wide ? 450 : 370, roomW * 0.43), h: wy - 60 },
    tree = { x: roomW - (wide ? 170 : 124), y: horizon + 66, h: Math.min(330, (horizon + 66 - 128) / 0.93) },
    mx = wide ? roomW * 0.4 : win.x + win.w + 40,
    mw = wide ? Math.min(430, tree.x - 170 - mx) : Math.max(100, tree.x - 134 - mx),
    board = wide
      ? { x: mx + mw / 2 - 105, y: 46, w: 210, h: Math.min(128, wy - 120) }
      : { x: mx, y: 80, w: mw, h: 150 };
  return {
    wide,
    win,
    sill: wy - 2,
    tree,
    board,
    bar: wide && { x: mx, w: mw },
    lamps: wide ? [roomW * 0.36, roomW * 0.71] : [roomW * 0.5],
  };
}

function wainscotSVG() {
  const wy = horizon - 96;
  let h = box(0, wy, roomW, 96, 'var(--wain)');
  for (let x = 14; x < roomW; x += 104) h += box(x, wy + 18, 84, 60, 'var(--wain2)');
  h += box(0, wy - 8, roomW, 12, 'var(--rail)') + box(0, horizon - 12, roomW, 12, 'var(--rail)');
  return h;
}

const windowSVG = ({ x: wx, y: wt, w: ww, h: wh }, sill) =>
  box(wx - 14, wt - 14, ww + 28, wh + 20, 'var(--rail)') +
  `<svg x="${wx}" y="${wt}" width="${ww}" height="${wh}" viewBox="0 0 ${ww} ${wh}">${rect(0, 0, ww, wh, 'url(#gSky)')}<g class="sun"><circle cx="${ww * 0.78}" cy="${wh * 0.28}" r="26" fill="#ffd66b"/></g><g class="moon"><circle cx="${ww * 0.78}" cy="${wh * 0.28}" r="23" fill="#fff3cf"/><circle cx="${ww * 0.78 + 10}" cy="${wh * 0.28 - 6}" r="20" fill="var(--sky1)"/>${[
    [0.1, 0.2],
    [0.24, 0.38],
    [0.4, 0.14],
    [0.55, 0.3],
    [0.92, 0.5],
  ]
    .map(([a, b]) => `<circle cx="${ww * a}" cy="${wh * b}" r="2.200" fill="#fff"/>`)
    .join(
      '',
    )}</g><path d="M0,${wh * 0.66}Q${ww * 0.25},${wh * 0.42} ${ww * 0.5},${wh * 0.64}T${ww},${wh * 0.56}V${wh}H0Z" fill="var(--hill)"/>${[
    [0.05, 0.42, 0.13],
    [0.2, 0.56, 0.11],
    [0.6, 0.46, 0.12],
    [0.75, 0.6, 0.17],
  ]
    .map(
      ([a, b, c], i) =>
        `${box(ww * a, wh * b, ww * c, wh, i % 2 ? 'var(--bld)' : 'var(--bld2)')}<path d="M${ww * a - 6},${wh * b}L${ww * (a + c / 2)},${wh * b - 20}L${ww * (a + c) + 6},${wh * b}Z" fill="var(--red)"/>${box(ww * a + 10, wh * b + 14, 12, 15, '#ffe9a8')}${box(ww * (a + c) - 22, wh * b + 14, 12, 15, '#ffe9a8')}`,
    )
    .join(
      '',
    )}<path d="M0,${wh}V${wh * 0.86}Q${ww * 0.3},${wh * 0.74} ${ww * 0.6},${wh * 0.86}T${ww},${wh * 0.82}V${wh}Z" fill="var(--hill2)"/><path class="sun" d="M${ww * 0.12},0H${ww * 0.3}L${ww * 0.1},${wh}H${-ww * 0.08}Z" fill="#fff" opacity=".28"/></svg>` +
  box(wx + ww / 2 - 5, wt, 10, wh, 'var(--rail)') +
  box(wx, wt + wh * 0.36, ww, 8, 'var(--rail)') +
  box(wx - 30, sill, ww + 60, 16, 'var(--wood3)') +
  box(wx - 30, sill + 11, ww + 60, 8, 'var(--wood2)');

const boardSVG = ({ x: bx, y: bt, w: bw, h: bh }) =>
  `<g>${box(bx - 7, bt - 7, bw + 14, bh + 14, 'var(--wood)')}${box(bx, bt, bw, bh, '#2c2a3a')}</g>`;

function barSVG({ x: mx, w: mw }) {
  const cy = horizon - 84;
  let h = ellipse(mx + mw / 2, horizon + 34, mw / 2 + 16, 10, 'var(--shadow)') + box(mx, cy, mw, 116, 'var(--red)');
  for (let x = mx + 12; x + 58 < mx + mw; x += 70) h += box(x, cy + 26, 56, 76, 'var(--red2)');
  h += box(mx - 12, cy - 6, mw + 24, 18, 'var(--wood3)') + box(mx - 12, cy + 7, mw + 24, 6, 'var(--wood2)');
  const ex = mx + 22,
    ey = cy - 6;
  h += `<g transform="translate(${ex},${ey})">${box(0, -74, 108, 24, '#e8ecf2')}${box(6, -52, 96, 52, '#aab4c4')}${box(16, -40, 76, 40, '#5a6478')}${box(0, -8, 108, 8, '#e8ecf2')}${box(44, -40, 20, 9, '#dfe5ee')}${box(50, -32, 8, 8, '#2a2133')}${box(42, -23, 24, 15, '#fff')}<circle cx="18" cy="-62" r="5" fill="var(--red)"/><circle cx="34" cy="-62" r="5" fill="#ffd66b"/>${[10, 36, 62].map((x) => box(x, -90, 20, 16, '#fff')).join('')}</g><g transform="translate(${ex + 142},${ey})">${box(-2, -7, 76, 7, '#fff')}<path d="M6,-8Q8,-34 36,-34T66,-8Z" fill="#f7d38a"/><path d="M6,-18Q14,-38 36,-37T66,-18Q56,-10 50,-19T36,-18T22,-18T6,-18Z" fill="#fff4e8"/><circle cx="36" cy="-40" r="6" fill="var(--red)"/><path d="M2,-7Q0,-56 36,-56T70,-7Z" fill="#fff" opacity=".28"/><circle cx="36" cy="-59" r="5" fill="#fff"/></g>`;
  return h;
}

const lampSVG = (lamps) =>
  lamps
    .map(
      (x) =>
        `<g><path d="M${x},0V52" stroke="var(--ink)" stroke-width="3"/><path d="M${x - 34},84Q${x - 30},50 ${x},50T${x + 34},84Z" fill="#ffd66b" stroke="#a8741a" stroke-width="2.500"/><ellipse cx="${x}" cy="85" rx="33" ry="6" fill="#fff6d8"/><path d="M${x + 20},86V116" stroke="#8a6a3a" stroke-width="2"/><circle cx="${x + 20}" cy="120" r="6" fill="var(--red)"/>${box(x - 44, 0, 88, 140, 'transparent')}</g>`,
    )
    .join('');

const doorSVG = (wide) =>
  plantSVG(wide ? 34 : 26, horizon + 34, 0.86) +
  garlandSVG() +
  `<path d="M0,${lerp(floorTop(), floorBottom(), 0.16) - 34}H92L78,${lerp(floorTop(), floorBottom(), 0.16) + 26}H0Z" fill="#4aa38f"/><path d="M0,${lerp(floorTop(), floorBottom(), 0.16) - 22}H76L68,${lerp(floorTop(), floorBottom(), 0.16) + 14}H0Z" fill="#f2c14e"/>`;

function rugSVG(lamps) {
  const ruX = roomW * 0.5,
    ruY = lerp(horizon, roomH, 0.56),
    ruR = Math.min(roomW * 0.34, 360);
  const glow = `<g class="gl">${lamps.map((x) => ellipse(x, 150, 250, 190, 'url(#gGlow)')).join('')}${ellipse(roomW * 0.5, ruY, roomW * 0.5, (roomH - horizon) * 0.52, 'url(#gGlow)')}</g>`;
  return (
    ellipse(ruX, ruY, ruR, ruR * 0.36, 'var(--rug)') +
    ellipse(ruX, ruY, ruR * 0.86, ruR * 0.3, 'none', 'stroke="var(--rug2)" stroke-width="7" stroke-dasharray="20 14"') +
    `<g fill="var(--rug2)">${ellipse(ruX, ruY + ruR * 0.06, ruR * 0.2, ruR * 0.075, 'var(--rug2)')}${[-0.24, -0.09, 0.09, 0.24].map((a, i) => ellipse(ruX + a * ruR, ruY - ruR * (i % 3 ? 0.13 : 0.07), ruR * 0.07, ruR * 0.04, 'var(--rug2)')).join('')}</g>` +
    glow
  );
}

export function backdropSVG({ wide, win, sill, board, bar, lamps }) {
  return (
    theme.wall(roomW, roomH, horizon, theme.u) +
    theme.floor(roomW, roomH, horizon, theme.u) +
    `<g class="ol">${wainscotSVG()}${windowSVG(win, sill)}${boardSVG(board)}${bar ? barSVG(bar) : ''}${lampSVG(lamps)}${doorSVG(wide)}${rugSVG(lamps)}</g>`
  );
}

/* 背景是一張點陣圖，可以點的地方另外疊一層透明的按鈕 */
export function hotspotsSVG({ win: { x: wx, y: wt, w: ww, h: wh }, board: { x: bx, y: bt, w: bw, h: bh }, lamps }) {
  const windowBtn = `<g id="winB" role="button" tabindex="0" aria-label="換天氣">${rect(wx, wt, ww, wh, 'transparent')}</g>`;
  const boardBtn = `<g id="board" role="button" tabindex="0" aria-label="看菜單點餐">${rect(bx - 7, bt - 7, bw + 14, bh + 14, 'transparent')}<g fill="#fffaf5" font-size="${Math.min(24, bw / 5.5)}" text-anchor="middle"><text x="${bx + bw / 2}" y="${bt + bh * 0.27}">今日菜單</text><g font-size="${Math.min(18, bw / 6.5)}" fill="#ffd66b"><text x="${bx + bw / 2}" y="${bt + bh * 0.52}">貓臉拿鐵</text><text x="${bx + bw / 2}" y="${bt + bh * 0.7}">抹茶・可可</text><text x="${bx + bw / 2}" y="${bt + bh * 0.88}">肉球布丁</text></g></g></g>`;
  const lampBtns = lamps
    .map(
      (x) =>
        `<g class="lamp" role="button" tabindex="0" aria-label="開關燈">${rect(x - 44, 0, 88, 140, 'transparent')}</g>`,
    )
    .join('');
  return windowBtn + boardBtn + lampBtns;
}

export function addCatTree({ x: tx, y: tb, h: tH }) {
  const L = [
      [tx - 46, tb - tH * 0.3, 62],
      [tx + 40, tb - tH * 0.6, 60],
      [tx - 14, tb - tH * 0.93, 64],
    ],
    post = (x, a, b) => {
      let s = box(x - 12, a, 24, b - a, 'var(--rope)');
      for (let y = a + 6; y < b; y += 9)
        s += `<path d="M${x - 12},${y}L${x + 12},${y + 4}" stroke="var(--rope2)" stroke-width="2"/>`;
      return s;
    };
  addProp(
    tb,
    ellipse(tx, tb + 5, 118, 16, 'var(--shadow)') +
      post(tx - 46, L[0][1], tb - 6) +
      post(tx + 44, L[1][1], tb - 6) +
      post(tx - 8, L[2][1], tb - 6) +
      box(tx - 106, tb - 14, 212, 18, 'var(--wood)') +
      box(tx - 106, tb - 2, 212, 6, 'var(--wood2)') +
      L.map(
        ([x, y, r]) => box(x - r, y, r * 2, 17, 'var(--cloth)') + box(x - r, y + 10, r * 2, 8, 'var(--cloth2)'),
      ).join('') +
      `<path d="M${tx + 88},${L[1][1] + 16}V${L[1][1] + 62}" stroke="var(--ink)" stroke-width="2"/><circle cx="${tx + 88}" cy="${L[1][1] + 68}" r="10" fill="var(--red)"/>`,
  );
  L.forEach(([x, y], i) =>
    seats.push({ id: 't' + i, x, y: y + 3, sc: 0.78, sy: tb + 1 + i * 0.1, fx: x - 20, pose: 'loaf' }),
  );
}

export function fixedSeats({ win: { x: wx, w: ww }, sill, bar }) {
  const list = [
    { id: 'w1', x: wx + ww * 0.24, y: sill + 3, sc: 0.8, sy: horizon + 2, fx: wx + ww * 0.24, pose: 'any' },
    { id: 'w2', x: wx + ww * 0.76, y: sill + 3, sc: 0.8, sy: horizon + 2, fx: wx + ww * 0.76, pose: 'any' },
  ];
  if (bar)
    list.push({
      id: 'bar',
      x: bar.x + bar.w - 76,
      y: horizon - 85,
      sc: 0.8,
      sy: horizon + 36,
      fx: bar.x + bar.w - 60,
      pose: 'any',
    });
  return list;
}
