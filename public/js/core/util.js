/* 沒有相依的小工具 */
export const rand = (a = 1, b = 0) => b + Math.random() * (a - b);
export const pick = (a) => a[(Math.random() * a.length) | 0];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export const lerp = (a, b, t) => a + (b - a) * t;

export const today = () => {
  const d = new Date();
  return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
};

export const esc = (s) => s.replace(/[&<>"']/g, (m) => `&#${m.charCodeAt(0)};`);
