import {
  authCookieName,
  getAuthCookieOptions,
} from "../config/security.js";
import { verifyFirebaseSession } from "../services/firebase-auth.service.js";
import { AppError } from "../utils/app-error.js";

function authenticationRequired() {
  return new AppError(
    401,
    "AUTHENTICATION_REQUIRED",
    "Please sign in to continue.",
  );
}

export async function requireFirebaseAuth(request, response, next) {
  const cookie = request.cookies[authCookieName];
  if (!cookie) throw authenticationRequired();

  const session = await verifyFirebaseSession(cookie);
  if (!session) {
    response.clearCookie(authCookieName, getAuthCookieOptions());
    throw authenticationRequired();
  }

  request.auth = session;
  return next();
}

export function requireFirebaseRole(...allowedRoles) {
  return (request, _response, next) => {
    if (!allowedRoles.includes(request.auth?.role)) {
      throw new AppError(
        403,
        "FORBIDDEN",
        "You do not have permission to perform this action.",
      );
    }

    next();
  };
}
