/* 玩家桌上的飲料，和想把它推下去的貓 */
import { clink, tone } from '../core/audio.js';
import { actorLayer, addGroup, calm, onActivate } from '../core/dom.js';
import { ellipse, rect } from '../core/svg.js';
import { pick, rand } from '../core/util.js';
import { cupSVG, MENU } from '../data/menu.js';
import { mode } from '../ui/mode.js';
import { say } from '../ui/toast.js';
import { cats, goToSeat, isFree, isTaken, rest } from './cats.js';
import { addParticle, bubble } from './effects.js';
import { table } from './furniture.js';
import { bake, seats } from './scene.js';

export function replaceCup() {
  if (!cup) return;
  cup.el.remove();
  actorLayer.append(cup.el);
  cup.sy = table.y + 2;
  drawCup();
}

export let cup = null;

export function drawCup() {
  cup.el.setAttribute('transform', `translate(${cup.x ?? table.cx},${cup.y ?? table.cy}) rotate(${cup.r || 0})`);
  cup.el.innerHTML = cupSVG(cup.m, cup.left) + rect(-44, -74, 88, 84, 'transparent');
  if (!cup.fall) bake({ el: cup.el, src: cup.el.innerHTML, raw: 1 });
}

export function serveDrink(id) {
  const m = MENU.find((a) => a[0] == id);
  if (cup) cup.el.remove();
  cup = { m, left: 3, t: rand(14, 22), sy: table.y + 2, el: addGroup('', actorLayer) };
  cup.el.setAttribute('role', 'button');
  cup.el.setAttribute('tabindex', '0');
  cup.el.setAttribute('aria-label', m[1]);
  drawCup();
  clink();
  say(`${m[1]}來了。點一下就能享用，記得顧好它`);
  onActivate(cup.el, () => {
    if (!cup || cup.fall || !cup.left) return;
    cup.left--;
    cup.t = rand(12, 20);
    tone(300, 180, 0.15, 'sine', 0.12);
    drawCup();
    if (!cup.left) {
      say(`${m[1]}享用完畢`);
      const o = cup;
      setTimeout(() => {
        if (cup == o) {
          o.el.remove();
          cup = null;
        }
      }, 1800);
    } else say(['剩最後一口', '還有大半，慢慢來'][cup.left - 1]);
  });
}

function pushCup() {
  if (mode != 'play') return;
  const o = cats.filter((c) => c.bad && !c.stray && isFree(c)),
    c = pick(o.length ? o : cats.filter((c) => isFree(c) && !c.stray)),
    s = seats.find((s) => s.id == 'tab');
  if (!c || isTaken(s)) return;
  const u = cup;
  goToSeat(c, s, () => {
    rest(c, 'sit', 9);
    c.dir = 1;
    bubble(c, '盯…');
    setTimeout(() => {
      if (cup != u || c.sp?.id != 'tab') return;
      bubble(c, '推');
      u.fall = { vx: 120, vy: -120 };
      c.swat = 0.5;
    }, 1700);
  });
}

export function stepCup(dt) {
  if (cup) {
    if (cup.fall) {
      cup.x ??= table.cx;
      cup.y ??= table.cy;
      cup.r = (cup.r || 0) + dt * 320;
      cup.fall.vy += 900 * dt;
      cup.x += cup.fall.vx * dt;
      cup.y += cup.fall.vy * dt;
      drawCup();
      if (cup.y > table.y + 8) {
        clink();
        const u = cup;
        cup = null;
        u.el.remove();
        const s = table.s;
        addParticle(
          ellipse(0, 0, 56 * s, 14 * s, u.m[3] || '#ffd66b') + ellipse(-60 * s, -4, 9 * s, 4 * s, u.m[3] || '#ffd66b'),
          u.x,
          u.y + 4,
          0,
          0,
          4,
        );
        for (let i = 0; i < 7; i++)
          addParticle(
            `<path d="M-7,-5L6,-7L4,6Z" fill="#fff" stroke="#c9b5b0" stroke-width="1.500"/>`,
            u.x,
            u.y,
            rand(-130, 130),
            rand(-190, -60),
            0.7,
            600,
          );
        say(`${u.m[1]}被貓推下桌了。貓看起來毫無悔意，再點一份吧`);
      }
    } else if (cup.left && !calm && (cup.t -= dt) < 0) {
      cup.t = 16;
      pushCup();
    }
  }
}
