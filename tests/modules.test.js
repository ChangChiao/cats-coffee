import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const root = new URL('../public/js/', import.meta.url);
const files = readdirSync(root, { recursive: true }).filter((f) => f.endsWith('.js'));

// core 和 data 是最底層。它們反過來用到上層的話，模組載入順序就可能出錯。
test('core 和 data 不依賴上層', () => {
  const low = files.filter((f) => /^(core|data)\//.test(f));
  assert.ok(low.length);
  for (const f of low)
    for (const [, from] of readFileSync(new URL(f, root), 'utf8').matchAll(/from '([^']+)'/g)) {
      const target = new URL(from, new URL(f, root)).href.slice(root.href.length);
      assert.match(target, /^(core|data)\//, `${f} 用到了 ${target}`);
    }
});
