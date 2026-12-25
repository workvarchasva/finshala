import { FieldValue } from "firebase-admin/firestore";
import { getFirestoreDb } from "../config/firebase.js";

export async function logFirestoreActivity({
  actorEmail,
  action,
  entity,
  entityId,
  details = "",
}) {
  try {
    await getFirestoreDb().collection("activity_logs").add({
      actorEmail,
      action,
      entity,
      entityId: entityId == null ? null : String(entityId),
      details: String(details).slice(0, 300),
      createdAt: FieldValue.serverTimestamp(),
    });
  } catch (error) {
    console.error("Unable to record Firestore activity", {
      code: error.code ?? null,
    });
  }
}
