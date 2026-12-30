import { DatabaseSync } from "node:sqlite";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured");
const sqlitePath = join(process.env.SKILLKWIZ_DATA_DIR || join(process.cwd(), ".skillkwiz"), "accounts.sqlite");
if (!existsSync(sqlitePath)) throw new Error(`SQLite file not found: ${sqlitePath}`);

const sqlite = new DatabaseSync(sqlitePath, { readOnly: true });
const sql = neon(process.env.DATABASE_URL);
await sql`CREATE TABLE IF NOT EXISTS accounts (id BIGINT PRIMARY KEY, email TEXT NOT NULL UNIQUE, role TEXT NOT NULL, profile JSONB NOT NULL, password_hash TEXT NOT NULL, resume BYTEA)`;
await sql`CREATE TABLE IF NOT EXISTS sessions (digest TEXT PRIMARY KEY, account BIGINT NOT NULL REFERENCES accounts(id), expires BIGINT NOT NULL)`;
await sql`CREATE TABLE IF NOT EXISTS submissions (id BIGINT PRIMARY KEY, account BIGINT NOT NULL REFERENCES accounts(id), kind TEXT NOT NULL, details JSONB NOT NULL, slot TIMESTAMPTZ, resume BYTEA, created_at TIMESTAMPTZ DEFAULT CURRENT_TIMESTAMP, UNIQUE(account, slot))`;
await sql`CREATE TABLE IF NOT EXISTS login_failures (email TEXT PRIMARY KEY, count INTEGER NOT NULL, expires BIGINT NOT NULL)`;

const accounts = sqlite.prepare("SELECT id, email, role, profile, password_hash, resume FROM accounts").all();
for (const row of accounts) await sql`INSERT INTO accounts (id,email,role,profile,password_hash,resume) VALUES (${row.id},${row.email},${row.role},${JSON.parse(row.profile)},${row.password_hash},${row.resume}) ON CONFLICT (id) DO NOTHING`;
const sessions = sqlite.prepare("SELECT digest, account, expires FROM sessions").all();
for (const row of sessions) await sql`INSERT INTO sessions (digest,account,expires) VALUES (${row.digest},${row.account},${row.expires}) ON CONFLICT (digest) DO NOTHING`;
const submissions = sqlite.prepare("SELECT id, account, kind, details, slot, resume, created_at FROM submissions").all();
for (const row of submissions) await sql`INSERT INTO submissions (id,account,kind,details,slot,resume,created_at) VALUES (${row.id},${row.account},${row.kind},${JSON.parse(row.details)},${row.slot},${row.resume},${row.created_at}) ON CONFLICT (id) DO NOTHING`;
const failures = sqlite.prepare("SELECT email, count, expires FROM login_failures").all();
for (const row of failures) await sql`INSERT INTO login_failures (email,count,expires) VALUES (${row.email},${row.count},${row.expires}) ON CONFLICT (email) DO NOTHING`;
console.log(JSON.stringify({ accounts: accounts.length, sessions: sessions.length, submissions: submissions.length, loginFailures: failures.length }));
