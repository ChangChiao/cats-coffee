/* 流浪貓：餵三次小魚乾就會住下來 */
import { meow, tone } from '../core/audio.js';
import { actorLayer } from '../core/dom.js';
import { floorBottom, floorTop, roomW } from '../core/room.js';
import { lerp, pick, rand } from '../core/util.js';
import { CATS } from '../data/cats.js';
import { catSave, level, nameOf, saveGame, shop } from '../game.js';
import { mode } from '../ui/mode.js';
import { say } from '../ui/toast.js';
import { cats, rest, walk } from './cats.js';
import { addHeart, bubble } from './effects.js';

let nextStrayIn = 40;
const residentCount = () => cats.filter((c) => !c.stray).length;

function strayArrives() {
  const o = CATS.filter((c) => c.wild && !shop.cats.includes(c.id));
  if (!o.length || cats.some((c) => c.stray)) return;
  const c = o.find((c) => shop.fam[c.id]) || pick(o);
  c.stray = 1;
  c.sp = c.j = c.go = c.want = null;
  c.x = 40;
  c.y = lerp(floorTop(), floorBottom(), 0.2);
  c.stay = 85;
  cats.push(c);
  actorLayer.append(c.el);
  c.act = 'rest';
  walk(c, roomW * 0.12 + rand(60), lerp(floorTop(), floorBottom(), rand(0.5, 0.15)), false, () => rest(c, 'sit', 6));
  say(`門口來了一隻${c.coat}流浪貓，放小魚乾給牠吧`);
  meow(c);
}

export function scareStray(c) {
  if (c.cool > 0) return;
  c.cool = 2;
  bubble(c, '！');
  say('牠還怕生，先在旁邊放小魚乾');
  walk(c, rand(150, 90), lerp(floorTop(), floorBottom(), rand(0.6, 0.05)), true, () => rest(c, 'sit', 6));
}

export function strayFed(c) {
  const n = (shop.fam[c.id] = Math.min(3, (shop.fam[c.id] || 0) + 1));
  c.stay = 70;
  saveGame();
  if (n < 3) {
    say(`${c.coat}流浪貓吃了，信任 ${n}／3`);
    bubble(c, ['再一條？', '…好吃'][n - 1]);
    rest(c, 'sit', 5);
    return;
  }
  if (residentCount() >= level().c) {
    say('牠想住下來，但店裡住滿了，先到商店擴店吧');
    rest(c, 'loaf', 8);
    return;
  }
  c.stray = 0;
  shop.cats.push(c.id);
  catSave(c).love = Math.max(catSave(c).love, 20);
  saveGame();
  for (let i = 0; i < 12; i++) addHeart(c);
  [523, 659, 784, 1047].forEach((f, i) => tone(f, f, 0.16, 'square', 0.05, i * 0.11));
  bubble(c, '我要住這裡');
  say(`${nameOf(c)}（${c.coat}）住下來了！到名冊看看牠`);
  rest(c, 'loaf', 9);
  nextStrayIn = rand(240, 150);
}

export function stepStray(dt) {
  const c = cats.find((c) => c.stray);
  if (!c) {
    if (mode == 'play' && (nextStrayIn -= dt) < 0) {
      nextStrayIn = rand(200, 120);
      strayArrives();
    }
    return;
  }
  if (c.act != 'eat' && (c.stay -= dt) < 0 && !c.lv) {
    c.lv = 1;
    walk(c, 64, lerp(floorTop(), floorBottom(), 0.16), false, () => {
      c.lv = 0;
      c.stray = 0;
      cats.splice(cats.indexOf(c), 1);
      c.el.remove();
      say('流浪貓先走了，之後還會再來');
      nextStrayIn = rand(150, 90);
    });
  }
}
