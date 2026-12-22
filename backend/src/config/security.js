import "dotenv/config";
import { AppError } from "../utils/app-error.js";

export const allowedOrigins = (
  process.env.FRONTEND_ORIGIN || "http://localhost:5173,http://127.0.0.1:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

export const roles = ["admin", "user"];

export const authCookieName = "finshala_session";

export function getAuthCookieOptions() {
  return {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/api",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  };
}

export function getJwtKey() {
  const secret = process.env.JWT_SECRET;

  if (!secret || Buffer.byteLength(secret, "utf8") < 32) {
    throw new AppError(
      500,
      "AUTH_CONFIGURATION_ERROR",
      "JWT_SECRET must contain at least 32 bytes.",
    );
  }

  return new TextEncoder().encode(secret);
}
