/* 存檔格式：新存檔長什麼樣，以及讀進外來存檔前的檢查 */
import { clamp } from '../core/util.js';
import { ACCESSORIES, CATS } from './cats.js';
import { FLOORS, WALLS } from './decor.js';
import { FURNITURE } from './furniture.js';
import { HOLIDAYS } from './holidays.js';

/* 這是存進資料庫和匯出檔的格式，欄位改名會讓舊存檔讀不到。
   at 最後存檔時間、lv 店面等級、own 買過的壁紙地板、hol 節日佈置、gift 上次拿禮物的日期、
   cats 住下來的流浪貓、fam 流浪貓的信任、rel 貓的關係、n 家具編號、
   furn 家具（k 種類，x y 是 0 到 1 的位置，st 代表收在倉庫） */
export const newShop = () => ({
  v: 1,
  at: 0,
  coins: 60,
  lv: 1,
  open: true,
  served: 0,
  wall: 'brick',
  floor: 'wood',
  own: ['brick', 'wood'],
  hol: 'auto',
  gift: '',
  cats: [],
  fam: {},
  rel: {},
  n: 1,
  furn: [
    { id: 'c0', k: 'cushB', x: 0.16, y: 0.3 },
    { id: 'c1', k: 'cushR', x: 0.8, y: 0.82 },
    { id: 'box', k: 'box', x: 0.67, y: 0.33 },
    { id: 'mine', k: 'mine', x: 0.3, y: 0.88 },
    { id: 'f1', k: 'table', x: 0.88, y: 0.52 },
  ],
});

/* ex 店面放大倍率、f 家具上限、t 客桌上限、c 貓的上限、p 價格 */
export const LEVELS = [
  null,
  { ex: 1, f: 10, t: 2, c: 14, p: 0 },
  { ex: 1.1, f: 16, t: 3, c: 16, p: 240 },
  { ex: 1.2, f: 24, t: 5, c: 18, p: 700 },
];

/* 外來的存檔只留下認得的欄位和合理的值 */
export function cleanSave(d) {
  const J = (v) => (typeof v == 'string' ? JSON.parse(v) : v),
    g = J(d.shop),
    s = J(d.cats),
    O = (v) => (v && typeof v == 'object' && !Array.isArray(v) ? v : {}),
    A = (v) => (Array.isArray(v) ? v : []),
    N = (v, a, b, z) => (Number.isFinite(v) ? clamp(v, a, b) : z),
    n = newShop();
  if (!g || typeof g != 'object' || !g.v) throw new Error('not a save');
  const id = new Set(CATS.map((c) => c.id)),
    wild = new Set(CATS.filter((c) => c.wild).map((c) => c.id)),
    fi = new Set(),
    own = A(g.own).filter((k) => Object.hasOwn(WALLS, k) || Object.hasOwn(FLOORS, k));
  const o = {
    v: 1,
    at: N(g.at, 0, Date.now(), 0),
    coins: Math.floor(N(g.coins, 0, 9999999, n.coins)),
    lv: Math.floor(N(g.lv, 1, LEVELS.length - 1, 1)),
    open: g.open !== false,
    served: Math.floor(N(g.served, 0, 9999999, 0)),
    own: [...new Set([...n.own, ...own])],
    hol: g.hol == 'auto' || Object.hasOwn(HOLIDAYS, g.hol) ? g.hol : 'auto',
    gift: String(g.gift ?? '').slice(0, 10),
    cats: [...new Set(A(g.cats).filter((k) => wild.has(k)))],
    fam: {},
    rel: {},
    n: Math.floor(N(g.n, 1, 1e6, 1)),
  };
  o.wall = o.own.includes(g.wall) && Object.hasOwn(WALLS, g.wall) ? g.wall : n.wall;
  o.floor = o.own.includes(g.floor) && Object.hasOwn(FLOORS, g.floor) ? g.floor : n.floor;
  for (const [k, v] of Object.entries(O(g.fam))) if (wild.has(k)) o.fam[k] = Math.floor(N(v, 0, 3, 0));
  for (const [k, v] of Object.entries(O(g.rel)))
    if (k.split('|').length == 2 && k.split('|').every((q) => id.has(q))) o.rel[k] = N(v, -100, 100, 0);
  o.furn = Array.isArray(g.furn)
    ? g.furn
        .filter(
          (f) =>
            f &&
            typeof f.id == 'string' &&
            /^\w{1,20}$/.test(f.id) &&
            !fi.has(f.id) &&
            fi.add(f.id) &&
            Object.hasOwn(FURNITURE, f.k),
        )
        .slice(0, 300)
        .map((f) => ({ id: f.id, k: f.k, x: N(f.x, 0, 1, 0.5), y: N(f.y, 0, 1, 0.5), ...(f.st ? { st: 1 } : {}) }))
    : n.furn;
  const cats = {};
  for (const [k, v] of Object.entries(O(s)))
    if (id.has(k) && v)
      cats[k] = {
        love: N(v.love, 0, 100, 0),
        name: typeof v.name == 'string' ? v.name.slice(0, 8) : '',
        acc: ACCESSORIES.some((a) => a[0] == v.acc) ? v.acc : 'none',
      };
  return { shop: o, cats };
}
