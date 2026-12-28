import postgres from "postgres";
import { readFile } from "node:fs/promises";
if (!process.env.DATABASE_URL) throw Error("Set DATABASE_URL");
const sql = postgres(process.env.DATABASE_URL, { prepare: false });
try {
  await sql.unsafe(await readFile("supabase/migrations/001_store.sql", "utf8"));
} finally {
  await sql.end();
}
