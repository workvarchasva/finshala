import "dotenv/config";
import bcrypt from "bcryptjs";
import { pool } from "./pool.js";

const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
const password = process.env.ADMIN_PASSWORD;

if (!email || !password) {
  console.log("ADMIN_EMAIL/ADMIN_PASSWORD not set; skipping admin seed.");
  await pool.end();
} else {
  try {
    if (Buffer.byteLength(password, "utf8") < 6 || Buffer.byteLength(password, "utf8") > 72) {
      throw new Error("ADMIN_PASSWORD must be 6-72 bytes.");
    }

    const passwordHash = await bcrypt.hash(password, 12);
    await pool.query(
      `
        INSERT INTO users (name, phone, email, password_hash, role)
        VALUES ('Administrator', $3, $1, $2, 'admin')
        ON CONFLICT (email) DO UPDATE
          SET role = 'admin', password_hash = EXCLUDED.password_hash,
              token_version = users.token_version + 1
      `,
      [email, passwordHash, process.env.ADMIN_PHONE || "+910000000000"],
    );
    console.log(`Admin account ready: ${email}`);
  } catch (error) {
    console.error("Unable to seed admin account", { message: error.message });
    process.exitCode = 1;
  } finally {
    await pool.end();
  }
}
