import express, { Router } from "express";
import {
  createUserAccount,
  deleteUserAccount,
  getUser,
  getUsers,
  updateUserAccount,
} from "../controllers/firebase-admin.controller.js";
import { createResourceController } from "../controllers/resource.controller.js";
import { uploadImage } from "../controllers/upload.controller.js";
import {
  requireFirebaseAuth,
  requireFirebaseRole,
} from "../middleware/require-firebase-auth.js";
import { resourceDefinitions } from "../resources/definitions.js";
import { createFirestoreResourceModel } from "../resources/firestore.model.js";
import { acceptedImageTypes } from "../services/storage.service.js";

const router = Router();

router.use(requireFirebaseAuth, requireFirebaseRole("admin"));

router.post(
  "/uploads",
  express.raw({ type: acceptedImageTypes, limit: "5mb" }),
  uploadImage,
);

router.get("/users", getUsers);
router.post("/users", createUserAccount);
router.get("/users/:id", getUser);
router.put("/users/:id", updateUserAccount);
router.delete("/users/:id", deleteUserAccount);

for (const [path, definition] of Object.entries(resourceDefinitions)) {
  const controller = createResourceController(
    definition,
    createFirestoreResourceModel(definition),
  );
  const resourceRouter = Router();

  resourceRouter.get("/", controller.list);
  resourceRouter.get("/:id", controller.get);
  if (!definition.readOnly) {
    resourceRouter.post("/", controller.create);
    resourceRouter.put("/:id", controller.update);
    resourceRouter.delete("/:id", controller.remove);
  }

  router.use(`/${path}`, resourceRouter);
}

export default router;
