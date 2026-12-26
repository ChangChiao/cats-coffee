/* 換上另一份存檔（來自檔案或資料庫） */
import { actorLayer } from '../core/dom.js';
import { floorBottom, floorTop, roomW } from '../core/room.js';
import { lerp, rand } from '../core/util.js';
import { CATS } from '../data/cats.js';
import { cleanSave } from '../data/save-format.js';
import { catSave, renderCoins, replaceGame, shop } from '../game.js';
import { wearAccessory } from './cat-art.js';
import { cats, rest } from './cats.js';
import { clearGuests } from './guests.js';
import { stopFight } from './relations.js';
import { applyDecor, buildScene } from './scene.js';

export function applySave(d) {
  try {
    const { shop: g, cats: s } = cleanSave(d);
    replaceGame(g, s);
    try {
      localStorage.setItem('meow-cafe-shop', JSON.stringify(g));
      localStorage.setItem('meow-cafe', JSON.stringify(s));
    } catch {}
    clearGuests();
    stopFight();
    for (const c of CATS) {
      c.stray = 0;
      catSave(c);
      wearAccessory(c.rig, c);
      c.key = '';
      const on = !c.wild || shop.cats.includes(c.id),
        i = cats.indexOf(c);
      if (on && i < 0) {
        cats.push(c);
        c.x = roomW * rand(0.8, 0.2);
        c.y = lerp(floorTop(), floorBottom(), rand());
        actorLayer.append(c.el);
        rest(c);
      }
      if (!on && i >= 0) {
        cats.splice(i, 1);
        c.el.remove();
      }
    }
    renderCoins();
    applyDecor();
    buildScene();
    return true;
  } catch (e) {
    console.error('adopt', e);
    return false;
  }
}
