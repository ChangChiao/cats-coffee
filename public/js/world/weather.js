/* 窗外的天氣 */
import { audio, rainSound, soundOn } from '../core/audio.js';
import { $, calm } from '../core/dom.js';
import { pixelBox } from '../core/svg.js';
import { theme } from '../core/theme.js';
import { rand } from '../core/util.js';
import { say } from '../ui/toast.js';
import { time } from './effects.js';

let windowRect = null;
export let weather = 'sun';
let weatherLeft = 150;
let weatherLayer = null;
const WEATHER_MESSAGES = { sun: '放晴了', rain: '下雨了，貓變得懶洋洋', snow: '下雪了，貓都想窩著' };
const isColdMonth = () => [12, 1, 2].includes(new Date().getMonth() + 1);

export function setWeather(k) {
  weather = k;
  weatherLeft = rand(260, 150);
  const g = $('wx');
  g.innerHTML = '';
  weatherLayer = null;
  if (!windowRect || k == 'sun') return;
  const { x, y, w, h } = windowRect,
    u = theme.u,
    mx = x + w / 2,
    my = y + h * 0.36,
    pane = [
      [x, y, w / 2 - 5 - u, h * 0.36 - u],
      [mx + 5 + u, y, w / 2 - 5 - u, h * 0.36 - u],
      [x, my + 8 + u, w / 2 - 5 - u, h * 0.64 - 8 - u],
      [mx + 5 + u, my + 8 + u, w / 2 - 5 - u, h * 0.64 - 8 - u],
    ];
  let d = '';
  const n = k == 'rain' ? 34 : 30;
  for (let i = 0; i < n; i++) {
    const a = x + (((i * 61.8) % 100) / 100) * w,
      b = (((i * 37.7) % 100) / 100) * h;
    for (const o of [0, h])
      d +=
        k == 'rain'
          ? pixelBox(a, b + o, u, u * 4, i % 3 ? '#cfeaf7' : '#8fc4e0')
          : pixelBox(a, b + o, u * (i % 3 ? 1 : 2), u * (i % 3 ? 1 : 2), '#ffffff');
  }
  g.innerHTML = `<clipPath id="k-win">${pane.map((p) => `<rect x="${p[0]}" y="${p[1]}" width="${p[2]}" height="${p[3]}"/>`).join('')}</clipPath><g clip-path="url(#k-win)">${pixelBox(x, y, w, h, k == 'rain' ? '#2f4768' : '#dfe9f5').replace('/>', ` opacity="${k == 'rain' ? 0.5 : 0.35}"/>`)}${k == 'snow' ? pixelBox(x, y + h * 0.93, w, h * 0.07, '#ffffff') + [...Array(12)].map((_, i) => pixelBox(x + (i * w) / 12, y + h * (0.9 + 0.02 * (i % 3)), w / 12, h * 0.05, '#ffffff')).join('') : ''}<g class="dr">${d}</g></g>`;
  weatherLayer = g.querySelector('.dr');
}

export function setWindow(rect) {
  windowRect = rect;
  setWeather(weather);
}

export const nextWeather = () => {
  const o = ['sun', 'rain', 'snow'];
  setWeather(o[(o.indexOf(weather) + 1) % 3]);
  say(WEATHER_MESSAGES[weather]);
};

export function stepWeather(dt) {
  if (weatherLayer && !calm) {
    const h = windowRect.h,
      p = (time * (weather == 'rain' ? 190 : 26)) % h,
      sw = weather == 'snow' ? Math.sin(time * 0.7) * 8 : 0;
    const u = theme.u;
    weatherLayer.setAttribute('transform', `translate(${Math.round(sw / u) * u},${Math.round((p - h) / u) * u})`);
  }
  if ((weatherLeft -= dt) < 0) {
    const r = rand();
    setWeather(r < 0.45 ? 'sun' : isColdMonth() ? (r < 0.85 ? 'snow' : 'rain') : r < 0.97 ? 'rain' : 'sun');
  }
  const on = weather == 'rain' && soundOn;
  if (on != stepWeather.on) {
    if (!on || audio) {
      rainSound(on);
      stepWeather.on = on;
    }
  }
}
