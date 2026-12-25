import { FieldValue } from "firebase-admin/firestore";
import { getFirebaseAuth, getFirestoreDb } from "../config/firebase.js";

const users = () => getFirestoreDb().collection("users");

function serializeUser(snapshot) {
  if (!snapshot.exists) return null;
  const data = snapshot.data();
  return {
    id: snapshot.id,
    name: data.name ?? "",
    phone: data.phone ?? "",
    email: data.email ?? "",
    role: data.role === "admin" ? "admin" : "user",
    createdAt: data.createdAt?.toDate?.().toISOString() ?? data.createdAt ?? null,
  };
}

export async function listUsersPaged({ page, pageSize, search, status }) {
  const snapshot = await users().get();
  let items = snapshot.docs.map(serializeUser);

  if (search) {
    const needle = search.toLocaleLowerCase();
    items = items.filter((user) =>
      [user.name, user.email, user.phone].some((value) =>
        value.toLocaleLowerCase().includes(needle),
      ),
    );
  }
  if (status === "admin" || status === "user") {
    items = items.filter((user) => user.role === status);
  }

  items.sort((left, right) => (right.createdAt ?? "").localeCompare(left.createdAt ?? ""));
  const total = items.length;
  const start = (page - 1) * pageSize;
  return { items: items.slice(start, start + pageSize), total, page, pageSize };
}

export async function getPublicUser(id) {
  return serializeUser(await users().doc(id).get());
}

export async function createUserProfile(id, values) {
  const reference = users().doc(id);
  const now = FieldValue.serverTimestamp();
  await reference.set({
    ...values,
    createdAt: now,
    updatedAt: now,
  });
  return serializeUser(await reference.get());
}

export async function updateUserProfile(id, values) {
  const reference = users().doc(id);
  const existing = await reference.get();
  if (!existing.exists) return null;
  await reference.set({ ...values, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
  return serializeUser(await reference.get());
}

export async function deleteUserProfile(id) {
  const reference = users().doc(id);
  const existing = await reference.get();
  if (!existing.exists) return false;
  await reference.delete();
  return true;
}

export async function createFirebaseUser(values, password) {
  return getFirebaseAuth().createUser({
    email: values.email,
    password,
    displayName: values.name,
  });
}

export async function updateFirebaseUser(id, values, password) {
  return getFirebaseAuth().updateUser(id, {
    email: values.email,
    displayName: values.name,
    ...(password ? { password } : {}),
  });
}

export async function deleteFirebaseUser(id) {
  return getFirebaseAuth().deleteUser(id);
}
