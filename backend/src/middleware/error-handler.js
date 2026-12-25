import { STATUS_CODES } from "node:http";
import { AppError } from "../utils/app-error.js";

function normalizeError(error) {
  if (error instanceof AppError) {
    return error;
  }

  if (!error || typeof error !== "object") {
    return new AppError(
      500,
      "INTERNAL_SERVER_ERROR",
      "An unexpected error occurred.",
    );
  }

  if (error.type === "entity.parse.failed") {
    return new AppError(
      400,
      "INVALID_JSON",
      "Request body must contain valid JSON.",
    );
  }

  if (error.type === "entity.too.large") {
    return new AppError(413, "PAYLOAD_TOO_LARGE", "Request body is too large.");
  }

  if (error.code === "23505") {
    return new AppError(
      409,
      "ACCOUNT_CONFLICT",
      "An account with those details already exists.",
    );
  }

  if (
    error.code === "auth/email-already-exists" ||
    error.code === "auth/phone-number-already-exists"
  ) {
    return new AppError(
      409,
      "ACCOUNT_CONFLICT",
      "An account with those details already exists.",
    );
  }

  if (["auth/invalid-email", "auth/weak-password"].includes(error.code)) {
    return new AppError(400, "INVALID_ACCOUNT_DETAILS", "The account details are invalid.");
  }

  if (error.code === "auth/user-not-found") {
    return new AppError(404, "USER_NOT_FOUND", "User not found.");
  }

  if ([5, "not-found", "NOT_FOUND"].includes(error.code)) {
    return new AppError(
      500,
      "FIRESTORE_DATABASE_NOT_FOUND",
      "The configured Firestore database was not found. Create it or set FIRESTORE_DATABASE_ID to an existing database ID.",
    );
  }

  if ([14, "unavailable", "UNAVAILABLE"].includes(error.code)) {
    return new AppError(
      503,
      "FIRESTORE_UNAVAILABLE",
      "Firebase services are temporarily unavailable.",
    );
  }

  if ([7, "permission-denied", "PERMISSION_DENIED"].includes(error.code)) {
    return new AppError(
      500,
      "FIREBASE_PERMISSION_ERROR",
      "The Firebase service account does not have the required permissions.",
    );
  }

  if (error.code === "23503") {
    return new AppError(
      409,
      "RESOURCE_CONFLICT",
      "The requested resource conflicts with existing data.",
    );
  }

  if (error.code === "22P02") {
    return new AppError(
      400,
      "INVALID_INPUT",
      "A request value has an invalid format.",
    );
  }

  if (
    error.message ===
    "SASL: SCRAM-SERVER-FIRST-MESSAGE: client password must be a string"
  ) {
    return new AppError(
      503,
      "DATABASE_CONFIGURATION_ERROR",
      "Database credentials are not configured.",
    );
  }

  if (
    (typeof error.code === "string" && error.code.startsWith("08")) ||
    ["28P01", "3D000", "57P01", "57P02", "57P03"].includes(error.code) ||
    ["ECONNREFUSED", "ECONNRESET", "ETIMEDOUT", "ENOTFOUND"].includes(
      error.code,
    )
  ) {
    return new AppError(
      503,
      "DATABASE_UNAVAILABLE",
      "The database is temporarily unavailable.",
    );
  }

  if (
    Number.isInteger(error.status) &&
    error.status >= 400 &&
    error.status <= 599
  ) {
    const statusCode = error.status;
    return new AppError(
      statusCode,
      `HTTP_${statusCode}`,
      statusCode < 500 ? error.message : "Internal server error.",
    );
  }

  return new AppError(
    500,
    "INTERNAL_SERVER_ERROR",
    "An unexpected error occurred.",
  );
}

export function errorHandler(error, _request, response, next) {
  if (response.headersSent) {
    next(error);
    return;
  }

  const normalizedError = normalizeError(error);
  const statusCode = normalizedError.statusCode;

  if (statusCode >= 500) {
    const errorDetails =
      error && typeof error === "object" ? error : { name: typeof error };
    console.error("Unhandled API error", {
      code: errorDetails.code ?? null,
      name: errorDetails.name ?? "Error",
    });
  }

  response.status(statusCode).json({
    error: {
      code: normalizedError.code,
      statusCode,
      status: STATUS_CODES[statusCode] ?? "Error",
      message: normalizedError.message,
      ...(normalizedError.details && { details: normalizedError.details }),
    },
  });
}
