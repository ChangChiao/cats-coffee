/* 下方的互動工具列 */
import { $, stage } from '../core/dom.js';
import { pixelate } from '../core/raster.js';
import { TOOLS } from '../data/cats.js';
import { say } from './toast.js';
import { setTool, tool } from '../world/pointer.js';

const TOOL_ICONS = {
  hand: '<path d="M12,22V12Q12,8 15,8T18,12V7Q18,3 21,3T24,7V12Q24,8 27,8T30,12V16Q30,13 33,13T36,17V26Q36,37 25,37Q17,37 13,30L7,22Q5,18 8,17T12,22Z" fill="#ffd9c4" stroke="#8d4a3a" stroke-width="2" stroke-linejoin="round"/>',
  hug: '<path d="M22,35C2,22 6,6 15,7Q20,8 22,13Q24,8 29,7C38,6 42,22 22,35Z" fill="#f08fb0" stroke="#8f3358" stroke-width="2"/><path d="M14,20Q17,16 20,20M24,20Q27,16 30,20M19,24Q22,28 25,24" fill="none" stroke="#8f3358" stroke-width="2" stroke-linecap="round"/>',
  wand: '<path d="M38,36L13,9" stroke="#8a5a2c" stroke-width="4" stroke-linecap="round"/><path d="M13,9Q2,14 5,29Q12,23 13,9Z" fill="#ffd66b" stroke="#a8741a" stroke-width="1.500"/><path d="M13,9Q24,16 20,31Q13,24 13,9Z" fill="#3b74bd" stroke="#1c3f70" stroke-width="1.500"/><path d="M13,9Q7,22 13,35Q18,22 13,9Z" fill="#f2694f" stroke="#8d1f12" stroke-width="1.500"/>',
  fish: '<path d="M4,20Q16,6 31,18L41,10Q38,20 41,30L31,22Q16,34 4,20Z" fill="#a9bccb" stroke="#44576a" stroke-width="2" stroke-linejoin="round"/><circle cx="12" cy="18" r="2" fill="#22303c"/><path d="M19,13Q22,20 19,27M25,15Q27,20 25,25" fill="none" stroke="#44576a" stroke-width="1.800"/>',
  yarn: '<circle cx="21" cy="19" r="15" fill="#ffd66b" stroke="#a8741a" stroke-width="2"/><path d="M8,13Q21,24 34,13M7,21Q21,32 35,21M14,6Q24,18 15,32M23,4Q34,18 25,33" fill="none" stroke="#c78f27" stroke-width="2"/><path d="M32,30Q36,38 42,34" fill="none" stroke="#a8741a" stroke-width="2.500" stroke-linecap="round"/>',
};

export function initToolbar() {
  $('tools').innerHTML = Object.entries(TOOLS)
    .map(
      ([k, v]) =>
        `<button id="t-${k}" data-t="${k}" aria-pressed="${k == tool}"><svg viewBox="0 0 44 40" aria-hidden="true">${TOOL_ICONS[k]}</svg>${v[0]}</button>`,
    )
    .join('');
  document.querySelectorAll('#tools svg').forEach((e) => pixelate(e, 22));
  $('tools').addEventListener('click', (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    setTool(b.dataset.t);
    stage.setAttribute('class', 't-' + tool);
    document.querySelectorAll('#tools button').forEach((x) => x.setAttribute('aria-pressed', x == b));
    say(TOOLS[tool][1]);
  });
}
