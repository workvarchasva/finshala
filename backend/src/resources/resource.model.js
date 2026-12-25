// Legacy PostgreSQL resource model retained; active routes use firestore.model.js.
import { pool } from "../database/pool.js";
import { toColumn } from "./validation.js";

export function createResourceModel(definition) {
  const { table, fields, searchFields = [], filterField, listOmit = [] } = definition;
  const known = new Map(fields.map((field) => [field.name, toColumn(field.name)]));
  const timestamps = definition.hasUpdatedAt === false
    ? 'created_at AS "createdAt"'
    : 'created_at AS "createdAt", updated_at AS "updatedAt"';

  function select(omit = []) {
    const columns = fields
      .filter(({ name }) => !omit.includes(name))
      .map(({ name }) => `${known.get(name)} AS "${name}"`);
    return `id::text AS id, ${columns.join(", ")}, ${timestamps}`;
  }

  async function list({ page, pageSize, search, status }) {
    const conditions = [];
    const params = [];

    if (search && searchFields.length > 0) {
      params.push(`%${search.replace(/[\\%_]/g, "\\$&")}%`);
      const slot = `$${params.length}`;
      conditions.push(
        `(${searchFields.map((name) => `${known.get(name)}::text ILIKE ${slot}`).join(" OR ")})`,
      );
    }

    if (status && filterField) {
      params.push(status);
      conditions.push(`${known.get(filterField)} = $${params.length}`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    const order = definition.orderBy ?? "created_at DESC, id DESC";
    const [{ rows: count }, { rows }] = await Promise.all([
      pool.query(`SELECT COUNT(*)::int AS total FROM ${table} ${where}`, params),
      pool.query(
        `SELECT ${select(listOmit)} FROM ${table} ${where}
       ORDER BY ${order} LIMIT $${params.length + 1} OFFSET $${params.length + 2}`,
        [...params, pageSize, (page - 1) * pageSize],
      ),
    ]);

    return { items: rows, total: count[0].total, page, pageSize };
  }

  async function get(id) {
    const { rows } = await pool.query(`SELECT ${select()} FROM ${table} WHERE id = $1`, [id]);
    return rows[0] ?? null;
  }

  async function findBy(name, value) {
    if (!known.has(name)) throw new Error(`Unknown field ${name}`);
    const { rows } = await pool.query(
      `SELECT ${select()} FROM ${table} WHERE ${known.get(name)} = $1 LIMIT 1`,
      [value],
    );
    return rows[0] ?? null;
  }

  async function create(values) {
    const names = Object.keys(values).filter((name) => known.has(name));
    const { rows } = await pool.query(
      `INSERT INTO ${table} (${names.map((name) => known.get(name)).join(", ")})
       VALUES (${names.map((_, index) => `$${index + 1}`).join(", ")})
       RETURNING ${select()}`,
      names.map((name) => values[name]),
    );
    return rows[0];
  }

  async function update(id, values) {
    const names = Object.keys(values).filter((name) => known.has(name));
    const assignments = names.map((name, index) => `${known.get(name)} = $${index + 2}`);
    if (definition.hasUpdatedAt !== false) assignments.push("updated_at = NOW()");
    const { rows } = await pool.query(
      `UPDATE ${table} SET ${assignments.join(", ")} WHERE id = $1 RETURNING ${select()}`,
      [id, ...names.map((name) => values[name])],
    );
    return rows[0] ?? null;
  }

  async function remove(id) {
    const { rowCount } = await pool.query(`DELETE FROM ${table} WHERE id = $1`, [id]);
    return rowCount > 0;
  }

  return { list, get, findBy, create, update, remove };
}
