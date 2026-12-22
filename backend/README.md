# Finshala backend

The backend is an Express API using JavaScript ES modules.

## Requirements

- Node.js 20 or newer
- npm

## Setup

```sh
npm install
cp .env.example .env
```

Set `DB_USER` and `DB_PASSWORD` to your PostgreSQL credentials, then replace
`JWT_SECRET` with a random value of at least 32 characters (for example,
`openssl rand -base64 48`). Create the local database and apply migrations:

```sh
createdb finshala
npm run db:migrate
npm run dev
```

The API starts on `http://localhost:5001` by default. `PORT` sets the listening
port, and `FRONTEND_ORIGIN` is a comma-separated exact allowlist used by CORS
and the same-origin check. Production must use HTTPS.

## API

- `GET /api/health` returns the API health status.
- `POST /api/auth/register` creates an account and signs it in. Send `name`,
  `phone`, `email`, and `password` as JSON.
- `POST /api/auth/login` signs in with `email` and `password`.
- `GET /api/auth/me` returns the current signed-in user.
- `POST /api/auth/logout` invalidates the user's JWT sessions and signs out.

JWTs are kept in an HttpOnly, SameSite=Strict cookie, never browser storage.
Passwords are bcrypt-hashed, login failures use a generic message, and
authentication attempts are rate limited. Deploy the frontend and API on the
same site and set `NODE_ENV=production` so the session cookie is Secure. The
default rate limiter uses in-memory storage; use a shared store when running
multiple backend instances.

Errors use a consistent JSON shape containing a machine-readable `code`,
`statusCode`, standard HTTP `status`, and a safe `message`. Field validation
errors include a `details` array.

## Source layout

- `src/routes/` declares API paths and maps them to controllers.
- `src/controllers/` handles requests and sends responses.
- `src/services/` contains user validation and registration logic.
- `src/models/` contains database-backed entities and queries.
- `src/database/` contains the PostgreSQL pool and migrations.
- `src/config/` contains auth and origin security settings.
- `src/middleware/` contains shared not-found and error handling.
- `src/app.js` configures Express and mounts middleware and routes.
- `src/server.js` starts the HTTP server.

Add feature endpoints by creating a route module and its controller, then mount
the route module in `src/routes/index.js`.
