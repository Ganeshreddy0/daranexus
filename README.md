# Dara Nexus

Dara Nexus is a monorepo for the customer, partner, admin, and super-admin web apps, with a shared Node.js backend and reusable packages.

## Repository layout

- `apps/` — frontend application workspaces
- `backend/` — backend source code, tests, and environment configuration
- `packages/` — shared types, constants, and validation
- `docs/` — project documentation

## Backend

The starter backend uses Node.js built-ins and requires no runtime dependencies.

```powershell
cd backend
npm start
```

The server listens on port `3000` by default. Set `PORT` in `backend/.env` to override it. The `GET /health` endpoint returns the service status.
