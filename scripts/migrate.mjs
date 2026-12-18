import { readdir, readFile } from "node:fs/promises";
import pg from "pg";

const db = new pg.Client();
await db.connect();
try {
  // Un solo processo applica le migrazioni durante avvii o deploy simultanei.
  await db.query("BEGIN");
  await db.query("SELECT pg_advisory_xact_lock(7042301)");
  await db.query(
    "CREATE TABLE IF NOT EXISTS migrations (name text PRIMARY KEY, applied_at timestamptz DEFAULT now())",
  );
  const directory = new URL("../db/", import.meta.url);
  const files = (await readdir(directory))
    .filter((name) => /^\d+[-\w]*\.sql$/.test(name))
    .sort();
  for (const name of files) {
    const applied = await db.query("SELECT 1 FROM migrations WHERE name = $1", [
      name,
    ]);
    if (applied.rowCount) continue;
    await db.query(await readFile(new URL(name, directory), "utf8"));
    await db.query("INSERT INTO migrations(name) VALUES ($1)", [name]);
    console.log("Migrazione applicata:", name);
  }
  await db.query("COMMIT");
} catch (error) {
  await db.query("ROLLBACK");
  throw error;
} finally {
  await db.end();
}
