/* 貓的行為

   貓物件 = data/cats.js 的資料，加上這些執行中的狀態：
     act   正在做什麼：rest walk jump held eat
     pose  姿勢：stand sit loaf sleep roll hang
     x y z 位置和離地高度；dir 面向（1 右、-1 左）
     sp    坐在哪個座位（seats 的一項）；want 正要去的座位
     go    走路的目標 { x, y, run, then }；j 跳躍的起點、終點和進度
     t     這個姿勢還會維持幾秒；cool 幾秒內不再反應
     pet petT  累積被摸的量、距離上次被摸；happy watch swat lick groom 表情與小動作的剩餘秒數
     el rig q  畫面上的節點、拿來點陣化的 SVG、它的各個部位
     stray 還沒住下來的流浪貓；fgt 正在吵架 */
import { crunch, meow, purrFor, tone } from '../core/audio.js';
import { actorLayer, addGroup, calm, SVG_NS } from '../core/dom.js';
import { thickOutline } from '../core/raster.js';
import { ACTOR_SCALE, floorBottom, floorTop, roomW } from '../core/room.js';
import { line } from '../core/svg.js';
import { clamp, lerp, pick, rand } from '../core/util.js';
import { ACCESSORIES, CATS } from '../data/cats.js';
import { catSave, hearts, nameOf, saveGame, shop } from '../game.js';
import { say } from '../ui/toast.js';
import { bodySVG, wearAccessory } from './cat-art.js';
import { isNight } from './daylight.js';
import { addHeart, addParticle, bubble } from './effects.js';
import { guests } from './guests.js';
import { pointer } from './pointer.js';
import { built, seats } from './scene.js';
import { scareStray, strayFed } from './strays.js';
import { weather } from './weather.js';

/* 房間大小變了：坐著的貓跟著座位走，其他的按比例換位置 */
export function reseatCats() {
  for (const c of cats) {
    if (c.sp) {
      const s = seats.find((q) => q.id == c.sp.id);
      c.j = null;
      if (s) {
        c.sp = s;
        c.x = s.x;
        c.y = s.y;
      } else {
        c.sp = null;
        c.y = floorTop() + 30;
      }
    }
    if (!c.sp) {
      if (built) {
        c.x = (c.x / lastW) * roomW;
        c.y = lerp(floorTop(), floorBottom(), clamp((c.y - lastTop) / (lastBottom - lastTop), 0, 1));
        c.go = c.j = null;
        if (c.act != 'held') rest(c);
      }
    }
  }
  lastW = roomW;
  lastTop = floorTop();
  lastBottom = floorBottom();
}

let lastW = 1;
let lastTop = 0;
let lastBottom = 1;
export const cats = [];
export const isFree = (c) => c.act != 'held' && c.act != 'jump' && c.act != 'eat';
export const isTaken = (s) => cats.some((c) => c.sp == s || c.want == s);

export function rest(c, pose, t) {
  c.act = 'rest';
  c.go = null;
  c.want = null;
  c.pose = pose || pick(c.sp && c.sp.pose != 'any' ? [c.sp.pose] : ['sit', 'sit', 'loaf', 'loaf', 'sleep']);
  if ((isNight || (weather != 'sun' && rand() < 0.5)) && c.pose == 'loaf' && !t) c.pose = 'sleep';
  if (c.sp?.dir) c.dir = c.sp.dir;
  c.lick = 0;
  c.t = t || rand(5, 13) * (c.pose == 'sleep' ? 2 : 1);
  c.groom = c.pose == 'sit' && rand() < 0.3;
}

export function walk(c, x, y, run, then, want) {
  if (c.act == 'held') return;
  c.want = want || null;
  x = clamp(x, 64, roomW - 64);
  y = clamp(y, floorTop(), floorBottom());
  if (c.sp) {
    const s = c.sp;
    c.sp = null;
    leap(c, clamp(s.fx + rand(-30, 30), 64, roomW - 64), clamp(s.fy + 10, floorTop(), floorBottom()), 26, () =>
      walk(c, x, y, run, then, want),
    );
    return;
  }
  c.act = 'walk';
  c.pose = 'stand';
  c.go = { x, y, run, then };
}

export function leap(c, x, y, h, then, sc) {
  c.act = 'jump';
  c.pose = 'stand';
  c.go = null;
  const s0 = catScale(c);
  c.j = {
    x0: c.x,
    y0: c.y,
    x,
    y,
    h,
    p: 0,
    d: clamp(Math.hypot(x - c.x, y - c.y) / 520, 0.32, 0.7),
    then,
    s0,
    s1: sc || ACTOR_SCALE,
    sy: Math.max(c.ssy || 0, sc ? 0 : y),
  };
  if (Math.abs(x - c.x) > 4) c.dir = x > c.x ? 1 : -1;
}

export const catScale = (c) => (c.j ? lerp(c.j.s0, c.j.s1, c.j.p) : c.sp ? c.sp.sc : ACTOR_SCALE);

export function hopTo(c, s, then) {
  c.want = s;
  leap(
    c,
    s.x,
    s.y,
    50,
    () => {
      c.sp = s;
      c.want = null;
      if (then) then();
      else rest(c);
    },
    s.sc,
  );
  c.j.sy = Math.max(c.j.sy, s.sy);
}

export const goToSeat = (c, s, then, run) =>
  walk(
    c,
    s.fx,
    s.fy,
    run,
    () => {
      if (cats.some((o) => o != c && o.sp == s)) rest(c, 'sit');
      else hopTo(c, s, then);
    },
    s,
  );

function roam(c) {
  if (calm) {
    rest(c);
    return;
  }
  if (c.stray) {
    walk(c, roomW * 0.06 + rand(roomW * 0.22), lerp(floorTop(), floorBottom(), rand(0.7)), false, () =>
      rest(c, 'sit', rand(8, 4)),
    );
    return;
  }
  const r = rand(),
    gs = guests.filter((g) => g.st == 'sip');
  if (gs.length && rand() < 0.22) {
    const g = pick(gs);
    walk(c, g.x + pick([-1, 1]) * rand(150, 115), g.y + rand(60, 20), false, () => rest(c, 'sit', 8));
    return;
  }
  if (r < 0.36) {
    const o = seats.filter((s) => !s.hid && !isTaken(s));
    if (o.length) {
      goToSeat(c, pick(o));
      return;
    }
  }
  if (r < 0.46 && !c.sp) {
    rest(c, 'roll', rand(4, 7));
    return;
  }
  let b = [c.x, c.y],
    bd = -1;
  for (let i = 0; i < 7; i++) {
    const x = rand(roomW - 70, 70),
      y = rand(floorBottom(), floorTop()),
      d = Math.min(...cats.map((o) => (o == c ? 900 : Math.hypot(o.x - x, (o.y - y) * 1.6))));
    if (d > bd) {
      bd = d;
      b = [x, y];
    }
  }
  walk(c, b[0], b[1], rand() < 0.15, () => rest(c));
}

export function addLove(c, v) {
  if (c.stray) return;
  const s = catSave(c),
    a = hearts(c);
  s.love = clamp(s.love + v, 0, 100);
  const b = hearts(c);
  saveGame();
  if (b > a) {
    const u = ACCESSORIES.find((x) => x[2] == b);
    say(`${nameOf(c)}更喜歡你了（${b} 顆心）${u ? `，可以戴${u[1]}了` : ''}`);
    for (let i = 0; i < 9; i++) addHeart(c);
    tone(660, 660, 0.12, 'triangle', 0.1);
    tone(880, 880, 0.2, 'triangle', 0.1, 0.12);
  }
}

export const talk = (c, a) => {
  bubble(c, pick(a));
  meow(c);
};

export function catAt(x, y) {
  return cats
    .filter((c) => {
      if (!c.key && !c.im) return false;
      const s = catScale(c),
        a = ((x - c.x) / s) * 1,
        b = (y - c.y + c.z) / s,
        [w, h] = { stand: [66, 138], sit: [48, 160], loaf: [74, 112], sleep: [74, 92], roll: [88, 84], hang: [50, 0] }[
          c.pose
        ];
      return Math.abs(a) < w && b > -h && b < 10;
    })
    .sort((a, b) => b.ssy - a.ssy)[0];
}

export function petCat(c, d, y) {
  if (c.stray) {
    scareStray(c);
    return;
  }
  if (!isFree(c)) return;
  if (c.act == 'walk') {
    c.go = null;
    c.want = null;
    c.act = 'rest';
    c.pose = 'sit';
  }
  if (c.pose == 'sleep' && c.pet > 200) c.pose = 'loaf';
  c.t = Math.max(c.t, 3);
  c.groom = false;
  const old = c.pet;
  c.pet += d;
  c.petT = 0.6;
  c.happy = 0.7;
  purrFor(0.35);
  const w = c.fav == 'hand' ? 1.5 : 1;
  if (((old / 70) | 0) != ((c.pet / 70) | 0)) {
    addHeart(c);
    addLove(c, 0.9 * w);
  }
  if ((c.pose == 'roll' && c.shy && c.pet > 260) || (c.shy && c.pet > 1500)) {
    c.pet = 0;
    c.happy = 0;
    talk(c, ['夠了喔', '哼，下班']);
    addParticle(line('M-14,-14L-2,14M0,-16L10,12M14,-14L22,8', '#d93f2b', 4), c.x, c.y - 80, 0, -10, 0.5);
    walk(c, c.x + (c.x > roomW / 2 ? -1 : 1) * rand(240, 380), c.y + rand(-60, 60), true, () => rest(c, 'sit'));
    return;
  }
  if (old < 620 && c.pet >= 620 && !c.sp && catSave(c).love >= 20 && c.pose != 'sleep') {
    rest(c, 'roll', 9);
    bubble(c, pick(['肚肚給你摸', '翻肚']));
  } else if (old < 160 && c.pet >= 160) talk(c, ['呼嚕呼嚕', '喵～', '再摸一下', '這裡這裡']);
}

export const nearestCats = (x, y, n) =>
  cats
    .filter((c) => isFree(c) && !(c.pose == 'sleep' && rand() < 0.5))
    .map((c) => [Math.hypot(c.x - x, (c.y - y) * 1.3) * (c.k || 1), c])
    .sort((a, b) => a[0] - b[0])
    .slice(0, n)
    .map((a) => a[1]);

export function stepCat(c, dt) {
  c.cool -= dt;
  c.happy -= dt;
  c.mw -= dt;
  c.watch = (c.watch || 0) - dt;
  c.swat = (c.swat || 0) - dt;
  if ((c.petT = (c.petT || 0) - dt) < -3) c.pet = 0;
  if (c.act == 'rest') {
    if (c.petT < 0) c.t -= dt;
    if (c.t <= 0) c.sp && rand() < 0.35 ? rest(c) : roam(c);
    if (c.fav == 'wand' && c.id == 'na' && rand() < dt * 0.012) bubble(c, pick(['喵喵喵', '我跟你說', '喵！喵！']));
  }
  if (c.act == 'eat') {
    c.t -= dt;
    if (c.t <= 0) {
      c.food.dead = 1;
      if (c.stray) {
        addHeart(c);
        crunch();
        strayFed(c);
      } else {
        addLove(c, c.fav == 'fish' ? 7 : 4);
        addHeart(c);
        addHeart(c);
        c.happy = 1.6;
        talk(c, ['好吃', '還有嗎？', '嗝']);
        rest(c, 'sit', 4);
      }
    }
  }
  if (c.act == 'walk' && c.go) {
    const g = c.go,
      dx = g.x - c.x,
      dy = g.y - c.y,
      d = Math.hypot(dx, dy),
      v = (g.run ? 330 : 88) * ACTOR_SCALE,
      m = v * dt;
    if (d <= m || d < 3) {
      c.x = g.x;
      c.y = g.y;
      c.go = null;
      c.act = 'rest';
      g.then ? g.then() : rest(c);
    } else {
      c.x += (dx / d) * m;
      c.y += (dy / d) * m;
      if (Math.abs(dx) > 6) c.dir = dx > 0 ? 1 : -1;
      c.ph += m * (g.run ? 0.052 : 0.085);
    }
  }
  if (c.act == 'jump') {
    const j = c.j;
    j.p = Math.min(1, j.p + dt / j.d);
    c.x = lerp(j.x0, j.x, j.p);
    c.y = lerp(j.y0, j.y, j.p);
    c.z = Math.sin(j.p * Math.PI) * j.h;
    if (j.p >= 1) {
      c.z = 0;
      c.j = null;
      c.act = 'rest';
      c.sq = 0.18;
      j.then ? j.then() : rest(c);
    }
  }
  if (c.act == 'held') {
    c.x = pointer.x;
    c.y = pointer.y;
  }
  c.sq = Math.max(0, (c.sq || 0) - dt);
}

/* 開店時每隻貓在固定的位置 */
export function seatCats() {
  const seat = { hu: 't2', yi: 't0', la: 'c0', mi: 'c1', xu: 'w1', ke: 'box', mm: 'w2' };
  const o = cats.filter((c) => !seat[c.id]);
  const at =
    roomW > 1130
      ? [
          [0.5, 0.62],
          [0.41, 0.3],
          [0.13, 0.72],
          [0.62, 0.86],
          [0.5, 0.98],
        ]
      : [
          [0.5, 0.5],
          [0.24, 0.12],
          [0.14, 0.52],
          [0.62, 0.72],
          [0.58, 0.98],
        ];
  cats.forEach((c, ci) => {
    const s = seats.find((s) => s.id == seat[c.id]);
    if (s) {
      c.sp = s;
      c.x = s.x;
      c.y = s.y;
      rest(c, s.pose == 'any' ? { mm: 'loaf', la: 'sleep', mi: 'loaf' }[c.id] || 'sit' : s.pose, rand(8, 20));
    } else {
      const [a, b] = at[o.indexOf(c)] || [0.15 + ((ci * 0.23) % 0.7), 0.2 + ((ci * 0.37) % 0.7)];
      c.x = a * roomW;
      c.y = lerp(floorTop(), floorBottom(), b);
      rest(c, { na: 'roll' }[c.id] || 'sit', rand(4, 12));
      c.groom = false;
    }
  });
}

export function createCats() {
  for (const c of CATS) {
    catSave(c);
    c.el = addGroup('', actorLayer, 'cat');
    c.rig = document.createElementNS(SVG_NS, 'g');
    c.rig.innerHTML = thickOutline(bodySVG(c));
    c.el.dataset.id = c.id;
    c.q = {
      hd: c.rig.querySelector('.hd'),
      tl: [...c.rig.querySelectorAll('.tl path')],
      lg: [...c.rig.querySelectorAll('.lg')],
      ps: [...c.rig.querySelectorAll('.p')],
      eo: c.rig.querySelector('.eo'),
      ec: c.rig.querySelector('.ec'),
      es: c.rig.querySelector('.es'),
      pu: [...c.rig.querySelectorAll('.pu')],
      mo: c.rig.querySelector('.mo'),
      mw: c.rig.querySelector('.mw'),
      gp: c.rig.querySelector('.gp'),
      tg: c.rig.querySelector('.tl'),
    };
    const sh = document.createElementNS(SVG_NS, 'ellipse');
    sh.setAttribute('fill', 'var(--shadow)');
    c.rig.prepend(sh);
    c.q.sh = sh;
    Object.assign(c, {
      x: 0,
      y: 0,
      z: 0,
      dir: rand() < 0.5 ? 1 : -1,
      act: 'rest',
      pose: 'sit',
      t: rand(1, 7),
      ph: rand(9),
      bl: rand(1, 5),
      happy: 0,
      cool: 0,
      pet: 0,
      mw: 0,
      ax: 0,
    });
    wearAccessory(c.rig, c);
    if (c.wild && !shop.cats.includes(c.id)) c.el.remove();
    else cats.push(c);
  }
}
