/* 遊戲存檔的唯一來源：shop 是店，catSaves 是貓 */
import { loggedOut, markDirty } from './cloud.js';
import { tone } from './core/audio.js';
import { $ } from './core/dom.js';
import { scale } from './core/room.js';
import { COIN_SVG } from './core/svg.js';
import { LEVELS, newShop } from './data/save-format.js';
import { addParticle } from './world/effects.js';

export let catSaves = {};

try {
  catSaves = JSON.parse(localStorage.getItem('meow-cafe') || '{}') || {};
} catch {}

export const catSave = (c) => (catSaves[c.id] ??= { love: 0, name: '', acc: 'none' });
export const nameOf = (c) => catSave(c).name || c.n;
export const hearts = (c) => Math.min(5, Math.floor(catSave(c).love / 20));
export let shop = newShop();

export function replaceGame(shopData, catData) {
  shop = shopData;
  catSaves = catData;
}

try {
  const g = JSON.parse(localStorage.getItem('meow-cafe-shop') || 'null');
  if (g && g.v) shop = { ...newShop(), ...g };
} catch {}

export const level = () => LEVELS[shop.lv];

export function saveGame() {
  if (loggedOut) return;
  shop.at = Date.now();
  try {
    localStorage.setItem('meow-cafe-shop', JSON.stringify(shop));
    localStorage.setItem('meow-cafe', JSON.stringify(catSaves));
  } catch {}
  markDirty();
}

export const addCoins = (n, x, y) => {
  shop.coins += n;
  saveGame();
  renderCoins();
  if (n > 0) {
    tone(990, 990, 0.07, 'square', 0.04);
    tone(1320, 1320, 0.16, 'square', 0.04, 0.07);
    if (x != null)
      addParticle(
        `<text text-anchor="middle" font-size="${20 / scale}" fill="#f2c14e" stroke="#23203f" stroke-width="6" paint-order="stroke">+${n}</text>`,
        x,
        y,
        0,
        -46,
        1.5,
      );
  }
};

export const renderCoins = () => {
  $('coins').innerHTML = COIN_SVG + shop.coins;
};
