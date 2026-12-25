// Legacy PostgreSQL/JWT controller retained; active auth routes use firebase-auth.controller.js.
import { revokeUserSessions } from "../models/user.model.js";
import { authCookieName, getAuthCookieOptions } from "../config/security.js";
import { logActivity } from "../resources/activity.js";
import { loginUser, registerUser } from "../services/user.service.js";

function attachSession(response, token) {
  response.cookie(authCookieName, token, getAuthCookieOptions());
}

export async function register(request, response) {
  const { user, token } = await registerUser(request.body);
  attachSession(response, token);
  await logActivity({ actorEmail: user.email, action: "register", entity: "Session", entityId: user.id });
  response.status(201).json({ data: { user } });
}

export async function login(request, response) {
  const { user, token } = await loginUser(request.body);
  attachSession(response, token);
  await logActivity({ actorEmail: user.email, action: "login", entity: "Session", entityId: user.id });
  response.status(200).json({ data: { user } });
}

export async function currentUser(request, response) {
  response.status(200).json({ data: { user: request.auth.user } });
}

export async function logout(request, response) {
  await revokeUserSessions(request.auth.userId);
  response.clearCookie(authCookieName, getAuthCookieOptions());
  response.status(200).json({ data: { message: "Signed out." } });
}
