/* 貓和貓的關係：依偎、舔毛、吵架 */
import { meow, tone } from '../core/audio.js';
import { calm } from '../core/dom.js';
import { roomW } from '../core/room.js';
import { clamp, pick, rand } from '../core/util.js';
import { FIRST_RELATIONS } from '../data/cats.js';
import { nameOf, saveGame, shop } from '../game.js';
import { say } from '../ui/toast.js';
import { cats, rest, walk } from './cats.js';
import { isNight } from './daylight.js';
import { addHeart, addParticle, bubble, time } from './effects.js';
import { items } from './items.js';
import { weather } from './weather.js';

const pairKey = (a, b) => [a.id, b.id].sort().join('|');

export const relation = (a, b) => {
  const k = pairKey(a, b);
  if (shop.rel[k] != null) return shop.rel[k];
  if (FIRST_RELATIONS[k] != null) return FIRST_RELATIONS[k];
  let h = 0;
  for (const x of k) h = (h * 31 + x.charCodeAt(0)) % 997;
  return (h % 61) - 24;
};

const addRelation = (a, b, v) => {
  shop.rel[pairKey(a, b)] = clamp(relation(a, b) + v, -100, 100);
  saveGame();
};

let nextSocialIn = 9;
let fight = null;
export const stopFight = () => (fight = null);
const isCalm = (c) => c.act == 'rest' && !c.stray && !c.fgt && c.petT < 0 && c.watch < 0;

export function stepSocial(dt) {
  if (fight) {
    fight.t -= dt;
    const { a, b } = fight,
      stop = [a, b].find((c) => c.petT > 0 || c.act == 'held');
    if (stop || items.some((i) => i.k == 'fish' && !i.by && i.t < 0.5)) {
      a.fgt = b.fgt = 0;
      fight = null;
      addRelation(a, b, 8);
      say(`勸架成功，${nameOf(a)}和${nameOf(b)}冷靜下來了`);
      [a, b].forEach((c) => c.act != 'held' && rest(c, 'sit', 5));
      return;
    }
    if (a.act != 'rest' || b.act != 'rest') {
      a.fgt = b.fgt = 0;
      fight = null;
      return;
    }
    if (fight.t < 2.4 && !fight.d) {
      fight.d = 1;
      bubble(a, '哈——！');
      meow(a);
    }
    if (fight.t < 1.6) {
      a.swat = 0.2;
      b.swat = Math.sin(time * 14) > 0 ? 0.2 : 0;
      if ((fight.p -= dt) < 0) {
        fight.p = 0.09;
        addParticle(
          `<path d="M-9,-6H-3V-9H6V-6H9V3H6V6H-6V3H-9Z" fill="#fff6dc" stroke="#8a7a72" stroke-width="2" transform="scale(${rand(2.2, 1.1)})"/>`,
          (a.x + b.x) / 2 + rand(-44, 44),
          a.y - 60 + rand(-44, 34),
          rand(-60, 60),
          rand(-70, -10),
          0.5,
        );
        if (rand() < 0.3) tone(rand(300, 700), 200, 0.06, 'sawtooth', 0.03);
      }
    }
    if (fight.t < 0) {
      a.fgt = b.fgt = 0;
      fight = null;
      const l = pick([a, b]),
        w = l == a ? b : a;
      addRelation(a, b, -3);
      rest(w, 'sit', 6);
      bubble(w, '哼');
      const d = l.x < w.x ? -1 : 1;
      walk(l, l.x + d * rand(420, 260), l.y + rand(-80, 80), true, () => rest(l, 'loaf', 8));
    }
    return;
  }
  if (calm || (nextSocialIn -= dt) > 0) return;
  nextSocialIn = rand(15, 8);
  const o = cats.filter((c) => isCalm(c) && !c.sp && c.pose != 'roll');
  if (o.length < 2) return;
  let best = null,
    bs = -1;
  for (let i = 0; i < 8; i++) {
    const a = pick(o),
      b = pick(o);
    if (a == b) continue;
    const r = relation(a, b),
      s = Math.abs(r) + rand(110) - Math.hypot(a.x - b.x, a.y - b.y) / 20;
    if (s > bs) {
      bs = s;
      best = [a, b];
    }
  }
  if (!best) return;
  const [a, b] = best,
    r = relation(a, b);
  if (r < -18) {
    const sd = a.x < b.x ? -1 : 1,
      tx = b.x + sd * 104;
    if (tx < 70 || tx > roomW - 70) return;
    b.t = 12;
    b.groom = false;
    walk(a, tx, b.y, false, () => {
      if (!isCalm(b) || Math.abs(b.x - a.x) > 150) {
        rest(a);
        return;
      }
      a.pose = b.pose = 'stand';
      a.act = 'rest';
      a.t = b.t = 9;
      a.dir = -sd;
      b.dir = sd;
      a.fgt = b.fgt = 1;
      fight = { a, b, t: 3.8, p: 0 };
      bubble(b, '嘶…');
      say(`${nameOf(a)}和${nameOf(b)}吵起來了，摸摸牠們可以勸架`);
    });
    return;
  }
  meet(a, b, r);
}

function meet(a, b, r) {
  const nap = r > 15 && (b.pose == 'sleep' || weather != 'sun' || isNight || rand() < 0.5),
    sd =
      (a.x < b.x ? -1 : 1) *
      (b.x < 190 ? -1 : b.x > roomW - 190 ? 1 : 1) *
      ((b.x < 190 && a.x < b.x) || (b.x > roomW - 190 && a.x > b.x) ? 1 : 1),
    x = clamp(b.x + sd * (nap ? 92 : 86), 70, roomW - 70);
  b.t = Math.max(b.t, 14);
  walk(a, x, b.y + 3, false, () => {
    if (b.act != 'rest' || b.sp || Math.abs(b.x - a.x) > 150) {
      rest(a);
      return;
    }
    const d = b.x > a.x ? 1 : -1;
    a.dir = d;
    if (nap) {
      rest(a, 'sleep', 24);
      rest(b, 'sleep', 24);
      a.dir = d;
      b.dir = -d;
      addRelation(a, b, 3);
      addHeart(a);
      addHeart(b);
    } else if (r > 5) {
      rest(a, 'sit', 7);
      a.dir = d;
      a.lick = 6;
      a.happy = 6;
      rest(b, 'loaf', 8);
      b.happy = 6;
      addRelation(a, b, 3);
      bubble(a, '舔舔');
      addHeart(b);
    } else {
      rest(a, 'sit', 3);
      bubble(a, '玩嗎？');
      addRelation(a, b, 2);
      setTimeout(() => {
        if (!isCalm(b) || b.sp) return;
        walk(b, clamp(b.x + d * 300, 70, roomW - 70), b.y + rand(-90, 90), true, () => rest(b, 'sit', 4));
        if (isCalm(a))
          walk(a, clamp(a.x + d * 260, 70, roomW - 70), a.y + rand(-60, 60), true, () => rest(a, 'sit', 4));
      }, 900);
    }
  });
}
