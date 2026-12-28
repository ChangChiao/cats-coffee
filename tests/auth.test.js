import assert from 'node:assert/strict';
import { test } from 'node:test';
import { checkPassword, hashPassword, readName, readPassword } from '../lib/auth.js';

test('密碼雜湊只認得原本的密碼', async () => {
  const stored = await hashPassword('password1');
  assert.ok(!stored.includes('password1'));
  assert.equal(await checkPassword('password1', stored), true);
  assert.equal(await checkPassword('password2', stored), false);
  assert.equal(await checkPassword('password1', undefined), false);
});

test('帳號不分大小寫和全形半形', () => {
  assert.deepEqual(readName(' Ｍeow_1 '), { name: 'Meow_1', key: 'meow_1' });
  for (const bad of ['a', 'a b', '<b>', 'x'.repeat(21), null]) assert.throws(() => readName(bad), { status: 400 });
});

test('密碼長度 8 到 200', () => {
  assert.equal(readPassword('12345678'), '12345678');
  for (const bad of ['1234567', 'x'.repeat(201), 12345678]) assert.throws(() => readPassword(bad), { status: 400 });
});
