/* 節日佈置與日期 */
import { box, ellipse, HEART_PATH, shadow } from '../core/svg.js';

export const HOLIDAYS = {
  none: { n: '不佈置' },
  xmas: {
    n: '聖誕節',
    c: ['#e4433f', '#f2c14e', '#4aa352', '#6cc9f2'],
    b: (x, y, c) => `<circle cx="${x}" cy="${y + 12}" r="9" fill="${c}"/>`,
    gift: '聖誕禮物',
    d: () =>
      shadow(74, 15) +
      box(-10, -34, 20, 32, 'var(--wood2)') +
      [
        [-34, 72, 62],
        [-86, 60, 62],
        [-134, 46, 58],
      ]
        .map(
          ([y, w, h], i) =>
            `<path d="M${-w},${y}L0,${y - h - 14}L${w},${y}Q${w / 2},${y + 12} 0,${y + 4}T${-w},${y}Z" fill="${i % 2 ? '#3f9450' : '#2f7d45'}"/>`,
        )
        .join('') +
      [
        [-40, -44, 0],
        [4, -52, 1],
        [38, -42, 3],
        [-24, -92, 1],
        [24, -98, 0],
        [-6, -142, 3],
        [14, -134, 1],
      ]
        .map((a) => `<circle cx="${a[0]}" cy="${a[1]}" r="8" fill="${['#e4433f', '#f2c14e', '', '#6cc9f2'][a[2]]}"/>`)
        .join('') +
      '<path d="M0,-232L7,-214L26,-213L11,-201L17,-183L0,-193L-17,-183L-11,-201L-26,-213L-7,-214Z" fill="#f2c14e"/>',
  },
  ny: {
    n: '新年',
    c: ['#e4433f', '#e4433f'],
    b: (x, y) =>
      `<path d="M${x},${y}V${y + 8}" stroke="#23203f" stroke-width="3"/>${ellipse(x, y + 26, 17, 16, '#e4433f')}${box(x - 8, y + 8, 16, 5, '#f2c14e')}${box(x - 8, y + 40, 16, 5, '#f2c14e')}`,
    gift: '紅包',
    d: () =>
      shadow(54) +
      '<path d="M-34,-48H34L26,0H-26Z" fill="#e4433f"/>' +
      box(-38, -56, 76, 12, '#f2c14e') +
      '<path d="M-56,-70Q-60,-150 0,-166Q60,-150 56,-70Q0,-50 -56,-70Z" fill="#3f9450"/>' +
      [
        [-34, -84],
        [-8, -76],
        [24, -86],
        [-24, -116],
        [8, -112],
        [36, -118],
        [-6, -146],
        [18, -142],
      ]
        .map((a) => `<circle cx="${a[0]}" cy="${a[1]}" r="9" fill="#f28a3a"/>`)
        .join(''),
  },
  heart: {
    n: '情人節',
    c: ['#e76f8a', '#e4433f', '#fff6dc'],
    b: (x, y, c) => `<path d="${HEART_PATH}" transform="translate(${x},${y + 16}) scale(1.2)" fill="${c}"/>`,
    gift: '巧克力',
    d: () =>
      shadow(46) +
      box(-4, -90, 8, 40, '#4aa352') +
      '<path d="M-30,-54H30L22,0H-22Z" fill="#fff6dc"/>' +
      box(-28, -36, 56, 10, '#e4433f') +
      [
        [-24, -92],
        [22, -94],
        [0, -116],
        [-34, -120],
        [34, -124],
        [0, -146],
      ]
        .map(
          (a) =>
            `<circle cx="${a[0]}" cy="${a[1]}" r="16" fill="#e4433f"/><circle cx="${a[0]}" cy="${a[1]}" r="6" fill="#a8283a"/>`,
        )
        .join(''),
  },
  moon: {
    n: '中秋節',
    c: ['#f2c14e', '#f28a3a'],
    b: (x, y, c) => `<path d="M${x},${y}V${y + 8}" stroke="#23203f" stroke-width="3"/>${ellipse(x, y + 22, 14, 14, c)}`,
    gift: '月餅',
    d: () =>
      shadow(60) +
      box(-50, -46, 100, 46, 'var(--wood)') +
      box(-58, -54, 116, 12, 'var(--wood3)') +
      [
        [-26, 0],
        [26, 0],
        [0, -20],
      ]
        .map((a) => `${ellipse(a[0], -66 + a[1], 25, 12, '#c4793a')}${ellipse(a[0], -71 + a[1], 25, 10, '#e8a860')}`)
        .join('') +
      `<circle cx="0" cy="-136" r="34" fill="#fff0b0"/><path d="M-8,-128V-150M4,-128V-150" stroke="#f2c14e" stroke-width="7"/>${ellipse(-2, -126, 15, 11, '#f2c14e')}`,
  },
  hallo: {
    n: '萬聖節',
    c: ['#f28a3a', '#7b5fb5'],
    b: (x, y, c) => `<path d="M${x - 13},${y + 2}H${x + 13}L${x},${y + 28}Z" fill="${c}"/>`,
    gift: '糖果',
    d: () =>
      shadow(62) +
      ellipse(0, -42, 60, 44, '#f28a3a') +
      ellipse(0, -42, 28, 44, '#f7a659') +
      box(-6, -100, 12, 20, '#4aa352') +
      '<path d="M-34,-52L-16,-52L-25,-68ZM34,-52L16,-52L25,-68ZM-36,-34L-24,-28L-14,-34L0,-26L14,-34L24,-28L36,-34Q24,-10 0,-10T-36,-34Z" fill="#23203f"/>',
  },
};

const monthDay = (m, d) => m * 100 + d;

export function holidayToday() {
  const n = new Date(),
    y = n.getFullYear(),
    d = monthDay(n.getMonth() + 1, n.getDate()),
    near = (s, a, b) => {
      if (!s) return false;
      const t = (new Date(y, n.getMonth(), n.getDate()) - new Date(y, s[0] - 1, s[1])) / 864e5;
      return t >= a - 0.1 && t <= b + 0.1;
    };
  if (d >= 1201 && d <= 1231) return 'xmas';
  if (d <= 103 || near({ 2027: [2, 6], 2028: [1, 26], 2029: [2, 13], 2030: [2, 3] }[y], -3, 14)) return 'ny';
  if (d >= 210 && d <= 214) return 'heart';
  if (near({ 2027: [9, 15], 2028: [10, 3], 2029: [9, 22], 2030: [9, 12] }[y], -5, 1)) return 'moon';
  if (d >= 1024 && d <= 1031) return 'hallo';
  return 'none';
}
