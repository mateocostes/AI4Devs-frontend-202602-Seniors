# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

**LTI (Talent Tracking System)** — a full-stack recruitment management application. The backend is well-developed; the frontend is minimal and under active development.

- **Backend**: Express + TypeScript on port **3010**
- **Frontend**: React + TypeScript (Create React App) on port **3000**
- **Database**: PostgreSQL via Docker, accessed through Prisma ORM

## Commands

### Backend (`/backend`)

```bash
npm run dev          # Watch mode (ts-node-dev)
npm run build        # Compile TypeScript → /dist
npm start            # Run compiled production build
npm test             # Run Jest tests
npm run prisma:generate  # Regenerate Prisma client after schema changes
```

### Frontend (`/frontend`)

```bash
npm start            # Dev server on port 3000
npm run build        # Production build
npm test             # Jest tests
```

### Database (root)

```bash
docker-compose up -d             # Start PostgreSQL container
npx prisma migrate dev           # Run migrations (from /backend)
npx ts-node prisma/seed.ts       # Seed initial data (from /backend)
```

### Running a single test (backend)

```bash
npx jest src/application/services/candidateService.test.ts
```

## Architecture

### Backend — Domain-Driven Design

```
backend/src/
├── domain/models/            # Entities with business logic (Candidate, Position, Application, etc.)
├── application/services/     # Use cases (candidateService, positionService, fileUploadService)
├── application/validator.ts  # Input validation (regex for names, email, phone, dates)
├── presentation/controllers/ # HTTP handlers (candidateController, positionController)
├── routes/                   # Express route definitions
└── index.ts                  # Server entry: registers middleware, routes, error handler
```

- **Prisma client** is attached to `req` by middleware in `index.ts` — controllers access it via `req.app.locals.prisma` or the shared instance.
- CORS is configured for `http://localhost:3000` only.
- File uploads (CVs) use Multer; files are stored under `backend/uploads/` with a timestamp prefix. Max size is 10 MB; accepted types are PDF and DOCX.
- Input validation lives in `application/validator.ts`. Phone numbers expect Spanish format `(6|7|9)\d{8}`; names accept Spanish characters (ñ, accented vowels).
- Swagger UI is served at `/api-docs` (configured via `swagger-jsdoc` + `swagger-ui-express`).

### Frontend

```
frontend/src/
├── components/     # React components (AddCandidateForm, Positions, RecruiterDashboard, FileUploader)
├── services/       # API client layer (candidateService.js, uses axios)
└── App.tsx         # Root component (currently minimal — routing not yet wired up)
```

- Uses React Router v6, Bootstrap 5 / React Bootstrap for UI, and `react-datepicker` for date inputs.
- The `Positions` component currently renders **mock data** — it is not connected to the backend.
- The frontend API service calls are hardcoded to `http://localhost:3010`; there is no environment-variable indirection yet.
- `App.tsx` is a near-empty placeholder; all meaningful components must be imported and routed there.

### API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| POST | `/candidates` | Create candidate |
| GET | `/candidates/:id` | Get candidate |
| PUT | `/candidates/:id` | Update interview stage |
| GET | `/position/:id/candidates` | Candidates for a position (includes average scores) |
| GET | `/position/:id/interviewflow` | Interview flow for a position |
| POST | `/upload` | Upload CV file |

Full OpenAPI spec at `backend/api-spec.yaml`.

### Data Model

Core entities: **Candidate** → **Application** → **Position**. Interviews follow an **InterviewFlow** composed of **InterviewStep**s, each with an **InterviewType**. An **Employee** conducts interviews and belongs to a **Company**. See `backend/prisma/schema.prisma` and `backend/ModeloDatos.md` for the full ERD.

## Key Configuration

- **Prettier** (backend): `singleQuote: true`, `trailingComma: all`
- **TypeScript**: strict mode enabled in both frontend and backend; backend compiles to `commonjs` in `/dist`; frontend uses `noEmit: true` (CRA handles bundling).
- **Environment**: DB credentials live in root `.env` (`DB_USER`, `DB_PASSWORD`, `DB_NAME`, `DB_PORT=5432`). The `DATABASE_URL` is constructed from these vars and read by Prisma.
