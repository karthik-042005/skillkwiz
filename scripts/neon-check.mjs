import { neon } from "@neondatabase/serverless";

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is not configured");
const sql = neon(process.env.DATABASE_URL);
const result = await sql`SELECT 1 AS ok`;
const counts = await sql`SELECT
  (SELECT count(*) FROM accounts) AS accounts,
  (SELECT count(*) FROM sessions) AS sessions,
  (SELECT count(*) FROM submissions) AS submissions`;
console.log(JSON.stringify({ connected: result[0].ok === 1, ...counts[0] }));
