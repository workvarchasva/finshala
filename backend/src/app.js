import "dotenv/config";
import cors from "cors";
import cookieParser from "cookie-parser";
import express from "express";
import helmet from "helmet";
import { uploadDirectory } from "./services/storage.service.js";
import { allowedOrigins } from "./config/security.js";
import { verifySameOrigin } from "./middleware/verify-same-origin.js";
import apiRouter from "./routes/index.js";
import { errorHandler } from "./middleware/error-handler.js";
import { notFound } from "./middleware/not-found.js";

const app = express();

app.set("trust proxy", 1);

app.use(helmet());
app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, origin || false);
        return;
      }

      callback(null, false);
    },
    credentials: true,
  }),
);
app.use(
  "/uploads",
  express.static(uploadDirectory, { maxAge: "30d", immutable: true, index: false }),
);
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use("/api", verifySameOrigin);
app.use("/api", apiRouter);
app.use(notFound);
app.use(errorHandler);

export default app;
