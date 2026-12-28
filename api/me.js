import { currentUser } from '../lib/auth.js';
import { q } from '../lib/db.js';
import { handler } from '../lib/http.js';

// 目前登入的人，以及註冊時需不需要邀請碼。
export default handler({
  async GET(req) {
    await q('select 1');
    const u = await currentUser(req);
    return { user: u && { name: u.name }, code: !!process.env.SIGNUP_CODE };
  },
});
