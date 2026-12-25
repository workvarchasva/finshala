// Legacy PostgreSQL controller retained; active admin routes use firebase-admin.controller.js.
import bcrypt from "bcryptjs";
import {
  createUser,
  deleteUser,
  getPublicUser,
  listUsersPaged,
  updateUser,
} from "../models/user.model.js";
import { roles } from "../config/security.js";
import { logActivity } from "../resources/activity.js";
import {
  parseId,
  parseListQuery,
  validateFields,
} from "../resources/validation.js";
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

function record(request, action, user, details) {
  return logActivity({
    actorEmail: request.auth.user.email,
    action,
    entity: "User",
    entityId: user.id,
    details: details ?? user.email,
  });
}

export async function getUsers(request, response) {
  response
    .status(200)
    .json({ data: await listUsersPaged(parseListQuery(request.query)) });
}

export async function getUser(request, response) {
  const user = await getPublicUser(parseId(request.params.id));
  if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found.");
  response.status(200).json({ data: { item: user } });
}

export async function createUserAccount(request, response) {
  const { values, password } = readUserInput(request.body, true);
  const created = await createUser({
    ...values,
    passwordHash: await bcrypt.hash(password, 12),
  });
  const { tokenVersion: _tokenVersion, ...item } = created;
  await record(request, "create", item);
  response.status(201).json({ data: { item } });
}

export async function updateUserAccount(request, response) {
  const id = parseId(request.params.id);
  const { values, password } = readUserInput(request.body, false);

  if (id === request.auth.userId && values.role !== request.auth.role) {
    throw new AppError(
      400,
      "CANNOT_CHANGE_OWN_ROLE",
      "You cannot change your own role.",
    );
  }

  const user = await updateUser(id, {
    ...values,
    passwordHash: password ? await bcrypt.hash(password, 12) : undefined,
  });
  if (!user) throw new AppError(404, "USER_NOT_FOUND", "User not found.");

  await record(request, "update", user, `${user.email} (${user.role})`);
  response.status(200).json({ data: { item: user } });
}

export async function deleteUserAccount(request, response) {
  const id = parseId(request.params.id);

  if (id === request.auth.userId) {
    throw new AppError(
      400,
      "CANNOT_DELETE_SELF",
      "You cannot delete your own account.",
    );
  }

  const user = await getPublicUser(id);
  if (!user || !(await deleteUser(id))) {
    throw new AppError(404, "USER_NOT_FOUND", "User not found.");
  }

  await record(request, "delete", user);
  response.status(200).json({ data: { message: "User deleted." } });
}
