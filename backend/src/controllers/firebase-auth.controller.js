import { authCookieName, getAuthCookieOptions } from "../config/security.js";
import { logFirestoreActivity } from "../resources/firestore-activity.js";
import {
  loginWithFirebase,
  registerWithFirebase,
  revokeFirebaseSessions,
} from "../services/firebase-auth.service.js";
import { AppError } from "../utils/app-error.js";

function validateCredentials(input, isRegistration) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new AppError(400, "INVALID_REQUEST_BODY", "Request body must be a JSON object.");
  }

  const name = isRegistration && typeof input.name === "string" ? input.name.trim() : "";
  const phone = isRegistration && typeof input.phone === "string" ? input.phone.trim() : "";
  const email = typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";
  const errors = [];

  if (isRegistration && (name.length < 1 || name.length > 120)) {
    errors.push({ field: "name", message: "Name must be between 1 and 120 characters." });
  }
  if (isRegistration) {
    const digits = phone.match(/\d/g)?.length ?? 0;
    if (
      phone.length > 30 ||
      !/^\+?[0-9\s().-]+$/.test(phone) ||
      digits < 7 ||
      digits > 15
    ) {
      errors.push({ field: "phone", message: "Enter a valid phone number." });
    }
  }
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ field: "email", message: "Enter a valid email address." });
  }
  if (Buffer.byteLength(password, "utf8") < 6) {
    errors.push({ field: "password", message: "Password must be at least 6 characters." });
  } else if (Buffer.byteLength(password, "utf8") > 72) {
    errors.push({ field: "password", message: "Password is too long." });
  }

  if (errors.length) {
    throw new AppError(400, "VALIDATION_ERROR", "One or more fields are invalid.", errors);
  }
  return { name, phone, email, password };
}

function attachSession(response, sessionCookie) {
  response.cookie(authCookieName, sessionCookie, getAuthCookieOptions());
}

export async function register(request, response) {
  const account = await registerWithFirebase(validateCredentials(request.body, true));
  attachSession(response, account.sessionCookie);
  await logFirestoreActivity({
    actorEmail: account.user.email,
    action: "register",
    entity: "Session",
    entityId: account.user.id,
  });
  response.status(201).json({ data: { user: account.user } });
}

export async function login(request, response) {
  const account = await loginWithFirebase(validateCredentials(request.body, false));
  attachSession(response, account.sessionCookie);
  await logFirestoreActivity({
    actorEmail: account.user.email,
    action: "login",
    entity: "Session",
    entityId: account.user.id,
  });
  response.status(200).json({ data: { user: account.user } });
}

export async function currentUser(request, response) {
  response.status(200).json({ data: { user: request.auth.user } });
}

export async function logout(request, response) {
  await revokeFirebaseSessions(request.auth.userId);
  response.clearCookie(authCookieName, getAuthCookieOptions());
  response.status(200).json({ data: { message: "Signed out." } });
}
