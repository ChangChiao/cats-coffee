import { requireUser } from '../lib/auth.js';
import { HttpError, q, tx } from '../lib/db.js';
import { handler } from '../lib/http.js';

const MAX = 24; // 和遊戲裡相簿的上限一樣
const id = (v) => {
  if (typeof v !== 'string' || !/^p\d{1,16}$/.test(v)) throw new HttpError(400, '照片編號不對');
  return v;
};

export default handler({
  async GET(req) {
    const u = await requireUser(req);
    return {
      photos: await q(
        'select id, taken_on as d, caption as cap, src from mc_photos where user_id = $1 order by id desc',
        [u.id],
      ),
    };
  },
  async PUT(req, res, b) {
    const u = await requireUser(req);
    id(b.id);
    if (
      typeof b.src !== 'string' ||
      b.src.length > 150_000 ||
      !/^data:image\/png;base64,iVBORw0KGgo[A-Za-z0-9+/]+=*$/.test(b.src)
    )
      throw new HttpError(400, '照片格式不對');
    if (
      typeof b.d !== 'string' ||
      !/^\d{4}-\d\d-\d\d$/.test(b.d) ||
      typeof b.cap !== 'string' ||
      b.cap.length > 120 ||
      b.cap.includes('\0')
    )
      throw new HttpError(400, '照片說明不對');
    await tx(async (t) => {
      await t('select id from mc_users where id = $1 for update', [u.id]); // 同時上傳時張數才算得準
      const [{ n }] = await t('select count(*)::int as n from mc_photos where user_id = $1 and id <> $2', [u.id, b.id]);
      if (n >= MAX) throw new HttpError(409, `相簿滿了（${MAX} 張）`);
      await t(
        'insert into mc_photos(user_id, id, taken_on, caption, src) values ($1, $2, $3, $4, $5) on conflict (user_id, id) do update set taken_on = excluded.taken_on, caption = excluded.caption, src = excluded.src',
        [u.id, b.id, b.d, b.cap, b.src],
      );
    });
    return { ok: true };
  },
  async DELETE(req, res, b) {
    const u = await requireUser(req);
    await q('delete from mc_photos where user_id = $1 and id = $2', [u.id, id(b.id)]);
    return { ok: true };
  },
});
