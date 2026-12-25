// Legacy PostgreSQL/JWT auth service retained for reference.
import bcrypt from "bcryptjs";
import { SignJWT } from "jose";
import { createUser, findUserByEmail } from "../models/user.model.js";
import { getJwtKey } from "../config/security.js";
import { AppError } from "../utils/app-error.js";

const dummyPasswordHash = bcrypt.hash(
  "finshala-nonexistent-account-password",
  12,
);

function validateCredentials(input, isRegistration) {
  if (!input || typeof input !== "object" || Array.isArray(input)) {
    throw new AppError(
      400,
      "INVALID_REQUEST_BODY",
      "Request body must be a JSON object.",
    );
  }

  const errors = [];
  const name =
    isRegistration && typeof input.name === "string" ? input.name.trim() : "";
  const phone =
    isRegistration && typeof input.phone === "string" ? input.phone.trim() : "";
  const email =
    typeof input.email === "string" ? input.email.trim().toLowerCase() : "";
  const password = typeof input.password === "string" ? input.password : "";

  if (isRegistration && (name.length < 1 || name.length > 120)) {
    errors.push({
      field: "name",
      message: "Name must be between 1 and 120 characters.",
    });
  }

  if (isRegistration) {
    const phoneDigits = phone.match(/\d/g)?.length ?? 0;
    if (
      phone.length > 30 ||
      !/^\+?[0-9\s().-]+$/.test(phone) ||
      phoneDigits < 7 ||
      phoneDigits > 15
    ) {
      errors.push({ field: "phone", message: "Enter a valid phone number." });
    }
  }

  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push({ field: "email", message: "Enter a valid email address." });
  }

  const passwordBytes = Buffer.byteLength(password, "utf8");
  if (passwordBytes < 6) {
    errors.push({
      field: "password",
      message: "Password must be at least 6 characters.",
    });
  } else if (passwordBytes > 72) {
    errors.push({
      field: "password",
      message: "Password is too long.",
    });
  }

  if (errors.length > 0) {
    throw new AppError(
      400,
      "VALIDATION_ERROR",
      "One or more fields are invalid.",
      errors,
    );
  }

  return { name, phone, email, password };
}

async function createToken(user) {
  return new SignJWT({ tokenVersion: user.tokenVersion, role: user.role })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuer("finshala-api")
    .setAudience("finshala-web")
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(getJwtKey());
}

function toPublicUser(user) {
  const {
    passwordHash: _passwordHash,
    tokenVersion: _tokenVersion,
    ...safeUser
  } = user;
  return safeUser;
}

export async function registerUser(input) {
  const userInput = validateCredentials(input, true);
  const passwordHash = await bcrypt.hash(userInput.password, 12);

  const user = await createUser({
    name: userInput.name,
    phone: userInput.phone,
    email: userInput.email,
    passwordHash,
  });

  return { user: toPublicUser(user), token: await createToken(user) };
}

export async function loginUser(input) {
  const credentials = validateCredentials(input, false);
  const user = await findUserByEmail(credentials.email);
  const passwordHash = user?.passwordHash ?? (await dummyPasswordHash);
  const passwordMatches = await bcrypt.compare(
    credentials.password,
    passwordHash,
  );

  if (!user || !passwordMatches) {
    throw new AppError(
      401,
      "INVALID_CREDENTIALS",
      "Email or password is incorrect.",
    );
  }

  return { user: toPublicUser(user), token: await createToken(user) };
}
