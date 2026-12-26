/* 飲料和它們的圖 */
import { ellipse, HEART_PATH, line } from '../core/svg.js';
import { HEAD_PATHS } from './cat-shapes.js';

export const MENU = [
  ['latte', '貓臉拿鐵', '拉花是店貓的臉', '#c98d5b', '#fff3e0'],
  ['matcha', '抹茶歐蕾', '苦一點，甜一點', '#8fb35c', '#f7fbe6'],
  ['cocoa', '熱可可', '浮著肉球棉花糖', '#7b4a35', '#ffe3dc'],
  ['pudding', '肉球布丁', '會晃，請小心貓'],
];

export const drinkSVG = (m) =>
  m[0] == 'pudding'
    ? `<svg viewBox="0 0 130 110">${ellipse(65, 92, 56, 13, '#fff', 'stroke="#d9c7c0" stroke-width="2"')}<path d="M34,40H96L108,86Q65,102 22,86Z" fill="#ffd66b"/><path d="M34,40H96L99,54Q88,64 80,54T62,56T44,56T31,53Z" fill="#8a4a22"/>${ellipse(65, 40, 31, 8, '#a65c2e')}<g fill="#ffe3dc">${ellipse(65, 42, 8, 4, '#ffe3dc')}${ellipse(54, 37, 3.5, 2, '#ffe3dc')}${ellipse(62, 34.5, 3.5, 2, '#ffe3dc')}${ellipse(70, 34.5, 3.5, 2, '#ffe3dc')}${ellipse(77, 37, 3.5, 2, '#ffe3dc')}</g></svg>`
    : `<svg viewBox="0 0 130 110">${ellipse(65, 57, 54, 50, '#fff', 'stroke="#d9c7c0" stroke-width="2"')}<path d="M106,40Q128,36 126,54T104,66" fill="none" stroke="#fff" stroke-width="9"/><circle cx="65" cy="55" r="40" fill="#fff" stroke="#d9c7c0" stroke-width="2"/><circle cx="65" cy="55" r="35" fill="${m[3]}"/>${
        m[0] == 'cocoa'
          ? `<g fill="${m[4]}">${ellipse(65, 64, 14, 11, m[4])}${[
              [45, 51],
              [57, 41],
              [73, 41],
              [85, 51],
            ]
              .map((p) => ellipse(p[0], p[1], 6, 7, m[4]))
              .join('')}</g>`
          : `<g transform="translate(65,60) scale(.56)"><path d="${HEAD_PATHS}" fill="${m[4]}"/>${line('M-27,4Q-19,-7 -11,4M11,4Q19,-7 27,4M-9,18Q-4,25 0,17Q4,25 9,18', m[3], 4)}${m[0] == 'matcha' ? ellipse(-28, 16, 6, 4, m[3], 'opacity=".5"') + ellipse(28, 16, 6, 4, m[3], 'opacity=".5"') : ''}</g>`
      }</svg>`;

export const cupSVG = (m, left) => {
  const l = left / 3;
  return m[0] == 'pudding'
    ? `${ellipse(0, 0, 38, 9, '#fff', 'stroke="#c9b5b0" stroke-width="2"')}${l > 0 ? `<g transform="translate(0,-2) scale(${0.5 + l * 0.5})"><path d="M-18,-34H18L25,-2Q0,6 -25,-2Z" fill="#ffd66b" stroke="#c08a2c" stroke-width="2"/><path d="M-18,-34H18L20,-25Q12,-18 6,-25T-8,-24T-20,-25Z" fill="#8a4a22"/></g>` : ''}`
    : `${ellipse(0, 0, 38, 9, '#fff', 'stroke="#c9b5b0" stroke-width="2"')}<path d="M22,-30Q42,-32 38,-18T18,-10" fill="none" stroke="#c9b5b0" stroke-width="8"/><path d="M22,-30Q42,-32 38,-18T18,-10" fill="none" stroke="#fff" stroke-width="4.500"/><path d="M-26,-38Q-24,-2 0,-2T26,-38Z" fill="#fff" stroke="#c9b5b0" stroke-width="2"/>${ellipse(0, -38, 26, 9, '#fff', 'stroke="#c9b5b0" stroke-width="2"')}${l > 0 ? ellipse(0, -37, 21, 6.5, m[3]) + ellipse(0, -37, 10, 3.2, m[4]) : ''}<path d="${HEART_PATH}" transform="translate(0,-17)" fill="#e8472e"/>${l > 0 ? '<path d="M-8,-52Q-14,-60 -8,-68M7,-52Q1,-60 7,-68" fill="none" stroke="#fff" stroke-width="3.500" stroke-linecap="round" opacity=".7"/>' : ''}`;
};

export const PRICES = { latte: 12, matcha: 14, cocoa: 13, pudding: 16 };
