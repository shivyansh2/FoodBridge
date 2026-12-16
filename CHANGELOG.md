# Changelog

All notable changes to FoodBridge will be documented here.

## [Unreleased]

### Added
- Initial Git repository and main branch.
- Project goals and technology stack documentation.
- pnpm workspace and Turborepo configuration.
- Shared TypeScript package with user, donation, and delivery types.
- Express API workspace at `apps/api`.
- TypeScript development and production build configurations.
- API health-check endpoint at `/api/health`.
- Automated health-check tests using Vitest and Supertest.
- Connection between the API and `@foodbridge/shared`.
- esbuild build-script permission in the pnpm workspace.
- Custom AppError class with HTTP status codes and application error codes.
- Centralized Express error-handling middleware.
- Structured JSON error responses.
- Safe handling of unexpected internal errors.
- Automated tests for custom 404 and unexpected 500 responses.
- Day 04 development progress documentation.
- Environment configuration using dotenv.
- Zod-based environment variable validation.
- API environment schema and centralized configuration module.
- `.env.example` template for API setup.
- Git ignore rules protecting real environment files.
- Automated environment configuration tests.
- Day 05 development progress documentation.
## [Unreleased]

### Added — Day 06
- Added PostgreSQL 17 and PostGIS 3.5 using Docker Compose.
- Added persistent PostgreSQL storage.
- Integrated Drizzle ORM and postgres.js into the API.
- Added Drizzle Kit migration configuration and scripts.
- Added database URL environment validation.
- Created the initial users table with role and account status enums.
- Generated and applied the initial database migration.
- Added PostgreSQL, PostGIS, and users schema integration tests.
- Added Day 06 development progress documentation.

### Tests
- 16 tests passing across API and shared packages.
- TypeScript checks passing.
- Production builds passing.
### Verified
- Shared package tests: 4 passed.
- API automated tests: 1 passed.
- API TypeScript typecheck: passed.
- API production build: passed.
- Live API health endpoint: verified successfully.
- API automated tests: 3 passed.
- Shared package tests: 4 passed.
- Workspace TypeScript typecheck: passed.
- Production build: passed.
- Custom 404 error response: verified.
- Unexpected 500 error response: verified without exposing internal details.
- Environment schema tests: 5 passed.
- Complete workspace tests: 12 passed.
- Workspace TypeScript validation: passed.
- Workspace production build: passed.
- Invalid PORT configuration: rejected successfully.
- Invalid NODE_ENV configuration: rejected successfully.
- Normal API startup with validated environment: verified.
- Live API health endpoint: verified successfully.
- Real `.env` file ignored by Git; `.env.example` available for commit.