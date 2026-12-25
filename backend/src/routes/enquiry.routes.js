import { rateLimit } from "express-rate-limit";
import { Router } from "express";
import { resourceDefinitions } from "../resources/definitions.js";
import { createFirestoreResourceModel } from "../resources/firestore.model.js";
import { validateFields } from "../resources/validation.js";
import { AppError } from "../utils/app-error.js";

const definition = resourceDefinitions.enquiries;
const model = createFirestoreResourceModel(definition);

const enquiryRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler(_request, _response, next) {
    next(
      new AppError(
        429,
        "RATE_LIMIT_EXCEEDED",
        "Too many messages sent. Try again later.",
      ),
    );
  },
});

const router = Router();

router.post("/", enquiryRateLimit, async (request, response) => {
  const values = validateFields(definition.fields, request.body);
  await model.create(values);
  response.status(201).json({ data: { message: "Enquiry received." } });
});

export default router;
