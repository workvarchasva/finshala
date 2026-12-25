import "dotenv/config";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { cert, getApps, initializeApp } from "firebase-admin/app";
import { getAuth } from "firebase-admin/auth";
import { getFirestore } from "firebase-admin/firestore";
import { AppError } from "../utils/app-error.js";

let firebaseApp;
const backendDirectory = fileURLToPath(new URL("../../", import.meta.url));

function firebaseCredentials() {
  const projectId = process.env.FIREBASE_PROJECT_ID;
  const serviceAccountPath = process.env.FIREBASE_SERVICE_ACCOUNT_PATH;
  const clientEmail = process.env.FIREBASE_CLIENT_EMAIL;
  const privateKey = process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n");

  const missing = [];
  if (!projectId) missing.push("FIREBASE_PROJECT_ID");
  if (!serviceAccountPath && (!clientEmail || !privateKey)) {
    missing.push("FIREBASE_SERVICE_ACCOUNT_PATH (or FIREBASE_CLIENT_EMAIL and FIREBASE_PRIVATE_KEY)");
  }

  if (missing.length > 0) {
    throw new AppError(
      500,
      "FIREBASE_CONFIGURATION_ERROR",
      `Set ${missing.join(" and ")} in backend/.env. Firebase web-app config is not sufficient for Admin SDK access.`,
    );
  }

  return {
    projectId,
    credential: serviceAccountPath
      ? cert(path.resolve(backendDirectory, serviceAccountPath))
      : cert({ projectId, clientEmail, privateKey }),
  };
}

export function getFirebaseApp() {
  if (firebaseApp) return firebaseApp;

  const existingApp = getApps().find((app) => app.name === "[DEFAULT]");
  firebaseApp =
    existingApp ??
    initializeApp({
      ...firebaseCredentials(),
    });

  return firebaseApp;
}

export function initializeFirebaseAdmin() {
  firebaseCredentials();
  if (!process.env.FIREBASE_API_KEY) {
    throw new AppError(
      500,
      "FIREBASE_CONFIGURATION_ERROR",
      "Set FIREBASE_API_KEY in the backend environment.",
    );
  }
  getFirebaseApp();
}

export function getFirebaseAuth() {
  return getAuth(getFirebaseApp());
}

export function getFirestoreDb() {
  return getFirestore(
    getFirebaseApp(),
    process.env.FIRESTORE_DATABASE_ID || "(default)",
  );
}
