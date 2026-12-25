# Finshala backend

The backend is an Express API using JavaScript ES modules, Firebase
Authentication, Firestore, and Cloudflare R2.

## Requirements and setup

- Node.js 20 or newer
- npm

```sh
npm install
npm run dev
```

Configure the git-ignored `backend/.env` file directly; the repository does not
keep an environment template.

Set `FIREBASE_SERVICE_ACCOUNT_PATH` to the service-account JSON file in the
backend folder (or set `FIREBASE_CLIENT_EMAIL` and `FIREBASE_PRIVATE_KEY` from
that file). Keep the JSON key out of Git; service-account JSON files matching
`*-firebase-adminsdk-*.json` are ignored.
`FIREBASE_API_KEY` is the Firebase web API key used by the backend to keep the
existing email/password API endpoints. Do not put service-account credentials
in the frontend.

The backend targets the Firestore database ID in `FIRESTORE_DATABASE_ID`
(`finshala` by default). Create that Firestore database in the Firebase project
before starting the API. Collections are created as records are written; no
seed or migration step is required. To grant the first administrator, add their
email to `FIREBASE_ADMIN_EMAILS` before they register. Existing user profiles
can also be assigned the `admin` role in Firestore.

Set fresh Cloudflare R2 credentials in `R2_ACCESS_KEY_ID`,
`R2_SECRET_ACCESS_KEY`, and `R2_BUCKET`. The R2 secret previously pasted into
chat should be revoked and rotated before use. Upload credentials remain
server-side.

PostgreSQL models, JWT auth, and migration files are retained as legacy code,
but the active API does not connect to PostgreSQL or run migrations.

The API starts on `http://localhost:5001` by default. `PORT` sets the listening
port, and `FRONTEND_ORIGIN` is a comma-separated exact allowlist used by CORS
and the same-origin check. Production must use HTTPS and set `NODE_ENV=production`
to mark the session cookie Secure.

## API

- `GET /api/health` returns the API health status.
- `POST /api/auth/register` creates a Firebase Auth account and Firestore user
  profile. Send `name`, `phone`, `email`, and `password` as JSON.
- `POST /api/auth/login` signs in with Firebase Authentication using `email`
  and `password`.
- `GET /api/auth/me` returns the current signed-in user.
- `POST /api/auth/logout` revokes Firebase refresh tokens and clears the
  HttpOnly session cookie.

Public and admin resource routes retain their existing paths and response
envelopes. Admin authorization is read from the Firestore user profile on each
request. Firebase Admin calls bypass Firestore security rules; only the backend
service account should be trusted with write access.

Errors use a consistent JSON shape containing a machine-readable `code`,
`statusCode`, standard HTTP `status`, and a safe `message`. Field validation
errors include a `details` array. The default rate limiter uses in-memory
storage; use a shared store when running multiple backend instances.

## Source layout

- `src/routes/` declares API paths and maps them to controllers.
- `src/controllers/` handles requests and sends responses.
- `src/services/` contains Firebase Authentication and user operations.
- `src/resources/firestore.model.js` contains Firestore-backed content CRUD.
- `src/models/` and `src/resources/resource.model.js` retain legacy PostgreSQL
  implementations and are not used by active routes.
- `src/database/` retains PostgreSQL pool and migration code for future use.
- `src/config/` contains Firebase, auth-cookie, and origin settings.
- `src/middleware/` contains shared authentication and error handling.
- `src/app.js` configures Express and mounts middleware and routes.
- `src/server.js` validates Firebase configuration and starts the HTTP server.
