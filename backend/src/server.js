import app from "./app.js";
import { initializeFirebaseAdmin } from "./config/firebase.js";

const port = Number(process.env.PORT) || 5001;

try {
  initializeFirebaseAdmin();

  const server = app.listen(port);
  await new Promise((resolve, reject) => {
    server.once("listening", resolve);
    server.once("error", reject);
  });

  console.log(`Finshala API listening on port ${port}`);

  for (const signal of ["SIGTERM", "SIGINT"]) {
    process.once(signal, () => {
      server.close(async () => {
        process.exit(0);
      });
      setTimeout(() => process.exit(1), 10_000).unref();
    });
  }
} catch (error) {
  console.error("Unable to start the Finshala API", {
    code: error.code ?? null,
    message: error.message,
  });
  process.exitCode = 1;
}
