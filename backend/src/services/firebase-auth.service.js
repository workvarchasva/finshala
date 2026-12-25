import { FieldValue } from "firebase-admin/firestore";
import { getFirebaseAuth, getFirestoreDb } from "../config/firebase.js";
import { AppError } from "../utils/app-error.js";

const SESSION_DURATION_MS = 7 * 24 * 60 * 60 * 1000;
const adminEmails = new Set(
  (process.env.FIREBASE_ADMIN_EMAILS || "")
    .split(",")
    .map((email) => email.trim().toLowerCase())
    .filter(Boolean),
);

function apiKey() {
  if (!process.env.FIREBASE_API_KEY) {
    throw new AppError(
      500,
      "FIREBASE_CONFIGURATION_ERROR",
      "Set FIREBASE_API_KEY in the backend environment to enable email and password sign-in.",
    );
  }
  return process.env.FIREBASE_API_KEY;
}

function authError(message) {
  const code = message?.split(" : ")[0] ?? "";
  if (["EMAIL_EXISTS", "EMAIL_ALREADY_EXISTS"].includes(code)) {
    return new AppError(409, "ACCOUNT_CONFLICT", "An account with that email already exists.");
  }
  if (["EMAIL_NOT_FOUND", "INVALID_PASSWORD", "INVALID_LOGIN_CREDENTIALS"].includes(code)) {
    return new AppError(401, "INVALID_CREDENTIALS", "Email or password is incorrect.");
  }
  if (code === "USER_DISABLED") {
    return new AppError(403, "ACCOUNT_DISABLED", "This account has been disabled.");
  }
  if (code === "WEAK_PASSWORD") {
    return new AppError(400, "WEAK_PASSWORD", "Password must be at least 6 characters.");
  }
  if (code === "INVALID_EMAIL") {
    return new AppError(400, "INVALID_EMAIL", "Enter a valid email address.");
  }
  return new AppError(
    503,
    "FIREBASE_AUTH_UNAVAILABLE",
    "Firebase Authentication is temporarily unavailable.",
  );
}

async function identityToolkit(action, body) {
  let response;
  try {
    response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:${action}?key=${encodeURIComponent(apiKey())}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...body, returnSecureToken: true }),
      },
    );
  } catch {
    throw new AppError(
      503,
      "FIREBASE_AUTH_UNAVAILABLE",
      "Unable to reach Firebase Authentication.",
    );
  }

  let payload;
  try {
    payload = await response.json();
  } catch {
    throw new AppError(
      503,
      "FIREBASE_AUTH_UNAVAILABLE",
      "Firebase Authentication returned an invalid response.",
    );
  }

  if (!response.ok) throw authError(payload?.error?.message);
  return payload;
}

function serializeProfile(snapshot) {
  if (!snapshot.exists) return null;
  const profile = snapshot.data();
  return {
    id: snapshot.id,
    name: profile.name ?? "",
    phone: profile.phone ?? "",
    email: profile.email ?? "",
    role: profile.role === "admin" ? "admin" : "user",
    createdAt: profile.createdAt?.toDate?.().toISOString() ?? profile.createdAt ?? null,
  };
}

async function storeUserProfile({ uid, name, phone, email }) {
  const normalizedEmail = email.toLowerCase();
  const role = adminEmails.has(normalizedEmail) ? "admin" : "user";
  const profileRef = getFirestoreDb().collection("users").doc(uid);
  const existing = await profileRef.get();

  await profileRef.set(
    {
      name,
      phone,
      email: normalizedEmail,
      role,
      ...(existing.exists ? {} : { createdAt: FieldValue.serverTimestamp() }),
      updatedAt: FieldValue.serverTimestamp(),
    },
    { merge: true },
  );

  return serializeProfile(await profileRef.get());
}

export async function registerWithFirebase({ name, phone, email, password }) {
  const account = await identityToolkit("signUp", {
    email,
    password,
    displayName: name,
  });

  try {
    await getFirebaseAuth().updateUser(account.localId, { displayName: name });
    const user = await storeUserProfile({
      uid: account.localId,
      name,
      phone,
      email: account.email ?? email,
    });
    const sessionCookie = await getFirebaseAuth().createSessionCookie(account.idToken, {
      expiresIn: SESSION_DURATION_MS,
    });
    return { user, sessionCookie };
  } catch (error) {
    const cleanupResults = await Promise.allSettled([
      getFirebaseAuth().deleteUser(account.localId),
      getFirestoreDb().collection("users").doc(account.localId).delete(),
    ]);
    if (cleanupResults.some((result) => result.status === "rejected")) {
      console.error("Unable to fully roll back Firebase registration", {
        uid: account.localId,
      });
    }
    throw error;
  }
}

export async function loginWithFirebase({ email, password }) {
  const account = await identityToolkit("signInWithPassword", { email, password });
  let snapshot = await getFirestoreDb().collection("users").doc(account.localId).get();

  if (!snapshot.exists) {
    const authUser = await getFirebaseAuth().getUser(account.localId);
    await storeUserProfile({
      uid: account.localId,
      name: authUser.displayName ?? "",
      phone: "",
      email: account.email ?? email,
    });
    snapshot = await getFirestoreDb().collection("users").doc(account.localId).get();
  }

  const sessionCookie = await getFirebaseAuth().createSessionCookie(account.idToken, {
    expiresIn: SESSION_DURATION_MS,
  });
  return { user: serializeProfile(snapshot), sessionCookie };
}

export async function verifyFirebaseSession(cookie) {
  try {
    const decoded = await getFirebaseAuth().verifySessionCookie(cookie, true);
    const profileSnapshot = await getFirestoreDb()
      .collection("users")
      .doc(decoded.uid)
      .get();
    const user = serializeProfile(profileSnapshot);
    if (!user) return null;
    return { userId: user.id, role: user.role, user };
  } catch (error) {
    if (typeof error.code === "string" && error.code.startsWith("auth/")) {
      return null;
    }
    throw error;
  }
}

export async function revokeFirebaseSessions(uid) {
  await getFirebaseAuth().revokeRefreshTokens(uid);
}
