import app from "./app.js";
import { getJwtKey } from "./config/security.js";
import { pool } from "./database/pool.js";

const port = Number(process.env.PORT) || 5001;

try {
  getJwtKey();
  await pool.query("SELECT 1");

  const server = app.listen(port);
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });

  console.log(`Finshala API listening on port ${port}`);

  for (const signal of ["SIGTERM", "SIGINT"]) {
    process.once(signal, () => {
      server.close(async () => {
        await pool.end();
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 10_000).unref();
    });
  }
} catch (error) {
  console.error("Unable to start the Finshala API", {
    code: error.code ?? null,
    message:
      error.code === "ECONNREFUSED"
        ? "Could not connect to PostgreSQL."
        : error.message,
  });
  await pool.end();
  process.exitCode = 1;
}
