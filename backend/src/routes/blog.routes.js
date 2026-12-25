import { Router } from "express";
import { cachePublic } from "../middleware/cache-public.js";
import { resourceDefinitions } from "../resources/definitions.js";
import { createFirestoreResourceModel } from "../resources/firestore.model.js";
import { parseListQuery } from "../resources/validation.js";
import { buildBlogSeo } from "../services/seo.service.js";
import { AppError } from "../utils/app-error.js";

const model = createFirestoreResourceModel(resourceDefinitions.blogs);
const router = Router();

router.use(cachePublic);

router.get("/", async (request, response) => {
  const query = parseListQuery(request.query);
  const data = await model.list({ ...query, status: "published" });
  response.status(200).json({ data });
});

router.get("/:slug", async (request, response) => {
  const blog = await model.findBy("slug", request.params.slug);
  if (!blog || blog.status !== "published") {
    throw new AppError(404, "RESOURCE_NOT_FOUND", "Blog not found.");
  }
  response.status(200).json({ data: { item: blog, seo: buildBlogSeo(blog) } });
});

export default router;
