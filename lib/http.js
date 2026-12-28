import { HttpError } from './db.js';

const MAX = 400_000;

async function readBody(req) {
  if (!/^application\/json\b/.test(req.headers['content-type'] || '')) throw new HttpError(415, '只接受 JSON');
  if (Number(req.headers['content-length']) > MAX) throw new HttpError(413, '資料太大了');
  let body;
  try {
    body = req.body; // Vercel 會先解析好；在自己電腦上執行時沒有這個欄位
    if (body === undefined) {
      let size = 0;
      const parts = [];
      for await (const p of req) {
        if ((size += p.length) > MAX) throw new HttpError(413, '資料太大了');
        parts.push(p);
      }
      body = JSON.parse(Buffer.concat(parts).toString('utf8'));
    }
  } catch (e) {
    if (e instanceof HttpError) throw e;
    throw new HttpError(400, 'JSON 格式不對');
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) throw new HttpError(400, 'JSON 格式不對');
  return body;
}

function sameOrigin(req) {
  const o = req.headers.origin;
  if (!o) return true;
  try {
    return [req.headers['x-forwarded-host'], req.headers.host].includes(new URL(o).host);
  } catch {
    return false;
  }
}

/** 把 { GET, PUT, … } 包成一個 Vercel Function。每個方法回傳的物件會以 JSON 送出。 */
export const handler = (methods) => async (req, res) => {
  let status = 200,
    out;
  try {
    const fn = Object.hasOwn(methods, req.method) && methods[req.method];
    if (!fn) throw new HttpError(405, '不支援這個方法');
    if (req.method !== 'GET' && !sameOrigin(req)) throw new HttpError(403, '來源不對');
    out = await fn(req, res, req.method === 'GET' ? null : await readBody(req));
  } catch (e) {
    if (e instanceof HttpError) {
      status = e.status;
      out = { error: e.message, ...e.data };
    } else {
      console.error(e);
      status = 500;
      out = { error: '伺服器出了問題，請稍後再試' };
    }
  }
  res.statusCode = status;
  res.setHeader('content-type', 'application/json; charset=utf-8');
  res.setHeader('cache-control', 'no-store');
  res.end(JSON.stringify(out));
};
