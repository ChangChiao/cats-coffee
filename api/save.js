import { requireUser } from '../lib/auth.js';
import { HttpError, q } from '../lib/db.js';
import { handler } from '../lib/http.js';

const load = async (id) => {
  const [s] = await q('select rev, at, shop, cats from mc_saves where user_id = $1', [id]);
  return s ? { ...s, at: Number(s.at) } : null;
};
const isObj = (v) => v && typeof v === 'object' && !Array.isArray(v);

export default handler({
  async GET(req) {
    return { save: await load((await requireUser(req)).id) };
  },

  // rev 是這個裝置上次拿到的版本。資料庫裡的版本不同，代表別的裝置存過了，
  // 就回 409 和那一份，讓玩家自己選，不會悄悄蓋掉。
  async PUT(req, res, b) {
    const u = await requireUser(req);
    if (!Number.isSafeInteger(b.rev) || !Number.isSafeInteger(b.at) || !isObj(b.shop) || !isObj(b.cats))
      throw new HttpError(400, '存檔格式不對');
    const shop = JSON.stringify(b.shop),
      cats = JSON.stringify(b.cats);
    if (shop.length > 60_000 || cats.length > 20_000) throw new HttpError(413, '存檔太大了');
    if ((shop + cats).includes('\\u0000')) throw new HttpError(400, '存檔格式不對');
    const [r] =
      b.rev === 0
        ? await q(
            'insert into mc_saves(user_id, rev, at, shop, cats) values ($1, 1, $2, $3, $4) on conflict do nothing returning rev',
            [u.id, b.at, shop, cats],
          )
        : await q(
            'update mc_saves set rev = rev + 1, at = $2, shop = $3, cats = $4, updated_at = now() where user_id = $1 and rev = $5 returning rev',
            [u.id, b.at, shop, cats, b.rev],
          );
    if (!r) throw new HttpError(409, '別的裝置有較新的進度', { save: await load(u.id) });
    return { rev: r.rev };
  },
});
