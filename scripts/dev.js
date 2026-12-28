// 在自己電腦上執行：npm run dev。行為和 Vercel 一樣：public/ 是網頁，api/*.js 是後端。
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('..', import.meta.url));
const { headers } = JSON.parse(await readFile(join(root, 'vercel.json'), 'utf8'));
const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.png': 'image/png',
};
const port = Number(process.env.PORT) || 3000;

createServer(async (req, res) => {
  for (const h of headers[0].headers) res.setHeader(h.key, h.value);
  try {
    const path = decodeURIComponent(new URL(req.url, 'http://x').pathname),
      api = /^\/api\/([a-z]+)$/.exec(path);
    if (api) return await (await import(`../api/${api[1]}.js`)).default(req, res);
    const file = join(root, 'public', normalize(path === '/' ? '/index.html' : path));
    if (!file.startsWith(join(root, 'public'))) throw new Error();
    const body = await readFile(file);
    res.setHeader('content-type', TYPES[extname(file)] || 'application/octet-stream');
    res.end(body);
  } catch {
    res.statusCode = 404;
    res.end('404');
  }
}).listen(port, () => console.log(`喵日咖啡開在 http://localhost:${port}`));
