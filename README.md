# FoodBridge

**Rescuing surplus food. Connecting communities. Reducing waste.**

FoodBridge is a full-stack food rescue and delivery coordination platform that connects food donors, NGOs, and volunteers to redirect surplus food to people who need it.

## Project Goals

- Help restaurants and businesses donate surplus food.
- Allow NGOs to discover and request available food.
- Match donations with nearby organizations.
- Coordinate volunteers for pickup and delivery.
- Track deliveries in real time.
- Measure food rescued and community impact.

## Planned Technology Stack

- Frontend: Next.js, React, TypeScript, Tailwind CSS
- Backend: Node.js, Express, TypeScript
- Database: PostgreSQL, PostGIS
- ORM: Drizzle
- Cache and jobs: Redis, BullMQ
- Real-time: Socket.IO
- Maps: MapLibre
- Infrastructure: Docker, AWS
- Testing: Vitest, Supertest, Playwright
- CI/CD: GitHub Actions

## Main User Roles

1. Donor
2. NGO
3. Volunteer
4. Administrator

## Development Approach

FoodBridge is being developed step by step, with testing, documentation, and daily GitHub progress tracking.

## Project Status

### Stage 1: Project Planning

- Defined project goals, user roles, workflows, and technology stack.

### Stage 2: Monorepo and Backend Foundation

- Configured pnpm workspaces and Turborepo.
- Created the shared TypeScript package.
- Initialized the Express API using TypeScript.
- Added the API health-check endpoint.
- Added automated API tests using Vitest and Supertest.
- Implemented a reusable custom AppError class.
- Added centralized Express error-handling middleware.
- Added structured HTTP error responses.
- Prevented unexpected internal error details from reaching API clients.
- Added tests for custom 404 and unexpected 500 responses.
- Configured environment variables using dotenv.
- Added Zod-based environment validation.
- Created `.env.example` for environment setup documentation.
- Protected real `.env` files using `.gitignore`.
- Added automated environment configuration tests.
- Verified invalid environment values are rejected at startup.
- Verified API typechecking, production build, tests, and live HTTP response.

### Day 06 — PostgreSQL, PostGIS & Drizzle ORM

- PostgreSQL 17 and PostGIS 3.5 configured with Docker Compose.
- Drizzle ORM integrated with the Express API.
- Initial users schema and migration created.
- Database connection and schema integration tests added.
- All 16 project tests passing.
- TypeScript checks and production builds passing.

**Status: Completed**

### Day 07 — Database Schema Engineering

- Created the organizations table using Drizzle ORM.
- Implemented one-to-one relationship between users and organizations.
- Added UUID primary key and user foreign key.
- Added unique constraint on organization user IDs.
- Configured `ON DELETE CASCADE` for referential integrity.
- Generated and applied the organizations database migration.
- Verified PostgreSQL table structure, indexes, and foreign-key constraints.
- Added automated tests for unique constraints and foreign-key integrity.
- Added automated cascade deletion test.
- Verified TypeScript typechecking and production build.
- All 19 project tests passing (15 API + 4 shared).

**Status: Completed**
### Day 08 — Donor and NGO Profile Schemas

- Added donor business type enum and donor profiles table.
- Added NGO profiles table with registration number and contact information.
- Implemented one-to-one relationships between organizations and their respective profiles.
- Added unique organization constraints to prevent duplicate profiles.
- Configured cascading deletion for donor and NGO profiles.
- Added database CHECK constraints to prevent negative donor capacity and NGO beneficiary counts.
- Generated and applied Drizzle migrations for both profile tables.
- Added automated database integrity tests for donor and NGO profiles.
- Verified foreign keys, unique constraints, and cascading deletion.

**Verification:**
- API tests: 25 passed.
- Shared package tests: 4 passed.
- Total: 29 tests passed.
- TypeScript typechecking: Passed.
- Production build: Passed.

**Status: Completed**
## License

MIT