import "dotenv/config";
import { readdir, readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { pool } from "./pool.js";

const migrationsDirectory = fileURLToPath(
  new URL("./migrations/", import.meta.url),
);

async function runMigrations() {
  const client = await pool.connect();

  try {
    await client.query(`
      CREATE TABLE IF NOT EXISTS schema_migrations (
        filename TEXT PRIMARY KEY,
        applied_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
      )
    `);

    const migrationFiles = (await readdir(migrationsDirectory))
      .filter((filename) => filename.endsWith(".sql"))
      .sort();

    for (const filename of migrationFiles) {
      const { rowCount } = await client.query(
        "SELECT filename FROM schema_migrations WHERE filename = $1",
        [filename],
      );

      if (rowCount > 0) {
        continue;
      }

      const migration = await readFile(
        new URL(`./migrations/${filename}`, import.meta.url),
        "utf8",
      );

      await client.query("BEGIN");
      try {
        await client.query(migration);
        await client.query(
          "INSERT INTO schema_migrations (filename) VALUES ($1)",
          [filename],
        );
        await client.query("COMMIT");
        console.log(`Applied migration: ${filename}`);
      } catch (error) {
        await client.query("ROLLBACK");
        throw error;
      }
    }
  } finally {
    client.release();
  }
}

try {
  await runMigrations();
} catch (error) {
  console.error("Database migration failed", {
    code: error.code ?? null,
    message: error.message,
  });
  process.exitCode = 1;
} finally {
  await pool.end();
}
