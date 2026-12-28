/* 畫面下方的一行訊息 */
import { $ } from '../core/dom.js';

let toastTimer;

export const say = (t) => {
  const e = $('toast');
  e.textContent = t;
  e.style.opacity = 1;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => (e.style.opacity = 0), 4200);
};
