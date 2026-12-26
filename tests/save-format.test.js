import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cleanSave, newShop } from '../public/js/data/save-format.js';

test('正常的存檔原樣留下', () => {
  const shop = { ...newShop(), at: 1000, coins: 88, cats: ['li'], fam: { li: 3 }, rel: { 'ju|la': 60 } };
  const cats = { ju: { love: 40, name: '大橘', acc: 'bow' } };
  assert.deepEqual(cleanSave({ shop, cats }), { shop, cats });
  assert.deepEqual(cleanSave({ shop: JSON.stringify(shop), cats: JSON.stringify(cats) }), { shop, cats });
});

test('不認得或超出範圍的值會被換掉', () => {
  const { shop, cats } = cleanSave({
    shop: {
      v: 1,
      coins: -5,
      lv: 99,
      wall: 'star', // 沒買過
      floor: 'constructor',
      hol: 'toString',
      cats: ['li', 'li', 'ju', 'x'],
      fam: { li: 9, ju: 1 },
      rel: { 'ju|la': 500, 'ju|x': 1 },
      furn: [
        { id: 'a', k: 'sofa', x: 2, y: 'z' },
        { id: 'a', k: 'sofa' },
        { id: '<b>', k: 'sofa' },
        { id: 'c', k: 'constructor' },
      ],
    },
    cats: { ju: { love: 999, name: '一二三四五六七八九', acc: 'crown' }, x: { love: 1 } },
  });
  assert.equal(shop.coins, 0);
  assert.equal(shop.lv, 3);
  assert.deepEqual([shop.wall, shop.floor, shop.hol], ['brick', 'wood', 'auto']);
  assert.deepEqual([shop.cats, shop.fam, shop.rel], [['li'], { li: 3 }, { 'ju|la': 100 }]);
  assert.deepEqual(shop.furn, [{ id: 'a', k: 'sofa', x: 1, y: 0.5 }]);
  assert.deepEqual(cats, { ju: { love: 100, name: '一二三四五六七八', acc: 'none' } });
});

test('不是存檔就丟出錯誤', () => {
  assert.throws(() => cleanSave({}));
  assert.throws(() => cleanSave({ shop: {}, cats: {} }));
});
