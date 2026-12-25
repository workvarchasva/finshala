import { FieldValue } from "firebase-admin/firestore";
import { getFirestoreDb } from "../config/firebase.js";

function serialize(value) {
  if (value?.toDate instanceof Function) return value.toDate().toISOString();
  if (Array.isArray(value)) return value.map(serialize);
  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, item]) => [key, serialize(item)]),
    );
  }
  return value;
}

function toCamelCase(value) {
  return value.replace(/_([a-z])/g, (_match, letter) => letter.toUpperCase());
}

function orderEntries(definition) {
  if (!definition.orderBy) return [["createdAt", "desc"], ["id", "desc"]];
  return definition.orderBy.split(",").map((part) => {
    const [field, direction] = part.trim().split(/\s+/);
    return [toCamelCase(field), direction.toLowerCase()];
  });
}

function compareValues(left, right) {
  if (left == null && right == null) return 0;
  if (left == null) return 1;
  if (right == null) return -1;
  if (left < right) return -1;
  if (left > right) return 1;
  return 0;
}

function matchesSearch(item, fields, search) {
  if (!search || fields.length === 0) return true;
  const needle = search.toLocaleLowerCase();
  return fields.some((field) =>
    String(item[field] ?? "").toLocaleLowerCase().includes(needle),
  );
}

export function createFirestoreResourceModel(definition) {
  const collection = () => getFirestoreDb().collection(definition.table);
  const knownFields = new Set(definition.fields.map(({ name }) => name));

  function toItem(snapshot, omit = []) {
    if (!snapshot.exists) return null;
    const data = serialize(snapshot.data());
    for (const field of omit) delete data[field];
    return { id: snapshot.id, ...data };
  }

  async function checkUnique(values, currentId = null) {
    const uniqueField = definition.uniqueField?.name;
    if (!uniqueField || !values[uniqueField]) return;
    const duplicate = await collection().where(uniqueField, "==", values[uniqueField]).limit(1).get();
    if (!duplicate.empty && duplicate.docs[0].id !== currentId) {
      const error = new Error("Duplicate Firestore value.");
      error.code = "23505";
      throw error;
    }
  }

  async function list({ page, pageSize, search, status }) {
    const snapshot = await collection().get();
    let items = snapshot.docs.map((doc) => toItem(doc, definition.listOmit ?? []));

    if (search) {
      items = items.filter((item) => matchesSearch(item, definition.searchFields ?? [], search));
    }
    if (status && definition.filterField) {
      items = items.filter((item) => item[definition.filterField] === status);
    }

    const order = orderEntries(definition);
    items.sort((left, right) => {
      for (const [field, direction] of order) {
        const result = compareValues(left[field], right[field]);
        if (result !== 0) return direction === "asc" ? result : -result;
      }
      return 0;
    });

    const total = items.length;
    const start = (page - 1) * pageSize;
    return { items: items.slice(start, start + pageSize), total, page, pageSize };
  }

  async function get(id) {
    return toItem(await collection().doc(id).get());
  }

  async function findBy(name, value) {
    if (!knownFields.has(name)) throw new Error(`Unknown field ${name}`);
    const snapshot = await collection().where(name, "==", value).limit(1).get();
    return snapshot.empty ? null : toItem(snapshot.docs[0]);
  }

  async function create(values) {
    await checkUnique(values);
    const reference = collection().doc();
    const now = FieldValue.serverTimestamp();
    await reference.set({ ...values, createdAt: now, updatedAt: now });
    return toItem(await reference.get());
  }

  async function update(id, values) {
    const reference = collection().doc(id);
    const existing = await reference.get();
    if (!existing.exists) return null;
    await checkUnique(values, id);
    await reference.set({ ...values, updatedAt: FieldValue.serverTimestamp() }, { merge: true });
    return toItem(await reference.get());
  }

  async function remove(id) {
    const reference = collection().doc(id);
    const existing = await reference.get();
    if (!existing.exists) return false;
    await reference.delete();
    return true;
  }

  return { list, get, findBy, create, update, remove };
}
