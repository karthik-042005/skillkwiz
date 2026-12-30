import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { neon } from "@neondatabase/serverless";
import type { Account } from "./assessment";

type Sql = ReturnType<typeof neon>;
type Row = Record<string, unknown>;
let client: Sql | undefined;
let ready: Promise<void> | undefined;

function getClient() {
  if (client) return client;
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured");
  client = neon(process.env.DATABASE_URL);
  return client;
}

export async function database() {
  if (!ready) {
    const query = getClient();
    ready = (async () => {
      await query`CREATE TABLE IF NOT EXISTS accounts (id BIGSERIAL PRIMARY KEY, email TEXT NOT NULL UNIQUE, role TEXT NOT NULL, profile JSONB NOT NULL, password_hash TEXT NOT NULL, resume BYTEA)`;
      await query`CREATE TABLE IF NOT EXISTS sessions (digest TEXT PRIMARY KEY, account BIGINT NOT NULL REFERENCES accounts(id), expires BIGINT NOT NULL)`;
      await query`CREATE TABLE IF NOT EXISTS submissions (id BIGSERIAL PRIMARY KEY, account BIGINT NOT NULL REFERENCES accounts(id), kind TEXT NOT NULL, details JSONB NOT NULL, slot TIMESTAMPTZ, resume BYTEA, created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, UNIQUE(account, slot))`;
      await query`CREATE TABLE IF NOT EXISTS login_failures (email TEXT PRIMARY KEY, count INTEGER NOT NULL, expires BIGINT NOT NULL)`;
      await query`CREATE SEQUENCE IF NOT EXISTS accounts_id_seq`;
      await query`ALTER TABLE accounts ALTER COLUMN id SET DEFAULT nextval('accounts_id_seq')`;
      await query`CREATE SEQUENCE IF NOT EXISTS submissions_id_seq`;
      await query`ALTER TABLE submissions ALTER COLUMN id SET DEFAULT nextval('submissions_id_seq')`;
      await query`SELECT setval('accounts_id_seq', GREATEST(COALESCE((SELECT MAX(id) FROM accounts), 0), 1), true)`;
      await query`SELECT setval('submissions_id_seq', GREATEST(COALESCE((SELECT MAX(id) FROM submissions), 0), 1), true)`;
    })();
  }
  await ready;
  return getClient();
}

function derive(password: string, salt: string) {
  return new Promise<Buffer>((resolve, reject) => scrypt(password, salt, 64, { N: 32768, r: 8, p: 3, maxmem: 64 * 1024 * 1024 }, (err, key) => err ? reject(err) : resolve(key)));
}
export async function hashPassword(password: string) { const salt = randomBytes(16).toString("hex"); return salt + ":" + (await derive(password, salt)).toString("hex"); }
export async function verifyPassword(password: string, stored?: string) {
  const [salt, hash] = stored?.split(":") ?? ["", ""];
  if (!hash) return false;
  const actual = await derive(password, salt); const expected = Buffer.from(hash, "hex");
  return expected.length === actual.length && timingSafeEqual(actual, expected);
}
export function digest(token: string) { return createHash("sha256").update(token).digest("hex"); }

export async function getSession(token?: string) {
  if (!token) return null; const query = await database();
  const rows = await query`SELECT a.id, a.profile FROM accounts a JOIN sessions s ON s.account = a.id WHERE s.digest = ${digest(token)} AND s.expires > ${Date.now()}` as unknown as Row[];
  const row = rows[0] as Row | undefined; return row ? { id: Number(row.id), account: row.profile as Account } : null;
}
export async function removeSession(token?: string) { if (token) { const query = await database(); await query`DELETE FROM sessions WHERE digest = ${digest(token)}`; } }
export async function findAccount(email: string, role: string) { const query = await database(); const rows = await query`SELECT id, password_hash FROM accounts WHERE email = ${email} AND role = ${role}` as unknown as Row[]; return rows[0]; }
export async function createAccount(profile: Account & Record<string, unknown>, passwordHash: string, resume: Buffer | null) { const query = await database(); const rows = await query`INSERT INTO accounts(email, role, profile, password_hash, resume) VALUES (${profile.email}, ${profile.role}, ${profile}, ${passwordHash}, ${resume}) ON CONFLICT(email) DO NOTHING RETURNING id` as unknown as Row[]; return rows[0]; }
export async function createSession(accountId: number, oldToken: string | undefined, lifetime: number) { const query = await database(); const token = randomBytes(32).toString("hex"); await query`DELETE FROM sessions WHERE expires <= ${Date.now()} OR digest = ${digest(oldToken ?? "")}`; await query`INSERT INTO sessions(digest, account, expires) VALUES (${digest(token)}, ${accountId}, ${Date.now() + lifetime * 1000})`; return token; }
export async function loginAttempts(email: string) { const query = await database(); await query`DELETE FROM login_failures WHERE expires <= ${Date.now()}`; const rows = await query`SELECT count FROM login_failures WHERE email = ${email}` as unknown as Row[]; return Number(rows[0]?.count ?? 0); }
export async function recordLoginFailure(email: string) { const query = await database(); await query`INSERT INTO login_failures(email, count, expires) VALUES (${email}, 1, ${Date.now() + 600000}) ON CONFLICT(email) DO UPDATE SET count = login_failures.count + 1, expires = ${Date.now() + 600000}`; }
export async function clearLoginFailures(email: string) { const query = await database(); await query`DELETE FROM login_failures WHERE email = ${email}`; }
export async function saveSchedule(accountId: number, details: unknown, slot: string) { const query = await database(); const rows = await query`INSERT INTO submissions(account, kind, details, slot) VALUES (${accountId}, 'schedule', ${details}, ${slot}) ON CONFLICT(account, slot) DO NOTHING RETURNING id` as unknown as Row[]; return rows.length > 0; }
export async function saveRequest(accountId: number, details: unknown, resume: Buffer) { const query = await database(); await query`INSERT INTO submissions(account, kind, details, resume) VALUES (${accountId}, 'request', ${details}, ${resume})`; }
