# Finshala frontend

The frontend is a React 19 single-page application built with Vite and Tailwind
CSS.

## Requirements

- Node.js `^20.19.0` or `>=22.12.0`
- npm

## Setup

From this directory, install the locked dependencies and start the development
server:

```sh
npm ci
cp .env.example .env
npm run dev
```

The Vite development server proxies `/api` requests to
`http://localhost:5001`. Start the backend separately and set its
`FRONTEND_ORIGIN` to the frontend origin. For a deployed frontend/backend,
configure `VITE_API_URL` to the API base URL and configure the backend CORS
allowlist accordingly. Keep both services on the same site for the
SameSite=Strict authentication cookie.

## Scripts

- `npm run dev` starts the Vite development server.
- `npm run build` creates the production build in `dist/`.
- `npm run preview` serves the production build locally.
- `npm run lint` checks the application source with ESLint and React rules.
- `npm run lint:fix` applies available ESLint fixes to the application source.
- `npm run format` formats supported project files with Prettier.
- `npm run format:check` checks formatting without changing files.

## Source layout

- `src/app/` contains the router, app shell, and global behavior.
- `src/pages/` contains route-level page components, loaded on demand.
- `src/components/layout/` contains the shared navigation and footer.
- `src/components/sections/` contains larger page sections.
- `src/components/shared/` contains reusable visual components.
- `src/data/` contains site and page content.
- `src/context/` contains shared authentication state.
- `src/api/` contains the backend API client.

Tailwind CSS is processed through PostCSS. The `@` import alias points to
`src/`.
