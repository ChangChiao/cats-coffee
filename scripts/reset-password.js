// 忘記密碼時用：npm run reset-password -- 帳號
// 會產生一組新密碼，並讓這個帳號在所有裝置登出。
import { randomBytes } from 'node:crypto';
import { hashPassword, readName } from '../lib/auth.js';
import { end, q } from '../lib/db.js';

try {
  const { key } = readName(process.argv[2]),
    pw = randomBytes(9).toString('base64url');
  const [u] = await q('update mc_users set pass = $2 where name_key = $1 returning id, name', [
    key,
    await hashPassword(pw),
  ]);
  if (!u) throw new Error('找不到這個帳號');
  await q('delete from mc_sessions where user_id = $1', [u.id]);
  console.log(`${u.name} 的新密碼：${pw}\n登入後可以在帳號視窗改掉。`);
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}
await end();
