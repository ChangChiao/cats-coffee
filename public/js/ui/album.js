/* 拍照與相簿 */
import { api, online } from '../cloud.js';
import { tone } from '../core/audio.js';
import { $, actorLayer, addGroup, download, fxLayer } from '../core/dom.js';
import { roomH, roomW, scale } from '../core/room.js';
import { resolveColors, theme } from '../core/theme.js';
import { clamp, today } from '../core/util.js';
import { nameOf } from '../game.js';
import { mode, setMode } from './mode.js';
import { say } from './toast.js';
import { cats } from '../world/cats.js';

export let album = [];
export let viewfinder = { x: 0.5, y: 0.62 };
let frameEl = null;
export let viewing = null;

try {
  album = JSON.parse(localStorage.getItem('meow-cafe-photos') || '[]');
} catch {}

const storeAlbum = () => {
  try {
    localStorage.setItem('meow-cafe-photos', JSON.stringify(album));
  } catch {}
};

/* 新的在前面 */
export function setAlbum(list) {
  album = list.sort((a, b) => (b.id < a.id ? -1 : 1));
  storeAlbum();
  $('albN').textContent = album.length;
}

const frameBox = () => {
  const u = theme.u,
    w = Math.round(Math.min(roomW * 0.8, 560) / u) * u,
    h = Math.round((w * 0.72) / u) * u;
  return {
    w,
    h,
    x: Math.round(clamp(viewfinder.x * roomW - w / 2, 0, roomW - w) / u) * u,
    y: Math.round(clamp(viewfinder.y * roomH - h / 2, 0, roomH - h) / u) * u,
  };
};

export function renderFrame() {
  frameEl?.remove();
  frameEl = null;
  if (mode != 'photo') return;
  const b = frameBox(),
    t = 4 / scale,
    l = 34 / scale;
  frameEl = addGroup(
    `<path d="M0,0H${roomW}V${roomH}H0ZM${b.x},${b.y}V${b.y + b.h}H${b.x + b.w}V${b.y}Z" fill="#23203f" opacity=".55"/><path d="M${b.x},${b.y + l}V${b.y}H${b.x + l}M${b.x + b.w - l},${b.y}H${b.x + b.w}V${b.y + l}M${b.x + b.w},${b.y + b.h - l}V${b.y + b.h}H${b.x + b.w - l}M${b.x + l},${b.y + b.h}H${b.x}V${b.y + b.h - l}" fill="none" stroke="#fff" stroke-width="${t}"/>`,
    fxLayer,
  );
}

async function takePhoto() {
  if (album.length >= 24) {
    say('相簿滿了（24 張），先刪掉幾張');
    return;
  }
  const b = frameBox(),
    u = theme.u,
    w = Math.round(roomW / u),
    h = Math.round(roomH / u),
    X = new XMLSerializer(),
    ns = (s) => resolveColors(X.serializeToString(s));
  $('snapB').disabled = true;
  try {
    const src = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="${w}" height="${h}" viewBox="0 0 ${w * u} ${h * u}"><style>image{image-rendering:pixelated}</style>${ns($('wx'))}${ns(actorLayer)}</svg>`,
      im = new Image();
    im.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(src);
    await im.decode();
    const c = document.createElement('canvas');
    c.width = Math.round(b.w / u);
    c.height = Math.round(b.h / u);
    const g = c.getContext('2d');
    g.imageSmoothingEnabled = false;
    const ox = -Math.round(b.x / u),
      oy = -Math.round(b.y / u);
    g.drawImage($('BG'), ox, oy);
    g.drawImage(im, ox, oy, w, h);
    const who = cats
        .filter((q) => q.x > b.x - 20 && q.x < b.x + b.w + 20 && q.y > b.y + 30 && q.y - 60 < b.y + b.h)
        .map((q) => (q.stray ? '流浪貓' : nameOf(q)))
        .slice(0, 4),
      p = {
        id: 'p' + Date.now(),
        d: today(),
        src: c.toDataURL('image/png'),
        cap: who.length ? who.join('、') : '店裡一角',
      };
    setAlbum([p, ...album]);
    uploadPhoto(p);
    const f = $('flash');
    f.classList.remove('go');
    void f.offsetWidth;
    f.classList.add('go');
    tone(1800, 900, 0.05, 'square', 0.05);
    tone(1200, 500, 0.07, 'square', 0.05, 0.08);
    say(`拍好了：${p.cap}`);
  } catch (e) {
    console.error(e);
    say('這張沒拍成功，再試一次');
  }
  $('snapB').disabled = false;
}

function openAlbum() {
  viewing = null;
  renderAlbum();
  if (!$('dAlb').open) $('dAlb').showModal();
}

export function renderAlbum() {
  const B = $('alb');
  $('albB').hidden = !viewing;
  if (viewing) {
    const p = viewing;
    B.className = 'v';
    B.innerHTML = `<img alt=""><p></p><div class="row"><button class="b go" data-dl>下載照片</button><button class="b" data-del>刪除</button></div>`;
    B.querySelector('img').src = p.src;
    B.querySelector('p').textContent = `${p.d}　${p.cap}`;
    return;
  }
  B.className = '';
  B.innerHTML = album.length ? '' : '<p>還沒有照片。按「拍照」替貓拍第一張吧。</p>';
  for (const p of album) {
    const b = document.createElement('button');
    b.dataset.p = p.id;
    const i = new Image();
    i.alt = '';
    i.src = p.src;
    const s = document.createElement('span');
    s.textContent = p.cap;
    b.append(i, s);
    B.append(b);
  }
}

async function downloadPhoto(p) {
  const im = new Image();
  im.src = p.src;
  await im.decode();
  const z = 6,
    m = 36,
    c = document.createElement('canvas');
  c.width = im.width * z + m * 2;
  c.height = im.height * z + m * 2 + 76;
  const g = c.getContext('2d');
  g.fillStyle = '#fff6dc';
  g.fillRect(0, 0, c.width, c.height);
  g.imageSmoothingEnabled = false;
  g.drawImage(im, m, m, im.width * z, im.height * z);
  g.fillStyle = '#23203f';
  g.font = '30px DotGothic16, sans-serif';
  g.textBaseline = 'middle';
  g.fillText(p.cap, m, c.height - 52, c.width * 0.6);
  g.textAlign = 'right';
  g.fillText('喵日咖啡 ' + p.d, c.width - m, c.height - 52);
  const bl = await new Promise((r) => c.toBlob(r, 'image/png'));
  download(`meow-cafe-${p.d}.png`, bl);
}

export async function uploadPhoto(p) {
  if (!online) return;
  try {
    await api('PUT', 'photos', { id: p.id, d: p.d, src: p.src, cap: p.cap });
    p.s = 1;
    storeAlbum();
  } catch (e) {
    console.warn('photo', e);
  }
}

export function initAlbum() {
  $('alb').addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    if (b.dataset.p) {
      viewing = album.find((p) => p.id == b.dataset.p);
      renderAlbum();
    } else if ('del' in b.dataset) {
      const p = viewing;
      setAlbum(album.filter((q) => q != p));
      if (online && p.s) api('DELETE', 'photos', { id: p.id }).catch(() => {});
      viewing = null;
      renderAlbum();
    } else if ('dl' in b.dataset) {
      b.disabled = true;
      try {
        await downloadPhoto(viewing);
        b.textContent = '已下載';
      } catch {
        b.textContent = '沒有下載，再試一次';
      }
      b.disabled = false;
    }
  });
  $('albB').onclick = () => {
    viewing = null;
    renderAlbum();
  };
  $('snapB').onclick = takePhoto;
  $('albO').onclick = openAlbum;
  $('phDone').onclick = () => setMode('play');
}
