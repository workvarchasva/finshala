import { rateLimit } from "express-rate-limit";
import { Router } from "express";
import {
  currentUser,
  login,
  logout,
  register,
} from "../controllers/firebase-auth.controller.js";
import { requireFirebaseAuth } from "../middleware/require-firebase-auth.js";
import { AppError } from "../utils/app-error.js";

const authRateLimit = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-8",
  legacyHeaders: false,
  handler(_request, _response, next) {
    next(
      new AppError(
        429,
        "RATE_LIMIT_EXCEEDED",
        "Too many authentication attempts. Try again later.",
      ),
    );
  },
});

const router = Router();

router.post("/register", authRateLimit, register);
router.post("/login", authRateLimit, login);
router.get("/me", requireFirebaseAuth, currentUser);
router.post("/logout", requireFirebaseAuth, logout);

export default router;
