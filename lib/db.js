import pg from 'pg';

export class HttpError extends Error {
  constructor(status, message, data = {}) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

let pool, ready;

function getPool() {
  if (pool) return pool;
  const raw = process.env.DATABASE_URL || process.env.POSTGRES_URL;
  if (!raw) throw new HttpError(503, '還沒有設定資料庫（缺少 DATABASE_URL）');
  // pg 本來就把 require 當成 verify-full，直接寫明可以避免它印出警告。
  const connectionString = raw.replace(/([?&]sslmode=)(prefer|require|verify-ca)\b/, '$1verify-full');
  pool = new pg.Pool({ connectionString, max: 3, idleTimeoutMillis: 5000, connectionTimeoutMillis: 10000 });
  pool.on('error', (e) => console.error('閒置連線中斷', e.message));
  return pool;
}

const SCHEMA = `
begin;
select pg_advisory_xact_lock(724001);
create table if not exists mc_users (
  id bigint generated always as identity primary key,
  name text not null,
  name_key text not null unique,
  pass text not null,
  created_at timestamptz not null default now()
);
create table if not exists mc_sessions (
  token_hash text primary key,
  user_id bigint not null references mc_users(id) on delete cascade,
  expires_at timestamptz not null
);
create index if not exists mc_sessions_user on mc_sessions(user_id);
create table if not exists mc_saves (
  user_id bigint primary key references mc_users(id) on delete cascade,
  rev integer not null,
  at bigint not null,
  shop jsonb not null,
  cats jsonb not null,
  updated_at timestamptz not null default now()
);
create table if not exists mc_photos (
  user_id bigint not null references mc_users(id) on delete cascade,
  id text not null,
  taken_on text not null,
  caption text not null,
  src text not null,
  primary key (user_id, id)
);
create table if not exists mc_limits (
  key text primary key,
  n integer not null,
  reset_at timestamptz not null
);
commit;`;

async function setup() {
  const c = await getPool().connect();
  try {
    const { rows } = await c.query("select to_regclass('mc_limits') as t");
    if (!rows[0].t) await c.query(SCHEMA);
    c.release();
  } catch (e) {
    c.release(e);
    throw e;
  }
}

/** 查詢資料庫。第一次使用時會自動建立資料表。 */
export async function q(text, params) {
  ready ??= setup().catch((e) => {
    ready = undefined;
    throw e;
  });
  await ready;
  return (await getPool().query(text, params)).rows;
}

/** 在一個交易裡執行 fn(query)。 */
export async function tx(fn) {
  await q('select 1');
  const c = await getPool().connect();
  try {
    await c.query('begin');
    const out = await fn(async (t, p) => (await c.query(t, p)).rows);
    await c.query('commit');
    c.release();
    return out;
  } catch (e) {
    await c.query('rollback').catch(() => {});
    c.release();
    throw e;
  }
}

export const end = () => pool?.end();
