// Legacy PostgreSQL activity writer retained; active routes use firestore-activity.js.
import { pool } from "../database/pool.js";

export async function logActivity({
  actorEmail,
  action,
  entity,
  entityId,
  details = "",
}) {
  try {
    await pool.query(
      `
        INSERT INTO activity_logs (actor_email, action, entity, entity_id, details)
        VALUES ($1, $2, $3, $4, $5)
      `,
      [
        actorEmail,
        action,
        entity,
        entityId == null ? null : String(entityId),
        String(details).slice(0, 300),
      ],
    );
  } catch (error) {
    console.error("Unable to record activity", { code: error.code ?? null });
  }
}
