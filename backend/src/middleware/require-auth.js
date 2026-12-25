// Legacy JWT middleware retained; active routes use require-firebase-auth.js.
import { errors as joseErrors, jwtVerify } from "jose";
import { findUserById } from "../models/user.model.js";
import {
  authCookieName,
  getAuthCookieOptions,
  getJwtKey,
} from "../config/security.js";
import { AppError } from "../utils/app-error.js";

function authenticationRequired() {
  return new AppError(
    401,
    "AUTHENTICATION_REQUIRED",
    "Please sign in to continue.",
  );
}

export async function requireAuth(request, response, next) {
  const token = request.cookies[authCookieName];

  if (!token) {
    throw authenticationRequired();
  }

  let payload;
  try {
    ({ payload } = await jwtVerify(token, getJwtKey(), {
      algorithms: ["HS256"],
      issuer: "finshala-api",
      audience: "finshala-web",
    }));
  } catch (error) {
    if (error instanceof joseErrors.JOSEError) {
      response.clearCookie(authCookieName, getAuthCookieOptions());
      throw authenticationRequired();
    }
    throw error;
  }

  if (
    typeof payload.sub !== "string" ||
    !Number.isInteger(payload.tokenVersion)
  ) {
    throw authenticationRequired();
  }

  const user = await findUserById(payload.sub);
  if (!user || user.tokenVersion !== payload.tokenVersion) {
    response.clearCookie(authCookieName, getAuthCookieOptions());
    throw authenticationRequired();
  }

  request.auth = {
    userId: user.id,
    role: user.role,
    user: {
      id: user.id,
      name: user.name,
      phone: user.phone,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
    },
  };

  return next();
}

export function requireRole(...allowedRoles) {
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
