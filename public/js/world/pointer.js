/* 滑鼠和觸控：摸、抱、逗貓棒、丟東西 */
import { getAudio, tone } from '../core/audio.js';
import { addGroup, fxLayer, stage } from '../core/dom.js';
import { ACTOR_SCALE, HELD_SCALE, floorBottom, floorTop, roomH, roomW, scale } from '../core/room.js';
import { clamp, lerp, pick, rand } from '../core/util.js';
import { renderFrame, viewfinder } from '../ui/album.js';
import { decorateDown, decorateMove, decorateUp } from '../ui/decorate.js';
import { mode } from '../ui/mode.js';
import { addLove, catAt, cats, hopTo, leap, nearestCats, petCat, rest, talk, walk } from './cats.js';
import { addHeart, bubble } from './effects.js';
import { guestAt, openBrew } from './guests.js';
import { addYarn, bakeItem, dropFish } from './items.js';
import { seats } from './scene.js';
import { scareStray } from './strays.js';

export let tool = 'hand';
export const setTool = (name) => (tool = name);
export let pointer = { x: 0, y: 0, on: false, dn: false };
let heldCat = null;

const pointerPos = (e) => {
  const r = stage.getBoundingClientRect();
  return [(e.clientX - r.left) / scale, (e.clientY - r.top) / scale];
};

export let heldYarn = null;
let wandEl = null;

const onPointerUp = (e) => {
  if (!pointer.dn) return;
  pointer.dn = false;
  stage.classList.remove('dn');
  if (e.pointerType != 'mouse') pointer.on = false;
  const old = performance.now() - (pointer.at || 0) > 90;
  if (mode == 'deco') {
    decorateUp();
    return;
  }
  if (heldCat) {
    const c = heldCat;
    heldCat = null;
    c.y += 110 * HELD_SCALE;
    const near = seats
      .filter((s) => !s.hid && !cats.some((o) => o.sp == s))
      .map((s) => [Math.hypot(s.x - c.x, s.y - c.y), s])
      .sort((a, b) => a[0] - b[0])[0];
    c.ssy = 0;
    c.act = 'rest';
    addLove(c, c.fav == 'hug' ? 5 : 2);
    if (near && near[0] < 120) {
      hopTo(c, near[1], () => {
        rest(c, near[1].pose == 'any' ? pick(['sit', 'loaf']) : near[1].pose, 12);
        bubble(c, '這裡不錯');
      });
    } else leap(c, clamp(c.x, 64, roomW - 64), clamp(c.y, floorTop(), floorBottom()), 10, () => rest(c, 'sit'));
  }
  if (heldYarn) {
    const b = heldYarn;
    heldYarn = null;
    b.free = 1;
    b.vx = old ? rand(-120, 120) : clamp(pointer.vx, -1100, 1100);
    b.vy = old ? rand(20, 80) : clamp(pointer.vy, -800, 800);
    if (Math.hypot(b.vx, b.vy) < 60) {
      b.vx = rand() < 0.5 ? -260 : 260;
      b.vy = 60;
    }
    tone(320, 520, 0.1, 'sine', 0.08);
    for (const c of cats) c.k = c.fav == 'yarn' ? 0.5 : 1;
    b.ch = nearestCats(b.x, b.y, 3);
  }
};

export const feather = { x: 0, y: 0, vx: 0, vy: 0 };

export function stepWand(dt) {
  const on = tool == 'wand' && pointer.on && mode == 'play';
  if (!on) {
    if (wandEl) {
      wandEl.remove();
      wandEl = null;
    }
    return;
  }
  if (!wandEl) {
    wandEl = addGroup(
      '<path class="s" stroke="#8a5a2c" stroke-width="7" stroke-linecap="round"/><path class="r" fill="none" stroke="#fff" stroke-width="2.500"/><g class="f"><path d="M0,0Q-22,14 -16,46Q-2,34 0,0Z" fill="#ffd66b"/><path d="M0,0Q22,14 18,46Q3,34 0,0Z" fill="#3b74bd"/><path d="M0,0Q-11,26 1,58Q12,28 0,0Z" fill="#e8472e"/><circle r="6" fill="#ffcf4d" stroke="#a8741a" stroke-width="2"/></g>',
      fxLayer,
      'wd',
    );
    bakeItem({ el: wandEl }, '.f');
    feather.x = pointer.x;
    feather.y = pointer.y + 70;
  }
  const tx = pointer.x,
    ty = pointer.y + 64;
  for (let i = 0; i < 2; i++) {
    const h = dt / 2;
    feather.vx += ((tx - feather.x) * 70 - feather.vx * 7) * h;
    feather.vy += ((ty - feather.y) * 90 - feather.vy * 8) * h;
    feather.x += feather.vx * h;
    feather.y += feather.vy * h;
  }
  const q = (s) => wandEl.querySelector(s);
  q('.s').setAttribute('d', `M${pointer.x},${pointer.y}L${pointer.x + 110},${pointer.y + 76}`);
  q('.r').setAttribute(
    'd',
    `M${pointer.x},${pointer.y}Q${pointer.x},${(pointer.y + feather.y) / 2 + 10} ${feather.x},${feather.y}`,
  );
  q('.f').setAttribute(
    'transform',
    `translate(${feather.x},${feather.y}) rotate(${clamp(feather.vx * -0.06, -70, 70)})`,
  );
  nextLureIn -= dt;
  if (nextLureIn < 0) {
    nextLureIn = 0.35;
    for (const c of cats) c.k = c.fav == 'wand' ? 0.4 : c.act == 'chase' ? 0.8 : 1;
    let i = 0;
    for (const c of nearestCats(feather.x, feather.y + 40, 5)) {
      i++;
      if (c.cool > 0) continue;
      const s = ACTOR_SCALE,
        d = Math.hypot(c.x - feather.x, (c.y - 60 - feather.y) * 0.7);
      if (d < 130 * s && !c.sp) {
        c.cool = rand(1.1, 2.4);
        const gy = clamp(Math.max(c.y - 20, feather.y + 50), floorTop(), floorBottom());
        leap(c, clamp(feather.x, 64, roomW - 64), gy, clamp(gy - feather.y - 20, 40, 170), () => {
          addLove(c, c.fav == 'wand' ? 2.5 : 1.5);
          addHeart(c);
          if (rand() < 0.4) talk(c, ['抓到了', '再來', '喝！']);
          rest(c, 'sit', rand(1.2, 2.5));
          c.watch = 2;
        });
        tone(400, 800, 0.09, 'sine', 0.05);
      } else
        walk(c, feather.x + (i % 2 ? -1 : 1) * (25 + i * 32), feather.y + 50 + ((i * 47) % 5) * 32, true, () => {
          rest(c, 'sit', 1.2);
          c.watch = 2;
        });
    }
  }
}

let nextLureIn = 0;

export function initPointer() {
  stage.addEventListener('pointerdown', (e) => {
    if (pointer.dn || e.button) return;
    const [x, y] = pointerPos(e);
    try {
      stage.setPointerCapture(e.pointerId);
    } catch {}
    stage.classList.add('dn');
    Object.assign(pointer, { x, y, on: true, dn: true, vx: 0, vy: 0 });
    getAudio();
    if (mode == 'deco') {
      decorateDown(x, y);
      return;
    }
    if (mode == 'photo') {
      viewfinder.x = x / roomW;
      viewfinder.y = y / roomH;
      renderFrame();
      return;
    }
    {
      const g = guestAt(x, y);
      if (g) {
        pointer.dn = false;
        stage.classList.remove('dn');
        openBrew(g);
        return;
      }
    }
    const c = catAt(x, y);
    if (tool == 'hand') {
      if (c) {
        petCat(c, 36, y);
      }
    }
    if (tool == 'hug' && c && c.stray) scareStray(c);
    else if (tool == 'hug' && c && c.act != 'held') {
      heldCat = c;
      c.sp = c.want = c.go = c.j = null;
      c.act = 'held';
      c.pose = 'hang';
      talk(c, c.fav == 'hug' ? ['軟掉了', '抱緊一點'] : ['喵？', '欸欸欸', '好高']);
    }
    if (tool == 'fish') dropFish(x, y);
    if (tool == 'yarn') heldYarn = addYarn(x, Math.max(y, 20));
  });
  stage.addEventListener('pointermove', (e) => {
    const [x, y] = pointerPos(e),
      d = Math.hypot(x - pointer.x, y - pointer.y),
      now = performance.now(),
      dt = Math.max(8, now - (pointer.at || 0)) / 1000;
    if (pointer.dn) {
      pointer.vx = lerp(pointer.vx || 0, (x - pointer.x) / dt, 0.4);
      pointer.vy = lerp(pointer.vy || 0, (y - pointer.y) / dt, 0.4);
    }
    Object.assign(pointer, { x, y, on: true, at: now });
    if (mode != 'play') {
      if (pointer.dn) {
        if (mode == 'deco') decorateMove(x, y);
        else {
          viewfinder.x = x / roomW;
          viewfinder.y = y / roomH;
          renderFrame();
        }
      }
      return;
    }
    if (tool == 'hand' && pointer.dn) {
      const c = catAt(x, y);
      if (c) {
        petCat(c, Math.min(d, 60), y);
      }
    }
  });
  stage.addEventListener('pointerup', onPointerUp);
  stage.addEventListener('pointercancel', onPointerUp);
  stage.addEventListener('pointerleave', () => {
    if (!pointer.dn) pointer.on = false;
  });
}
