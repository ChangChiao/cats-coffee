/* 節日擺飾和每日禮物 */
import { onActivate } from '../core/dom.js';
import { horizon, roomW } from '../core/room.js';
import { box, shadow } from '../core/svg.js';
import { rand, today } from '../core/util.js';
import { HOLIDAYS, holidayToday } from '../data/holidays.js';
import { addCoins, shop } from '../game.js';
import { say } from '../ui/toast.js';
import { addProp, removeProps } from './scene.js';

const holidayKey = () => (HOLIDAYS[shop.hol] ? shop.hol : holidayToday());

export function garlandSVG() {
  const o = HOLIDAYS[holidayKey()];
  if (!o.b) return '';
  let s = '';
  const seg = 150,
    n = Math.ceil(roomW / seg);
  for (let i = 0; i < n; i++) {
    const a = i * seg;
    s += `<path d="M${a},4Q${a + seg / 2},34 ${a + seg},4" fill="none" stroke="#23203f" stroke-width="4"/>`;
    [0.22, 0.5, 0.78].forEach((t, j) => (s += o.b(a + seg * t, 4 + 60 * t * (1 - t), o.c[(i * 3 + j) % o.c.length])));
  }
  return s;
}

export function placeHolidayProps(wide) {
  removeProps((p) => p.hol);
  const k = holidayKey(),
    o = HOLIDAYS[k];
  if (!o.d) return;
  const x = wide ? roomW * 0.4 - 46 : roomW * 0.47,
    y = horizon + (wide ? 56 : 44),
    got = shop.gift == today();
  addProp(y, `<g transform="translate(${x},${y}) scale(${wide ? 1 : 0.9})">${o.d()}</g>`, { hol: 1 });
  if (!got) {
    const p = addProp(
      y + 3,
      `<g transform="translate(${x + 58},${y + 8})">${shadow(28, 7)}${box(-24, -36, 48, 36, '#7b5fb5')}${box(-28, -44, 56, 12, '#9a7fd0')}${box(-5, -44, 10, 44, '#f2c14e')}<path d="M0,-44Q-22,-64 -20,-46ZM0,-44Q22,-64 20,-46Z" fill="#f2c14e"/></g>`,
      { hol: 1 },
    );
    p.el.setAttribute('role', 'button');
    p.el.setAttribute('tabindex', '0');
    p.el.setAttribute('aria-label', '打開今天的' + o.gift);
    onActivate(p.el, () => {
      if (shop.gift == today()) return;
      shop.gift = today();
      const v = 30 + (rand(31) | 0);
      addCoins(v, x + 58, y - 60);
      say(`今天的${o.gift}打開了，裡面有 ${v} 枚金幣`);
      removeProps((q) => q == p);
    });
  }
}
