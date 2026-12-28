import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';
import { promisify } from 'node:util';
import { HttpError, q } from './db.js';

const COOKIE = 'mc_session',
  DAYS = 90;
const kdf = promisify(scrypt),
  OPT = { N: 32768, r: 8, p: 1, maxmem: 64 * 1024 * 1024 };
export const sha = (s) => createHash('sha256').update(s).digest('hex');

export async function hashPassword(pw) {
  const salt = randomBytes(16);
  return `scrypt$${salt.toString('hex')}$${(await kdf(pw, salt, 32, OPT)).toString('hex')}`;
}
export async function checkPassword(pw, stored) {
  // 帳號不存在時也做一次同樣的運算，回應時間才不會透露帳號是否存在。
  const [, salt, hash] = (stored || `scrypt$${'0'.repeat(32)}$${'0'.repeat(64)}`).split('$');
  const ok = timingSafeEqual(await kdf(pw, Buffer.from(salt, 'hex'), 32, OPT), Buffer.from(hash, 'hex'));
  return ok && !!stored;
}

export function readName(v) {
  const name = typeof v === 'string' ? v.normalize('NFKC').trim() : '';
  if (!/^[\p{L}\p{N}_-]{2,20}$/u.test(name))
    throw new HttpError(400, '帳號要 2 到 20 個字，可以用中文、英文、數字、- 和 _');
  return { name, key: name.toLowerCase() };
}
export function readPassword(v) {
  if (typeof v !== 'string' || v.length < 8 || v.length > 200) throw new HttpError(400, '密碼至少要 8 個字');
  return v;
}

const token = (req) => /(?:^|;\s*)mc_session=([\w-]{20,100})/.exec(req.headers.cookie || '')?.[1];
function setCookie(req, res, value, maxAge) {
  const secure =
    String(req.headers['x-forwarded-proto'] || '').startsWith('https') || process.env.VERCEL ? '; Secure' : '';
  res.setHeader('set-cookie', `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`);
}

export async function startSession(req, res, userId) {
  const t = randomBytes(32).toString('base64url');
  await q('delete from mc_sessions where expires_at < now()');
  await q("insert into mc_sessions(token_hash, user_id, expires_at) values ($1, $2, now() + $3 * interval '1 day')", [
    sha(t),
    userId,
    DAYS,
  ]);
  setCookie(req, res, t, DAYS * 86400);
}
export async function endSession(req, res) {
  const t = token(req);
  if (t) await q('delete from mc_sessions where token_hash = $1', [sha(t)]);
  setCookie(req, res, '', 0);
}
export async function currentUser(req) {
  const t = token(req);
  if (!t) return null;
  return (
    (
      await q(
        'select u.id, u.name from mc_sessions s join mc_users u on u.id = s.user_id where s.token_hash = $1 and s.expires_at > now()',
        [sha(t)],
      )
    )[0] || null
  );
}
export async function requireUser(req) {
  const u = await currentUser(req);
  if (!u) throw new HttpError(401, '請先登入');
  return u;
}

/** 限制次數：同一個 key 在 minutes 分鐘內最多 max 次。 */
export async function limit(key, max, minutes) {
  const [r] = await q(
    `insert into mc_limits as l(key, n, reset_at) values ($1, 1, now() + $2 * interval '1 minute')
    on conflict (key) do update set n = case when l.reset_at < now() then 1 else l.n + 1 end,
      reset_at = case when l.reset_at < now() then excluded.reset_at else l.reset_at end
    returning n`,
    [sha(key), minutes],
  );
  if (r.n > max) throw new HttpError(429, '試太多次了，請過一會再試');
  if (Math.random() < 0.02) await q('delete from mc_limits where reset_at < now()');
}
export const clearLimit = (key) => q('delete from mc_limits where key = $1', [sha(key)]);
export const ip = (req) =>
  String(req.headers['x-real-ip'] || req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '')
    .split(',')[0]
    .trim();
