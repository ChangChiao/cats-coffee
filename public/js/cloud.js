/* 帳號與雲端存檔（/api，資料在 Postgres）。這個瀏覽器有的進度記在 sync，和資料庫對不上時問玩家 */
import { $ } from './core/dom.js';
import { cleanSave } from './data/save-format.js';
import { catSaves, shop } from './game.js';
import { renderAccountButton } from './ui/account.js';
import { album, renderAlbum, setAlbum, uploadPhoto, viewing } from './ui/album.js';
import { renderShop } from './ui/shop.js';
import { say } from './ui/toast.js';
import { applySave } from './world/apply-save.js';

export let online = false;
let pushTimer = 0;

/* 進度變了：記下來，八秒後一起存進資料庫 */
export function markDirty() {
  if (sync.user && !sync.dirty) {
    sync.dirty = true;
    storeSync();
  }
  if (online && !pushTimer) pushTimer = setTimeout(pushSave, 8000);
}

export let pushing = false;
let pushAgain = false;
export let me = null;
export let needCode = false;
let paused = false;
export let loggedOut = false;
export let sync = { user: '', rev: 0, dirty: false, sent: 0 };

try {
  sync = { ...sync, ...JSON.parse(localStorage.getItem('meow-cafe-sync') || '{}') };
} catch {}

const storeSync = () => {
  if (!loggedOut)
    try {
      localStorage.setItem('meow-cafe-sync', JSON.stringify(sync));
    } catch {}
};

export async function api(method, path, body, opt) {
  let r;
  try {
    r = await fetch('/api/' + path, {
      method,
      headers: body ? { 'content-type': 'application/json' } : {},
      body: body && JSON.stringify(body),
      ...opt,
    });
  } catch {
    throw Object.assign(new Error('連不上伺服器，請稍後再試'), { status: 0 });
  }
  const j = await r.json().catch(() => null);
  if (!r.ok || !j)
    throw Object.assign(new Error(j?.error || '伺服器沒有正常回應，請稍後再試'), {
      status: r.ok ? 500 : r.status,
      data: j || {},
    });
  return j;
}

/* 回傳 true 代表資料庫裡已經是最新的 */
export async function pushSave(opt) {
  clearTimeout(pushTimer);
  pushTimer = 0;
  if (!online || paused || loggedOut) return false;
  if (pushing) {
    pushAgain = true;
    return false;
  }
  pushing = true;
  const at = shop.at;
  sync.sent = at;
  storeSync();
  let ok = false;
  try {
    const r = await api('PUT', 'save', { rev: sync.rev, at, shop: shop, cats: catSaves }, opt);
    sync.rev = r.rev;
    if (shop.at == at) sync.dirty = false;
    storeSync();
    ok = true;
  } catch (e) {
    if (e.status == 401) sessionExpired();
    else if (e.status == 409) reconcile(e.data.save);
    else {
      console.warn('save', e.message);
      pushTimer = setTimeout(pushSave, 20000);
    }
  }
  pushing = false;
  if (pushAgain) {
    pushAgain = false;
    return pushSave();
  }
  return ok;
}

/* 登出：清掉這個瀏覽器裡的進度，之後也不再寫入 */
export function clearLocalSave() {
  loggedOut = true;
  for (const k of ['meow-cafe', 'meow-cafe-shop', 'meow-cafe-photos', 'meow-cafe-sync']) localStorage.removeItem(k);
}

export function setUser(user) {
  me = user;
  renderAccountButton();
}

function sessionExpired() {
  online = false;
  setUser(null);
  say('登入已過期，進度先存在這個瀏覽器');
}

const hasPlayed = () =>
  shop.served > 0 ||
  shop.lv > 1 ||
  shop.own.length > 2 ||
  shop.cats.length > 0 ||
  shop.furn.length != 5 ||
  Object.values(catSaves).some((s) => s.love >= 20);

/* s 是資料庫裡的存檔。決定要用哪一份；兩邊都有新進度時問玩家 */
function reconcile(s) {
  const mine = sync.user == me.name;
  if (!s) {
    sync = { user: me.name, rev: 0, dirty: true, sent: 0 };
    storeSync();
    setTimeout(pushSave);
    return;
  }
  if (mine && (s.rev == sync.rev || s.at == sync.sent)) {
    sync.rev = s.rev;
    sync.dirty = shop.at != s.at;
    storeSync();
    if (sync.dirty) setTimeout(pushSave);
    return;
  }
  if (mine ? !sync.dirty : !hasPlayed()) return takeCloudSave(s);
  paused = true;
  const g = cleanSave(s).shop,
    f = (x) => `Lv.${x.lv}，${x.coins} 金幣，招待過 ${x.served} 位客人`,
    when = (t) => (t ? new Date(t).toLocaleString('zh-TW', { dateStyle: 'medium', timeStyle: 'short' }) : '');
  $('pkA').textContent = `${f(g)}。${when(s.at)}`;
  $('pkB').textContent = `${f(shop)}。${when(shop.at)}`;
  $('pkAcc').onclick = () => {
    paused = false;
    $('dPick').close();
    takeCloudSave(s);
  };
  $('pkHere').onclick = () => {
    paused = false;
    $('dPick').close();
    sync = { user: me.name, rev: s.rev, dirty: true, sent: 0 };
    storeSync();
    pushSave();
  };
  if (!$('dPick').open) $('dPick').showModal();
}

function takeCloudSave(s) {
  applySave(s);
  clearTimeout(pushTimer);
  pushTimer = 0;
  sync = { user: me.name, rev: s.rev, dirty: false, sent: 0 };
  storeSync();
  if ($('dShopD').open) renderShop();
}

async function pullSave() {
  if (!online || paused || pushing) return;
  try {
    const { save: s } = await api('GET', 'save');
    if (online && !paused && !pushing) reconcile(s);
  } catch (e) {
    if (e.status == 401) sessionExpired();
  }
}

export async function loadAccount() {
  const { save: s } = await api('GET', 'save');
  online = true;
  renderAccountButton();
  reconcile(s);
  const ph = (await api('GET', 'photos')).photos.map((p) => ({ ...p, s: 1 })),
    ids = new Set(ph.map((p) => p.id)),
    mine = album.filter((p) => !ids.has(p.id) && !p.s);
  setAlbum([...ph, ...mine]);
  for (const p of mine) await uploadPhoto(p);
  if ($('dAlb').open && !viewing) renderAlbum();
}

export async function connect(n = 0) {
  try {
    const r = await api('GET', 'me');
    needCode = r.code;
    setUser(r.user);
    if (me) await loadAccount();
  } catch (e) {
    console.warn('account', e.message);
    if (e.status == 401) sessionExpired();
    else if (n < 3)
      setTimeout(
        () => {
          if (!online) connect(n + 1);
        },
        10000 * (n + 1),
      );
  }
}

export function initCloud() {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState == 'visible') pullSave();
    else if (sync.dirty) pushSave({ keepalive: true });
  });
  $('dPick').addEventListener('cancel', (e) => e.preventDefault());
}
