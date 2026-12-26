/* 客人：進門 in → 等待 wait → 製作 brew → 享用 sip → 離開 out */
import { clink, tone } from '../core/audio.js';
import { $, actorLayer, addGroup, calm, setAttr } from '../core/dom.js';
import { pixelate, rasterize, thickOutline } from '../core/raster.js';
import { floorBottom, floorTop } from '../core/room.js';
import { HEART_PATH } from '../core/svg.js';
import { theme } from '../core/theme.js';
import { lerp, pick, rand } from '../core/util.js';
import { cupSVG, drinkSVG, MENU, PRICES } from '../data/menu.js';
import { addCoins, level, nameOf, saveGame, shop } from '../game.js';
import { mode } from '../ui/mode.js';
import { say } from '../ui/toast.js';
import { headSVG } from './cat-art.js';
import { addLove, cats, isFree, rest, talk, walk } from './cats.js';
import { artCss } from './daylight.js';
import { addHeart, bubble } from './effects.js';
import { furniturePos, placed } from './furniture.js';
import { personSVG } from './person-art.js';
import { bake } from './scene.js';
import { weather } from './weather.js';

export let guests = [];
let nextGuestIn = 7;
let askedGuest = null;
const MAX_PATIENCE = 48;
const TOPS = ['#e4433f', '#3b74bd', '#4aa352', '#f2c14e', '#7b5fb5', '#e76f8a', '#f4f0e6', '#5a6b8c'];
const HAIR = ['#2b2333', '#5a3724', '#8a5a2c', '#c98a3c', '#6b6a7a', '#a8465a'];
const SKIN = ['#ffd9b8', '#f5c39a', '#d99a6c', '#a86f48'];

function guestArrives() {
  const used = guests.map((g) => g.f),
    t = placed()
      .filter((f) => f.k == 'table' && !used.includes(f))
      .slice(0, level().t);
  if (!t.length) return;
  const f = pick(t),
    p = furniturePos(f),
    me = cats.filter((c) => !c.stray);
  const m = weather != 'sun' && rand() < 0.5 ? MENU[2] : pick(MENU),
    g = {
      f,
      m,
      cat: pick(me),
      st: 'in',
      x: -60,
      y: lerp(floorTop(), floorBottom(), 0.16),
      tx: p.x,
      ty: p.y - 30,
      ph: 0,
      dir: 1,
      pt: MAX_PATIENCE,
      sk: pick(SKIN),
      ha: pick(HAIR),
      to: pick(TOPS),
      hs: 0,
      st_: 0,
      im: {},
      el: addGroup('<g class="pp"></g><g class="bb"></g>', actorLayer, 'gu'),
    };
  g.sty = rand(4) | 0;
  const s0 = g.sty;
  g.look = { sk: g.sk, ha: g.ha, to: g.to, st: s0 };
  guests.push(g);
  drawGuest(g);
}

const drawGuest = (g) => ['w0', 'w1', 'sit', 'joy'].forEach((k) => renderGuestPose(g, k));
export const redrawGuests = () => guests.forEach(drawGuest);

async function renderGuestPose(g, k) {
  const u = theme.u,
    x = -Math.ceil(66 / u) * u,
    y = -Math.ceil(228 / u) * u,
    w = -2 * x,
    h = Math.ceil(240 / u) * u;
  try {
    const c = await rasterize(`<g class="ol">${personSVG(g.look, k)}</g>`, x, y, w, h, 1 / u, artCss());
    g.im[k] = `<image x="${x}" y="${y}" width="${w}" height="${h}" href="${c.toDataURL()}"/>`;
    g.cur = null;
  } catch (e) {
    console.error(e);
  }
}

const placeSVG = (svg, x, y, w, h) => svg.replace('<svg ', `<svg x="${x}" y="${y}" width="${w}" height="${h}" `);

function guestBubble(g, html) {
  const e = g.el.querySelector('.bb');
  e.innerHTML = '';
  if (!html) return;
  const src = `<path d="M-40,-300H40V-226H10L0,-212L-10,-226H-40Z" fill="#fff6dc" stroke="#23203f" stroke-width="5"/>${html}`;
  bake({ el: e, src, raw: 1, html: src });
}

function renderOrders() {
  $('orders').innerHTML = guests
    .filter((g) => g.st == 'wait')
    .map(
      (g) =>
        `<button data-g="${guests.indexOf(g)}"><svg viewBox="0 0 130 110" aria-hidden="true">${drinkSVG(g.m).replace(/<\/?svg[^>]*>/g, '')}</svg><span>${g.m[1]}<i><u></u></i></span></button>`,
    )
    .join('');
  $('orders')
    .querySelectorAll('svg')
    .forEach((e) => pixelate(e, 30));
  renderPatience();
}

const renderPatience = () =>
  $('orders')
    .querySelectorAll('button')
    .forEach((b) => {
      const g = guests[b.dataset.g];
      if (g) b.querySelector('u').style.width = Math.max(0, (g.pt / MAX_PATIENCE) * 100) + '%';
    });

export function openBrew(g) {
  if (!g || g.st != 'wait') return;
  askedGuest = g;
  $('make').hidden = false;
  $('makeT').textContent = `客人想要${g.m[1]}，要做哪一份？`;
  $('makeB').querySelector('button').focus({ preventScroll: true });
}

export const closeBrew = () => {
  askedGuest = null;
  $('make').hidden = true;
};

export function guestLeaves(g, t) {
  if (t) guestSays(g, t);
  g.st = 'out';
  g.tx = -70;
  g.ty = lerp(floorTop(), floorBottom(), 0.16);
  guestBubble(g);
  if (askedGuest == g) closeBrew();
  renderOrders();
}

const guestSays = (g, t) =>
  bubble(
    {
      get x() {
        return g.x;
      },
      get y() {
        return g.y;
      },
      z: 0,
      pose: 'g',
      act: '',
      j: null,
      sp: null,
      g: 1,
    },
    t,
  );

function brew(id) {
  const g = askedGuest;
  if (!g || g.st != 'wait') return closeBrew();
  if (id != g.m[0]) {
    g.pt -= 10;
    tone(180, 120, 0.2, 'square', 0.06);
    say(`不是這個，客人點的是${g.m[1]}`);
    return;
  }
  closeBrew();
  g.st = 'brew';
  g.t = 1.4;
  guestBubble(g, '<text y="-250" text-anchor="middle" font-size="30" fill="#23203f">…</text>');
  renderOrders();
  tone(240, 420, 0.5, 'sawtooth', 0.025);
  say(`正在做${g.m[1]}`);
}

export function guestAt(x, y) {
  return guests.find((g) => g.st == 'wait' && Math.abs(x - g.x) < 46 && y > g.y - 310 && y < g.y - 60);
}

export function clearGuests() {
  for (const g of guests) {
    g.el.remove();
    g.cup?.remove();
  }
  guests = [];
  renderOrders();
  closeBrew();
}

export function stepGuests(dt) {
  if (mode == 'play' && shop.open && (nextGuestIn -= dt) < 0) {
    nextGuestIn = rand(24, 11) * (weather == 'sun' ? 1 : 1.3);
    guestArrives();
  }
  for (const g of guests) {
    if (g.st == 'in' || g.st == 'out') {
      const dx = g.tx - g.x,
        dy = g.ty - g.y,
        d = Math.hypot(dx, dy),
        m = 130 * dt;
      if (d <= m) {
        g.x = g.tx;
        g.y = g.ty;
        if (g.st == 'out') g.gone = 1;
        else {
          g.st = 'wait';
          guestBubble(g, placeSVG(drinkSVG(g.m), -34, -296, 68, 60));
          renderOrders();
          tone(700, 700, 0.08, 'triangle', 0.07);
          tone(930, 930, 0.12, 'triangle', 0.07, 0.09);
        }
      } else {
        g.x += (dx / d) * m;
        g.y += (dy / d) * m;
        g.dir = dx < 0 ? -1 : 1;
        g.ph += dt * 5;
      }
    } else if (g.st == 'wait') {
      if (askedGuest != g && mode == 'play') g.pt -= dt;
      if (g.pt <= 0) {
        guestLeaves(g, '下次再來好了');
        say('客人等太久，先離開了');
      }
    } else if (g.st == 'brew') {
      if ((g.t -= dt) < 0) {
        g.st = 'sip';
        g.t = 20;
        g.tip = Math.round((g.pt / MAX_PATIENCE) * 4);
        clink();
        const c = g.cat;
        const p = furniturePos(g.f);
        g.cup = addGroup('', actorLayer);
        const m = g.m;
        const src = `<g transform="translate(${p.x + 30},${p.y - 74}) scale(.8)">${cupSVG(m, 3)}</g>`;
        bake({ el: g.cup, src, html: src, raw: 1 });
        g.csy = p.y + 1;
        guestBubble(
          g,
          `<svg x="-36" y="-300" width="72" height="72" viewBox="-62 -76 124 124">${thickOutline(headSVG(c))}</svg>`,
        );
        say(`客人想和${nameOf(c)}玩，抱過去會多給小費`);
        if (rand() < 0.25 && isFree(c))
          walk(c, g.x + (rand() < 0.5 ? -1 : 1) * 130, g.y + 34, false, () => rest(c, 'sit', 9));
      }
    } else if (g.st == 'sip') {
      g.t -= dt;
      const n = cats.filter((c) => c.act != 'held' && !c.stray && Math.hypot(c.x - g.x, c.y - g.y - 30) < 190);
      if (!g.met && n.includes(g.cat)) {
        g.met = 1;
        g.joy = 1;
        g.tip += 12;
        g.t = Math.min(g.t, 6);
        guestBubble(g, `<path d="${HEART_PATH}" transform="translate(0,-262) scale(2.200)" fill="#e4433f"/>`);
        guestSays(g, pick(['好軟！', '牠看我了！', '太可愛了']));
        addLove(g.cat, 3);
        g.cat.happy = 3;
        talk(g.cat, ['喵～']);
        for (let i = 0; i < 4; i++) addHeart(g.cat);
      } else if (!g.pat && n.length) {
        g.pat = 1;
        g.tip += 4;
        guestSays(g, '有貓來了');
      }
      if (g.t < 0) {
        const v = PRICES[g.m[0]] + g.tip;
        addCoins(v, g.x, g.y - 220);
        shop.served++;
        saveGame();
        g.cup.remove();
        g.cup = null;
        guestLeaves(g, g.met ? '一定再來！' : '謝謝招待');
        say(`收到 ${v} 枚金幣${g.tip > 4 ? `，其中 ${g.tip} 枚是小費` : ''}`);
      }
    }
    const k =
      g.st == 'in' || g.st == 'out' ? (calm ? 'w0' : Math.floor(g.ph) % 2 ? 'w1' : 'w0') : g.joy ? 'joy' : 'sit';
    if (g.cur != k && g.im[k]) {
      g.cur = k;
      g.el.querySelector('.pp').innerHTML = g.im[k];
    }
    const u = theme.u;
    setAttr(g.el, 'transform', `translate(${Math.round(g.x / u) * u},${Math.round(g.y / u) * u})`);
  }
  if (guests.some((g) => g.gone)) {
    guests = guests.filter((g) => !g.gone || (g.el.remove(), g.cup?.remove(), 0));
    renderOrders();
  }
  if ((stepGuests.b = (stepGuests.b || 0) - dt) < 0) {
    stepGuests.b = 0.5;
    renderPatience();
  }
}

export function initGuests() {
  $('orders').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) openBrew(guests[b.dataset.g]);
  });
  $('makeB').innerHTML = MENU.map(
    (m) => `<button data-m="${m[0]}">${drinkSVG(m).replace('<svg', '<svg aria-hidden="true"')}${m[1]}</button>`,
  ).join('');
  $('makeB')
    .querySelectorAll('svg')
    .forEach((e) => pixelate(e, 34));
  $('makeB').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) brew(b.dataset.m);
  });
  $('makeX').onclick = closeBrew;
}
