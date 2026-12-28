/* 店貓名冊與貓咪檔案 */
import { crunch } from '../core/audio.js';
import { $ } from '../core/dom.js';
import { pixelate, thickOutline } from '../core/raster.js';
import { ACTOR_SCALE, floorBottom, floorTop, roomW } from '../core/room.js';
import { ellipse, HEART_PATH } from '../core/svg.js';
import { clamp, esc, lerp, rand } from '../core/util.js';
import { HEAD_POS } from '../data/cat-shapes.js';
import { ACCESSORIES, CATS, TOOLS } from '../data/cats.js';
import { catSave, hearts, nameOf, saveGame, shop } from '../game.js';
import { bodySVG, headSVG, wearAccessory } from '../world/cat-art.js';
import { cats, petCat, rest, talk, walk } from '../world/cats.js';
import { dropFish, items } from '../world/items.js';
import { relation } from '../world/relations.js';

const heartsHTML = (c) => {
  const n = hearts(c);
  return `<span class="ht" role="img" aria-label="好感度 ${n} 顆心，滿分 5">${[0, 1, 2, 3, 4].map((i) => `<svg viewBox="-13 -15 26 24"><path d="${HEART_PATH}" fill="${i < n ? '#e8472e' : 'none'}" stroke="#e8472e" stroke-width="2"/></svg>`).join('')}</span>`;
};

function renderRoster() {
  $('cats').innerHTML =
    cats
      .filter((c) => !c.stray)
      .map(
        (c) =>
          `<button data-c="${c.id}"><svg viewBox="-62 -84 124 142" aria-hidden="true">${thickOutline(headSVG(c))}</svg><b>${esc(nameOf(c))}</b><span>${c.coat}</span>${heartsHTML(c)}</button>`,
      )
      .join('') +
    CATS.filter((c) => !cats.includes(c) || c.stray)
      .map(
        (c) =>
          `<button class="un" disabled><svg viewBox="-62 -84 124 142" aria-hidden="true">${thickOutline(headSVG(c))}</svg><b>？？？</b><span>${shop.fam[c.id] ? `${c.coat}，信任 ${shop.fam[c.id]}／3` : '還沒住下來'}</span></button>`,
      )
      .join('');
  document.querySelectorAll('#cats .un svg').forEach((e) => pixelate(e, 40));
  document.querySelectorAll('#cats button:not(.un)').forEach((b) => {
    wearAccessory(
      b,
      cats.find((c) => c.id == b.dataset.c),
    );
    pixelate(b.querySelector('svg'), 40);
  });
}

let currentCat;

const friendsHTML = (c) => {
  const o = cats
      .filter((x) => x != c && !x.stray)
      .map((x) => [relation(c, x), x])
      .sort((a, b) => b[0] - a[0]),
    n = (a) => esc(a.map((x) => nameOf(x[1])).join('、')),
    f = o.filter((x) => x[0] >= 30).slice(0, 3),
    e = o.filter((x) => x[0] <= -22).slice(-2);
  return `好朋友：${f.length ? n(f) : '還在觀察'}<br>死對頭：${e.length ? n(e) : '沒有'}`;
};

function renderCat(c) {
  currentCat = c;
  const s = catSave(c);
  $('oneH').textContent = nameOf(c);
  $('one').innerHTML =
    `<div class="pic"><svg viewBox="-100 -196 200 216" aria-hidden="true">${ellipse(0, 2, 70, 12, 'var(--shadow)')}<g>${thickOutline(bodySVG(c))}</g></svg></div><div><label for="nm">名字（可以改）</label><input id="nm" maxlength="8" autocomplete="off" value="${esc(nameOf(c))}"><p>${c.coat}　${heartsHTML(c)}</p><p>${c.bio}</p><p>最喜歡：${TOOLS[c.fav][0]}<br>${friendsHTML(c)}</p><div class="row">${ACCESSORIES.map((a) => `<button class="b" data-a="${a[0]}" aria-pressed="${s.acc == a[0]}" ${hearts(c) < a[2] ? 'disabled' : ''}>${a[1]}${hearts(c) < a[2] ? `（${a[2]} 顆心）` : ''}</button>`).join('')}</div><div class="row" style="margin:0"><button class="b go" data-do="call">叫牠過來</button><button class="b" data-do="pet">摸摸牠</button><button class="b" data-do="feed">餵小魚乾</button></div></div>`;
  const g = $('one').querySelector('.pic g');
  g.querySelectorAll('.p').forEach((p) => p.dataset.p != 'sit' && p.remove());
  g.querySelector('.hd').setAttribute('transform', `translate(0,${HEAD_POS.sit[1]})`);
  g.querySelectorAll('.tl path').forEach((p) => p.setAttribute('d', 'M24,-9C54,2 70,-14 64,-34S62,-56 74,-62'));
  wearAccessory(g, c);
  pixelate($('one').querySelector('.pic svg'), 64);
  $('nm').addEventListener('input', (e) => {
    s.name = e.target.value.trim();
    if (s.name == c.n) s.name = '';
    saveGame();
    $('oneH').textContent = nameOf(c);
  });
}

export function initRoster() {
  $('one').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const c = currentCat;
    if (b.dataset.a) {
      catSave(c).acc = b.dataset.a;
      saveGame();
      wearAccessory(c.rig, c);
      const a = b.dataset.a;
      renderCat(c);
      $('one').querySelector(`[data-a=${a}]`).focus();
      return;
    }
    $('dOne').close();
    if (c.act == 'held' || c.act == 'jump') return;
    if (b.dataset.do == 'call')
      walk(c, roomW / 2 + rand(-60, 60), lerp(floorTop(), floorBottom(), 0.72), true, () => {
        rest(c, 'sit', 9);
        talk(c, ['來了', '叫我？', '喵']);
      });
    if (b.dataset.do == 'pet') {
      if (c.act != 'walk' || !c.sp) for (let i = 0; i < 5; i++) setTimeout(() => petCat(c, 60, 0), i * 260);
    }
    if (b.dataset.do == 'feed') {
      const y = c.sp ? lerp(floorTop(), floorBottom(), 0.6) : c.y,
        x = clamp(c.x + c.dir * 120, 90, roomW - 90);
      dropFish(x, y);
      const f = items[items.length - 1];
      walk(c, f.x - Math.sign(f.x - c.x || 1) * 62 * ACTOR_SCALE, f.y, true, () => {
        if (f.dead || f.by) {
          dropFish(c.x + 60, c.y);
          return;
        }
        f.by = c;
        c.dir = f.x > c.x ? 1 : -1;
        c.act = 'eat';
        c.t = 1.7;
        c.food = f;
        crunch();
      });
    }
  });
  $('cats').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      $('dCats').close();
      renderCat(cats.find((c) => c.id == b.dataset.c));
      $('dOne').showModal();
    }
  });
  $('bCats').onclick = () => {
    renderRoster();
    $('dCats').showModal();
  };
  $('bBack').onclick = () => {
    $('dOne').close();
    renderRoster();
    $('dCats').showModal();
  };
}
