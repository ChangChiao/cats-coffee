/* 商店視窗 */
import { online } from '../cloud.js';
import { tone } from '../core/audio.js';
import { $ } from '../core/dom.js';
import { pixelate } from '../core/raster.js';
import { floorBottom, floorTop, roomW } from '../core/room.js';
import { COIN_SVG } from '../core/svg.js';
import { rand } from '../core/util.js';
import { FLOORS, WALLS } from '../data/decor.js';
import { FURNITURE } from '../data/furniture.js';
import { HOLIDAYS } from '../data/holidays.js';
import { LEVELS } from '../data/save-format.js';
import { addCoins, level, saveGame, shop } from '../game.js';
import { selectFurniture } from './decorate.js';
import { setMode } from './mode.js';
import { say } from './toast.js';
import { transferHTML } from './transfer.js';
import { placed, placeFurniture } from '../world/furniture.js';
import { applyDecor, buildScene } from '../world/scene.js';
import { setWeather, weather } from '../world/weather.js';

let tab = 'furn';

export function openShop(t) {
  tab = t || tab;
  renderShop();
  if (!$('dShopD').open) $('dShopD').showModal();
}

const priceHTML = (p) => `<em>${COIN_SVG}${p}</em>`;

export function renderShop() {
  $('shopC').innerHTML = COIN_SVG + shop.coins;
  document.querySelectorAll('#tabs button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.tab == tab));
  const B = $('goods');
  B.className = tab == 'more' ? 'more' : '';
  if (tab == 'furn') {
    const st = shop.furn.filter((f) => f.st),
      n = placed().length,
      L = level();
    $('shopN').textContent = `店裡放了 ${n}／${L.f} 件，客桌最多 ${L.t} 張。`;
    B.innerHTML =
      [...new Set(st.map((f) => f.k))]
        .map(
          (k) =>
            `<button data-put="${k}">${furniturePic(k)}<b>${FURNITURE[k].n}</b><span>倉庫有 ${st.filter((f) => f.k == k).length} 件，點一下擺出來</span></button>`,
        )
        .join('') +
      Object.entries(FURNITURE)
        .filter(([k]) => k != 'mine')
        .map(
          ([k, d]) =>
            `<button data-buy="${k}" ${shop.coins < d.p ? 'disabled' : ''}>${furniturePic(k)}<b>${d.n}</b>${priceHTML(d.p)}</button>`,
        )
        .join('');
  } else if (tab == 'wall' || tab == 'floor') {
    const A = tab == 'wall' ? WALLS : FLOORS;
    $('shopN').textContent = tab == 'wall' ? '壁紙買過就能隨時換。' : '地板買過就能隨時換。';
    B.innerHTML = Object.entries(A)
      .map(([k, d]) => {
        const o = shop.own.includes(k),
          on = shop[tab] == k;
        return `<button data-${tab}="${k}" aria-pressed="${on}" ${!o && shop.coins < d.p ? 'disabled' : ''}><svg viewBox="0 0 150 90">${d.f(150, 90, tab == 'wall' ? 90 : 0, 2.5).replace(/var\(--(\w+)\)/g, (m, v) => d.v[v] || m)}</svg><b>${d.n}</b>${on ? '<span>使用中</span>' : o ? '<span>換成這個</span>' : priceHTML(d.p)}</button>`;
      })
      .join('');
  } else {
    const N = LEVELS[shop.lv + 1];
    $('shopN').textContent =
      `累計招待 ${shop.served} 位客人。${online ? '進度已同步到你的帳號。' : '進度目前只存在這個瀏覽器，登入後會存進資料庫。'}`;
    B.innerHTML =
      `<section><h3>擴店</h3><p>目前 Lv.${shop.lv}：家具 ${level().f} 件、客桌 ${level().t} 張、住 ${level().c} 隻貓。</p>${N ? `<p>Lv.${shop.lv + 1}：店面變大，家具 ${N.f} 件、客桌 ${N.t} 張、住 ${N.c} 隻貓。</p><button class="b go" data-up ${shop.coins < N.p ? 'disabled' : ''}>擴店 ${priceHTML(N.p)}</button>` : '<p>已經是最大的店面了。</p>'}</section>
<section><h3>營業</h3><p>想專心陪貓的時候可以先休息，客人就不會上門。</p><button class="b" data-open>${shop.open ? '改成休息中' : '開始營業'}</button></section>
<section><h3>節日佈置</h3><div class="row">${[['auto', '跟著日期'], ...Object.entries(HOLIDAYS).map(([k, h]) => [k, h.n])].map((a) => `<button class="b" data-hol="${a[0]}" aria-pressed="${shop.hol == a[0]}">${a[1]}</button>`).join('')}</div></section>
<section><h3>天氣</h3><p>天氣會自己變，也可以點店裡的窗戶換。</p><div class="row">${[
        ['sun', '晴天'],
        ['rain', '下雨'],
        ['snow', '下雪'],
      ]
        .map((a) => `<button class="b" data-wx="${a[0]}" aria-pressed="${weather == a[0]}">${a[1]}</button>`)
        .join('')}</div></section>` + transferHTML();
  }
  B.querySelectorAll('svg:not(.co)').forEach((e) => (e.dataset.p ? pixelate(e, e.dataset.p, 1) : pixelate(e, 60)));
}

const furniturePic = (k) => {
  const D = FURNITURE[k],
    a = Math.max(D.w * 1.35, D.h * 0.86, 60);
  return `<svg data-p="${Math.round((a * 2) / 3.2)}" viewBox="${-a} ${-D.h / 2 - a * 0.62} ${a * 2} ${a * 1.3}">${D.d()
    .map((p) => p[1].replace(/<text[\s\S]*?<\/text>/g, ''))
    .join('')}</svg>`;
};

const refocus = (q) => $('goods').querySelector(q)?.focus();

function findPlace(f) {
  const L = level();
  if (placed().length - (f.st ? 0 : 1) >= L.f) {
    $('shopN').textContent = '店裡放滿了，先收起幾件或擴店。';
    return false;
  }
  if (f.k == 'table' && placed().filter((x) => x != f && x.k == 'table').length >= L.t) {
    $('shopN').textContent = `Lv.${shop.lv} 最多放 ${L.t} 張客桌，擴店後可以再加。`;
    return false;
  }
  let b = [0.5, 0.5],
    bd = -1;
  for (let i = 0; i < 40; i++) {
    const x = rand(0.9, 0.1),
      y = rand(0.95, 0.1),
      d = Math.min(
        9,
        ...placed()
          .filter((q) => q != f)
          .map((q) => Math.hypot((q.x - x) * roomW, (q.y - y) * (floorBottom() - floorTop()) * 1.3)),
      );
    if (d > bd || bd == 9) {
      bd = d;
      b = [x, y];
    }
  }
  f.x = b[0];
  f.y = b[1];
  delete f.st;
  return true;
}

export function initShop() {
  $('tabs').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      tab = b.dataset.tab;
      renderShop();
    }
  });
  $('goods').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if (d.buy || d.put) {
      let f;
      if (d.put) f = shop.furn.find((q) => q.k == d.put && q.st);
      else f = { id: 'f' + ++shop.n + Date.now().toString(36).slice(-3), k: d.buy, x: 0.5, y: 0.5, st: 1 };
      if (!f) return;
      if (d.buy && shop.coins < FURNITURE[d.buy].p) return;
      if (!findPlace(f)) return;
      if (d.buy) {
        shop.furn.push(f);
        addCoins(-FURNITURE[d.buy].p);
        tone(660, 880, 0.12, 'square', 0.05);
      }
      placeFurniture();
      saveGame();
      $('dShopD').close();
      setMode('deco');
      selectFurniture(f);
      say(`${FURNITURE[f.k].n}擺好了，拖曳可以換位置`);
      return;
    }
    for (const t of ['wall', 'floor'])
      if (d[t]) {
        const A = t == 'wall' ? WALLS : FLOORS,
          k = d[t];
        if (!shop.own.includes(k)) {
          if (shop.coins < A[k].p) return;
          shop.own.push(k);
          addCoins(-A[k].p);
        }
        shop[t] = k;
        saveGame();
        applyDecor();
        buildScene();
        renderShop();
        refocus(`[data-${t}=${k}]`);
        return;
      }
    if ('up' in d) {
      const N = LEVELS[shop.lv + 1];
      if (!N || shop.coins < N.p) return;
      shop.lv++;
      addCoins(-N.p);
      buildScene();
      renderShop();
      [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.18, 'square', 0.05, i * 0.12));
      $('dShopD').close();
      say(`擴店完成，現在是 Lv.${shop.lv}`);
      return;
    }
    if ('open' in d) {
      shop.open = !shop.open;
      saveGame();
      renderShop();
      refocus('[data-open]');
    }
    if (d.hol) {
      shop.hol = d.hol;
      saveGame();
      buildScene();
      renderShop();
      refocus(`[data-hol=${d.hol}]`);
    }
    if (d.wx) {
      setWeather(d.wx);
      renderShop();
      refocus(`[data-wx=${d.wx}]`);
    }
  });
  $('bShop').onclick = () => openShop();
  $('bDeco').onclick = () => {
    $('dShopD').close();
    setMode('deco');
  };
}
