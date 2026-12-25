import {
  createFirebaseUser,
  createUserProfile,
  deleteFirebaseUser,
  deleteUserProfile,
  getPublicUser,
  listUsersPaged,
  updateFirebaseUser,
  updateUserProfile,
} from "../services/firestore-user.service.js";
import { roles } from "../config/security.js";
import { logFirestoreActivity } from "../resources/firestore-activity.js";
import { parseId, parseListQuery, validateFields } from "../resources/validation.js";
import { AppError } from "../utils/app-error.js";

const userFields = [
  { name: "name", type: "string", required: true, max: 120 },
  { name: "email", type: "email", required: true },
  { name: "phone", type: "string", required: true, max: 30 },
  { name: "role", type: "enum", values: roles, default: "user" },
];

function validationError(field, message) {
  return new AppError(400, "VALIDATION_ERROR", "One or more fields are invalid.", [
    { field, message },
  ]);
}

function readUserInput(body, passwordRequired) {
  const values = validateFields(userFields, body);
  values.email = values.email.toLowerCase();
  const digits = values.phone.match(/\d/g)?.length ?? 0;
  if (!/^\+?[0-9\s().-]+$/.test(values.phone) || digits < 7 || digits > 15) {
    throw validationError("phone", "Enter a valid phone number.");
  }

  const password = typeof body.password === "string" ? body.password : "";
  if (password || passwordRequired) {
    const bytes = Buffer.byteLength(password, "utf8");
    if (bytes < 6 || bytes > 72) {
      throw validationError("password", "Password must be at least 6 characters.");
    }
  }

  return { values, password };
}

function record(request, action, user, details = user.email) {
  return logFirestoreActivity({
    actorEmail: request.auth.user.email,
    action,
    entity: "User",
    entityId: user.id,
    details,
  });
}

export async function getUsers(request, response) {
  response.status(200).json({ data: await listUsersPaged(parseListQuery(request.query)) });
}

export async function getUser(request, response) {
  const user = await getPublicUser(parseId(request.params.id));
  if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found.");
  response.status(200).json({ data: { item: user } });
}

export async function createUserAccount(request, response) {
  const { values, password } = readUserInput(request.body, true);
  const firebaseUser = await createFirebaseUser(values, password);

  try {
    const item = await createUserProfile(firebaseUser.uid, values);
    await record(request, "create", item);
    response.status(201).json({ data: { item } });
  } catch (error) {
    const cleanupResults = await Promise.allSettled([
      deleteFirebaseUser(firebaseUser.uid),
      deleteUserProfile(firebaseUser.uid),
    ]);
    if (cleanupResults.some((result) => result.status === "rejected")) {
      console.error("Unable to fully roll back Firebase admin user creation", {
        uid: firebaseUser.uid,
      });
    }
    throw error;
  }
}

export async function updateUserAccount(request, response) {
  const id = parseId(request.params.id);
  const { values, password } = readUserInput(request.body, false);
  const existingUser = await getPublicUser(id);
  if (!existingUser) throw new AppError(404, "USER_NOT_FOUND", "User not found.");

  if (id === request.auth.userId && values.role !== request.auth.role) {
    throw new AppError(400, "CANNOT_CHANGE_OWN_ROLE", "You cannot change your own role.");
  }

  await updateFirebaseUser(id, values, password);
  const user = await updateUserProfile(id, values);
  if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found.");

  await record(request, "update", user, `${user.email} (${user.role})`);
  response.status(200).json({ data: { item: user } });
}

export async function deleteUserAccount(request, response) {
  const id = parseId(request.params.id);
  if (id === request.auth.userId) {
    throw new AppError(400, "CANNOT_DELETE_SELF", "You cannot delete your own account.");
  }

  const user = await getPublicUser(id);
  if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found.");
  await deleteFirebaseUser(id);
  await deleteUserProfile(id);
  await record(request, "delete", user);
  response.status(200).json({ data: { message: "User deleted." } });
}
