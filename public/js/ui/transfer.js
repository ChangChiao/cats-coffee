/* 匯出、匯入進度 */
import { $, download } from '../core/dom.js';
import { today } from '../core/util.js';
import { cleanSave } from '../data/save-format.js';
import { catSaves, saveGame, shop } from '../game.js';
import { album, setAlbum, uploadPhoto } from './album.js';
import { renderShop } from './shop.js';
import { say } from './toast.js';
import { applySave } from '../world/apply-save.js';

let pendingImport = null;

export const transferHTML = () =>
  `<section><h3>搬家</h3>${pendingImport ? `<p>檔案裡是 Lv.${pendingImport.shop.lv}、${pendingImport.shop.coins} 金幣、${pendingImport.photos.length} 張照片。匯入後會取代現在的店，照片會加進相簿。</p><div class="row"><button class="b go" data-imp="1">用這份進度</button><button class="b" data-imp="0">取消</button></div>` : '<p>把店、貓和照片存成一個檔案，再到別的地方匯入。</p><div class="row">' + '<button class="b" data-exp>匯出進度</button>' + '<button class="b" data-pick>匯入進度</button></div>'}</section>`;

function exportSave() {
  const photos = album.map(({ id, d, src, cap }) => ({ id, d, src, cap }));
  const json = JSON.stringify({ app: 'meow-cafe', shop: shop, cats: catSaves, photos });
  download(`meow-cafe-save-${today()}.json`, new Blob([json], { type: 'application/json' }));
}

const fileInput = document.createElement('input');
fileInput.type = 'file';
fileInput.accept = '.json,application/json';

fileInput.onchange = async () => {
  const f = fileInput.files[0];
  fileInput.value = '';
  if (!f) return;
  try {
    if (f.size > 8e6) throw 0;
    const j = JSON.parse(await f.text());
    if (j.app != 'meow-cafe') throw 0;
    const ids = new Set();
    pendingImport = {
      ...cleanSave(j),
      photos: (Array.isArray(j.photos) ? j.photos : [])
        .filter(
          (p) =>
            p &&
            /^p\d{1,16}$/.test(p.id) &&
            !ids.has(p.id) &&
            ids.add(p.id) &&
            /^\d{4}-\d\d-\d\d$/.test(p.d) &&
            typeof p.src == 'string' &&
            /^data:image\/png;base64,[A-Za-z0-9+/]+=*$/.test(p.src),
        )
        .slice(0, 24)
        .map((p) => ({ id: p.id, d: p.d, src: p.src, cap: String(p.cap ?? '').slice(0, 120) })),
    };
    renderShop();
  } catch {
    pendingImport = null;
    renderShop();
    $('shopN').textContent = '這個檔案不是喵日咖啡的進度檔。';
  }
};

function applyImport() {
  const d = pendingImport;
  pendingImport = null;
  if (!applySave(d)) return say('匯入沒有成功，進度沒有變');
  const have = new Set(album.map((p) => p.id)),
    add = d.photos.filter((p) => !have.has(p.id)).slice(0, Math.max(0, 24 - album.length));
  setAlbum([...album, ...add]);
  saveGame();
  (async () => {
    for (const p of add) await uploadPhoto(p);
  })();
  $('dShopD').close();
  say('進度匯入好了');
}

export function initTransfer() {
  $('goods').addEventListener('click', async (e) => {
    const b = e.target.closest('button');
    if (!b) return;
    const d = b.dataset;
    if ('pick' in d) fileInput.click();
    else if (d.imp == '1') applyImport();
    else if (d.imp == '0') {
      pendingImport = null;
      renderShop();
    } else if ('exp' in d) {
      b.disabled = true;
      try {
        exportSave();
        b.textContent = '已匯出';
      } catch {
        b.textContent = '沒有匯出，再試一次';
      }
      b.disabled = false;
    }
  });
}
