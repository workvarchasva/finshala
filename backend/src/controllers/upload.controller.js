import { logFirestoreActivity } from "../resources/firestore-activity.js";
import { storeImage } from "../services/storage.service.js";
import { AppError } from "../utils/app-error.js";

export async function uploadImage(request, response) {
  if (!Buffer.isBuffer(request.body) || request.body.length === 0) {
    throw new AppError(
      415,
      "UNSUPPORTED_IMAGE",
      "Send the image as the raw request body (JPEG, PNG, WebP or GIF, max 5 MB).",
    );
  }

  const { url, storage } = await storeImage(request.body);
  await logFirestoreActivity({
    actorEmail: request.auth.user.email,
    action: "upload",
    entity: "Image",
    details: url,
  });
  response.status(201).json({ data: { url, storage } });
}
