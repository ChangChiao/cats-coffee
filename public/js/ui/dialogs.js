/* 視窗共用的關閉行為、菜單 */
import { $ } from '../core/dom.js';
import { pixelate } from '../core/raster.js';
import { drinkSVG, MENU } from '../data/menu.js';
import { serveDrink } from '../world/drinks.js';

export function openMenu() {
  $('dMenu').showModal();
}

export function initDialogs() {
  $('menu').innerHTML = MENU.map(
    (m) => `<button data-m="${m[0]}">${drinkSVG(m)}<b>${m[1]}</b><span>${m[2]}</span></button>`,
  ).join('');
  document.querySelectorAll('#menu svg').forEach((e) => pixelate(e, 48));
  $('bMenu').onclick = openMenu;
  $('menu').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (b) {
      $('dMenu').close();
      serveDrink(b.dataset.m);
    }
  });
  document.querySelectorAll('dialog').forEach((d) =>
    d.addEventListener('click', (e) => {
      if (e.target == d || e.target.closest('[data-x]')) d.close();
    }),
  );
}
