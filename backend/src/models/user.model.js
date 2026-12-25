// Legacy PostgreSQL user model retained for the inactive JWT implementation.
import { pool } from "../database/pool.js";

export async function createUser({
  name,
  phone,
  email,
  passwordHash,
  role = "user",
}) {
  const { rows } = await pool.query(
    `
      INSERT INTO users (name, phone, email, password_hash, role)
      VALUES ($1, $2, $3, $4, $5)
      RETURNING id::text AS id, name, phone, email, role,
        created_at AS "createdAt", token_version AS "tokenVersion"
    `,
    [name, phone, email, passwordHash, role],
  );

  return rows[0];
}

export async function findUserByEmail(email) {
  const { rows } = await pool.query(
    `
      SELECT id::text AS id, name, phone, email, role,
        password_hash AS "passwordHash",
        created_at AS "createdAt",
        token_version AS "tokenVersion"
      FROM users
      WHERE email = $1
      LIMIT 1
    `,
    [email],
  );

  return rows[0] ?? null;
}

export async function findUserById(id) {
  const { rows } = await pool.query(
    `
      SELECT id::text AS id, name, phone, email, role,
        created_at AS "createdAt",
        token_version AS "tokenVersion"
      FROM users
      WHERE id = $1
      LIMIT 1
    `,
    [id],
  );

  return rows[0] ?? null;
}

export async function revokeUserSessions(id) {
  await pool.query(
    "UPDATE users SET token_version = token_version + 1 WHERE id = $1",
    [id],
  );
}

const publicColumns = `id::text AS id, name, phone, email, role,
  created_at AS "createdAt"`;

export async function listUsersPaged({ page, pageSize, search, status }) {
  const conditions = [];
  const params = [];

  if (search) {
    params.push(`%${search.replace(/[\\%_]/g, "\\$&")}%`);
    conditions.push(
      `(name ILIKE $${params.length} OR email ILIKE $${params.length} OR phone ILIKE $${params.length})`,
    );
  }

  if (status === "admin" || status === "user") {
    params.push(status);
    conditions.push(`role = $${params.length}`);
  }

  const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
  const { rows: countRows } = await pool.query(
    `SELECT COUNT(*)::int AS total FROM users ${where}`,
    params,
  );
  const { rows } = await pool.query(
    `SELECT ${publicColumns} FROM users ${where}
     ORDER BY created_at DESC, id DESC
     LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
    [...params, pageSize, (page - 1) * pageSize],
  );

  return { items: rows, total: countRows[0].total, page, pageSize };
}

export async function getPublicUser(id) {
  const { rows } = await pool.query(
    `SELECT ${publicColumns} FROM users WHERE id = $1`,
    [id],
  );
  return rows[0] ?? null;
}

export async function updateUser(id, { name, phone, email, role, passwordHash }) {
  const { rows } = await pool.query(
    `
      UPDATE users
      SET name = $2, phone = $3, email = $4, role = $5,
        password_hash = COALESCE($6, password_hash),
        token_version = token_version + CASE WHEN $6::text IS NULL THEN 0 ELSE 1 END
      WHERE id = $1
      RETURNING ${publicColumns}
    `,
    [id, name, phone, email, role, passwordHash ?? null],
  );
  return rows[0] ?? null;
}

export async function deleteUser(id) {
  const { rowCount } = await pool.query("DELETE FROM users WHERE id = $1", [
    id,
  ]);
  return rowCount > 0;
}
