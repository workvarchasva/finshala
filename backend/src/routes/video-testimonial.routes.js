import { Router } from "express";
import { cachePublic } from "../middleware/cache-public.js";
import { resourceDefinitions } from "../resources/definitions.js";
import { createFirestoreResourceModel } from "../resources/firestore.model.js";
import { parseListQuery } from "../resources/validation.js";

const model = createFirestoreResourceModel(resourceDefinitions["video-testimonials"]);
const router = Router();

router.use(cachePublic);

router.get("/", async (request, response) => {
  const query = parseListQuery(request.query);
  const data = await model.list({ ...query, search: "", status: "published" });
  response.status(200).json({ data });
});

export default router;
