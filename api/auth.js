import {
  checkPassword,
  clearLimit,
  endSession,
  hashPassword,
  ip,
  limit,
  readName,
  readPassword,
  requireUser,
  sha,
  startSession,
} from '../lib/auth.js';
import { HttpError, q } from '../lib/db.js';
import { handler } from '../lib/http.js';

const actions = {
  async signup(req, res, b) {
    const { name, key } = readName(b.name),
      pw = readPassword(b.password),
      code = process.env.SIGNUP_CODE;
    await limit('signup:' + ip(req), 10, 60);
    if (code && sha(String(b.code ?? '').trim()) !== sha(code.trim())) throw new HttpError(403, '邀請碼不對');
    const [u] = await q(
      'insert into mc_users(name, name_key, pass) values ($1, $2, $3) on conflict (name_key) do nothing returning id, name',
      [name, key, await hashPassword(pw)],
    );
    if (!u) throw new HttpError(409, '這個帳號已經有人用了');
    await startSession(req, res, u.id);
    return { user: { name: u.name } };
  },
  async login(req, res, b) {
    const { key } = readName(b.name),
      pw = String(b.password ?? '').slice(0, 200),
      k = `login:${key}:${ip(req)}`;
    await limit('login-ip:' + ip(req), 60, 15);
    await limit('login-name:' + key, 100, 15);
    await limit(k, 10, 15);
    const [u] = await q('select id, name, pass from mc_users where name_key = $1', [key]);
    if (!(await checkPassword(pw, u?.pass))) throw new HttpError(401, '帳號或密碼不對');
    await clearLimit(k);
    await startSession(req, res, u.id);
    return { user: { name: u.name } };
  },
  async logout(req, res) {
    await endSession(req, res);
    return { ok: true };
  },
  async password(req, res, b) {
    const u = await requireUser(req),
      next = readPassword(b.password);
    await limit('password:' + u.id, 10, 15);
    const [{ pass }] = await q('select pass from mc_users where id = $1', [u.id]);
    if (!(await checkPassword(String(b.old ?? '').slice(0, 200), pass))) throw new HttpError(403, '目前的密碼不對');
    await q('update mc_users set pass = $2 where id = $1', [u.id, await hashPassword(next)]);
    await q('delete from mc_sessions where user_id = $1', [u.id]); // 其他裝置要重新登入
    await startSession(req, res, u.id);
    return { ok: true };
  },
};

export default handler({
  POST(req, res, b) {
    if (!Object.hasOwn(actions, b.action)) throw new HttpError(400, '不認得這個動作');
    return actions[b.action](req, res, b);
  },
});
