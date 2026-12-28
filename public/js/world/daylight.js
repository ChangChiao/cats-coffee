/* 日夜。預設跟著系統，點燈可以切換 */
import { $ } from '../core/dom.js';
import { applyColors, OUTLINE } from '../core/theme.js';
import { built, paintBackdrop } from './scene.js';

export const artCss = () => OUTLINE + nightCss();
export let isNight = false;
export const nightCss = () => (isNight ? '.sun,.gl{display:none}' : '.moon,.gl{display:none}');

export const setNight = (v) => {
  isNight = v;
  applyColors(v);
  if (built) paintBackdrop();
  document.documentElement.classList.toggle('night', v);
  $('nst').textContent = nightCss();
};

const prefersDark = matchMedia('(prefers-color-scheme:dark)');

const followSystem = () => {
  setNight(prefersDark.matches);
};

export function initDaylight() {
  followSystem();
  prefersDark.addEventListener('change', followSystem);
}
