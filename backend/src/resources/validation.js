import { AppError } from "../utils/app-error.js";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\+?[0-9\s().-]+$/;

export function toColumn(name) {
  return name.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);
}

function isSafeUrl(value) {
  if (value.startsWith("/uploads/")) return !value.includes("..");
  try {
    const { protocol } = new URL(value);
    return protocol === "https:" || protocol === "http:";
  } catch {
    return false;
  }
}

function isEmpty(raw) {
  return raw === undefined || raw === null || (typeof raw === "string" && raw.trim() === "");
}

function emptyValue(field) {
  if (field.type === "tags") return [];
  if (field.type === "bool") return field.default ?? false;
  return field.default ?? null;
}

function coerce(field, raw, label) {
  if (field.type === "bool") {
    if (raw === undefined || raw === null) return { value: emptyValue(field) };
    return typeof raw === "boolean"
      ? { value: raw }
      : { error: `${label} must be true or false.` };
  }

  if (field.type === "tags") {
    if (raw === undefined || raw === null) return { value: [] };
    if (!Array.isArray(raw) || raw.some((tag) => typeof tag !== "string")) {
      return { error: `${label} must be a list of text values.` };
    }
    const tags = [...new Set(raw.map((tag) => tag.trim()).filter(Boolean))];
    if (tags.length > 10 || tags.some((tag) => tag.length > 40)) {
      return { error: `${label} allows up to 10 tags of 40 characters.` };
    }
    return { value: tags };
  }

  if (isEmpty(raw)) {
    return field.required
      ? { error: `${label} is required.` }
      : { value: emptyValue(field) };
  }

  if (field.type === "int") {
    const number = Number(raw);
    return Number.isInteger(number) && number >= (field.min ?? 0) && number <= (field.max ?? 1_000_000)
      ? { value: number }
      : { error: `${label} must be a whole number between ${field.min ?? 0} and ${field.max ?? 1_000_000}.` };
  }

  if (typeof raw !== "string") return { error: `${label} must be text.` };
  const text = raw.trim();

  if (field.type === "enum") {
    return field.values.includes(text)
      ? { value: text }
      : { error: `${label} must be one of: ${field.values.join(", ")}.` };
  }

  if (field.type === "datetime") {
    const time = Date.parse(text);
    return Number.isNaN(time)
      ? { error: `${label} must be a valid date and time.` }
      : { value: new Date(time).toISOString() };
  }

  const max = field.max ?? (field.type === "text" ? 200_000 : 255);
  if (text.length > max) return { error: `${label} must be at most ${max} characters.` };

  if (field.type === "email") {
    return text.length <= 254 && emailPattern.test(text)
      ? { value: text.toLowerCase() }
      : { error: "Enter a valid email address." };
  }

  if (field.type === "phone") {
    const digits = text.match(/\d/g)?.length ?? 0;
    return phonePattern.test(text) && digits >= 7 && digits <= 15
      ? { value: text }
      : { error: "Enter a valid phone number." };
  }

  if (field.type === "url") {
    if (!isSafeUrl(text)) {
      return { error: `${label} must be a valid http(s) link or uploaded image.` };
    }
    if (field.allowedHosts) {
      const host = new URL(text, "http://local").hostname.replace(/^www\./, "");
      const allowed = field.allowedHosts.some((item) => host === item || host.endsWith(`.${item}`));
      if (!allowed) return { error: field.hostMessage ?? `${label} must use an allowed site.` };
    }
    return { value: text };
  }

  if (field.pattern && !field.pattern.test(text)) {
    return { error: field.patternMessage ?? `${label} is invalid.` };
  }

  return { value: field.type === "text" ? raw : text };
}

export function labelOf(field) {
  const spaced = field.name.replace(/([A-Z])/g, " $1");
  return spaced.charAt(0).toUpperCase() + spaced.slice(1).toLowerCase();
}

export function validateFields(fields, body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new AppError(400, "INVALID_REQUEST_BODY", "Request body must be a JSON object.");
  }

  const values = {};
  const errors = [];

  for (const field of fields) {
    if (field.readOnly) continue;
    const result = coerce(field, body[field.name], field.label ?? labelOf(field));
    if (result.error) errors.push({ field: field.name, message: result.error });
    else values[field.name] = result.value;
  }

  if (errors.length > 0) {
    throw new AppError(400, "VALIDATION_ERROR", "One or more fields are invalid.", errors);
  }

  return values;
}

export function parseId(value) {
  if (
    typeof value !== "string" ||
    value.length > 128 ||
    !/^[A-Za-z0-9_-]+$/.test(value)
  ) {
    throw new AppError(400, "INVALID_ID", "The record id is invalid.");
  }
  return value;
}

function readInt(value, fallback, min, max) {
  const number = Number.parseInt(value, 10);
  return Number.isInteger(number) ? Math.min(Math.max(number, min), max) : fallback;
}

function readText(value) {
  return typeof value === "string" ? value.trim().slice(0, 100) : "";
}

export function parseListQuery(query) {
  return {
    page: readInt(query.page, 1, 1, 100_000),
    pageSize: readInt(query.pageSize, 10, 1, 50),
    search: readText(query.search),
    status: readText(query.status),
  };
}
