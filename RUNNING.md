# Running InmoManager

Instructions for starting the backend, frontend, and accessing useful endpoints.

## Prerequisites

- **Node.js**: >= 22
- **pnpm**: 12.15.0 (or latest)
- **Docker**: for PostgreSQL database

## Database

Start PostgreSQL in Docker:

```bash
docker compose up -d db
```

The database runs on `localhost:5432` (user: `app`, password: `app`, database: `inmomanager`).

## Backend (NestJS API)

The API runs on port **3001**.

From the repository root:

```bash
pnpm dev
```

This starts both the API and the web app via Turborepo.

To start only the API:

```bash
cd apps/api
pnpm dev
```

### Seed initial data

Before first use, seed the database with agency settings, main branch, platforms catalog, and an optional admin user:

```bash
cd apps/api
pnpm seed
```

Admin user is created only if these env vars are set in `apps/api/.env`:
- `ADMIN_EMAIL` (e.g., `admin@inmomanager.com`)
- `ADMIN_PASSWORD` (e.g., `admin123`)
- `ADMIN_NAME` (optional, defaults to "Admin")

## Frontend (Next.js Web App)

The web app runs on port **3000**.

From the repository root:

```bash
pnpm dev
```

To start only the web app:

```bash
cd apps/web
pnpm dev
```

**Note**: The web app requires the API to be running on `http://localhost:3001`. Configure this in `apps/web/.env.local`:

```
API_URL=http://localhost:3001
```

## Useful Endpoints

### API Documentation

- **Swagger UI**: http://localhost:3001/docs
  - Interactive API documentation with Try It Out
  - Requires JWT bearer token for protected endpoints
- **OpenAPI JSON**: http://localhost:3001/docs-json
  - For generating TypeScript types (e.g., `openapi-typescript`)

### Health & Root

- **Health check**: http://localhost:3001/health
  - Returns `{ "status": "ok" }`
- **Root**: http://localhost:3001/
  - Returns `{ "message": "InmoManager API" }`

### Authentication

All auth endpoints are public (no token required):

- `POST /auth/login` — `{ email, password }` → `{ accessToken, refreshToken, user }`
- `POST /auth/refresh` — `{ refreshToken }` → new token pair (rotation)
- `POST /auth/logout` — `{ refreshToken }` → revokes refresh token

**Access token**: JWT, ~15 min expiry. Send as `Authorization: Bearer <token>` header.
**Refresh token**: opaque string, ~30 days. Stored server-side (hashed) in the database.

### Domain Modules

CRUD endpoints for each domain (all require JWT unless marked public):

| Domain          | Base Route                    | Notes |
|-----------------|-------------------------------|-------|
| Auth            | `/auth`                       | login, refresh, logout |
| Users           | `/users`                      | CRUD, role assignment |
| Branches        | `/branches`                   | CRUD, isMain flag |
| Contacts        | `/contacts`                   | CRUD |
| Properties      | `/properties`                 | CRUD, auto-generated code |
| Property Media  | `/property-media`             | CRUD, isCover flag |
| Listings        | `/listings`                   | CRUD, linked to property |
| Platforms       | `/platforms`                  | Read-only catalog |
| Platform Accounts| `/platform-accounts`        | CRUD, credentials encrypted |
| Publications    | `/publications`               | CRUD, per-listing tracking |
| Agency Settings | `/agency-settings`            | Singleton GET/PATCH |

See Swagger UI at `/docs` for full request/response schemas.

## Environment Files

- **Backend**: `apps/api/.env` (not committed; example below)
- **Frontend**: `apps/web/.env.local` (not committed; create from `.env.example` if it exists)

### Backend env example (`apps/api/.env`)

```
DATABASE_URL=postgresql://app:app@localhost:5432/inmomanager
PORT=3001

JWT_SECRET=<random 64-char hex>
JWT_ACCESS_TOKEN_EXPIRATION=15m
REFRESH_TOKEN_EXPIRES_IN_DAYS=30
TYPEORM_SYNC=true
ENCRYPTION_KEY=<random 64-char hex>
CORS_ORIGIN=http://localhost:5173

ADMIN_EMAIL=admin@inmomanager.com
ADMIN_PASSWORD=admin123
ADMIN_NAME=Admin
```

### Frontend env example (`apps/web/.env.local`)

```
API_URL=http://localhost:3001
```

## Troubleshooting

- **API returns 500**: Check that the database is running (`docker ps`) and tables exist (run `pnpm seed` if needed).
- **Frontend can't reach API**: Verify `API_URL` in `apps/web/.env.local` matches the API port.
- **CORS errors**: Ensure `CORS_ORIGIN` in `apps/api/.env` includes the frontend URL (e.g., `http://localhost:3000` or `http://localhost:5173`).
