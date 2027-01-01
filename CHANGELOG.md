# Changelog

All notable changes to FoodBridge will be documented here.


## [Unreleased]

### Added
- Donor profile schema with business type, contact information, and capacity validation.
- NGO profile schema with registration number, contact information, and beneficiary count.
- Unique organization-to-profile constraints and cascading foreign keys.
- PostgreSQL CHECK constraints for non-negative donor capacity and NGO beneficiary count.
- Drizzle migrations for donor and NGO profile tables.
- Automated database integrity tests covering profile creation, uniqueness, foreign keys, validation, and cascading deletion.


### Day 07 — Database Schema Engineering

#### Added
- Organizations table using Drizzle ORM.
- One-to-one relationship between users and organizations.
- UUID primary key and user foreign key.
- Unique constraint on organization user IDs.
- Cascading deletion using `ON DELETE CASCADE`.
- Database migration `0001_kind_famine.sql`.
- Automated database integrity tests.
- Day 07 development progress documentation.

#### Verified
- PostgreSQL organizations table structure.
- Unique organization ownership.
- Foreign-key integrity.
- Cascade deletion.
- API tests: 15 passed.
- Shared package tests: 4 passed.
- Workspace TypeScript typecheck: passed.
- Production build: passed.

### Day 06 — PostgreSQL, PostGIS & Drizzle ORM

#### Added
- PostgreSQL 17 and PostGIS 3.5 using Docker Compose.
- Persistent PostgreSQL storage.
- Drizzle ORM and postgres.js integration.
- Drizzle Kit migration configuration and scripts.
- Database URL environment validation.
- Initial users table with role and account status enums.
- Initial database migration.
- PostgreSQL, PostGIS, and users schema integration tests.
- Day 06 development progress documentation.

#### Verified
- API tests: 12 passed.
- Shared package tests: 4 passed.
- Workspace TypeScript typecheck: passed.
- Production build: passed.

### Day 05 — Environment Configuration

#### Added
- Environment configuration using dotenv.
- Zod-based environment variable validation.
- API environment schema and centralized configuration module.
- `.env.example` template for API setup.
- Git ignore rules protecting real environment files.
- Automated environment configuration tests.
- Day 05 development progress documentation.

#### Verified
- Environment schema tests: 6 passed.
- Complete workspace tests: 12 passed at the time.
- Workspace TypeScript validation: passed.
- Workspace production build: passed.
- Invalid PORT configuration rejected.
- Invalid NODE_ENV configuration rejected.
- Normal API startup with validated environment verified.
- Live API health endpoint verified.
- Real `.env` files ignored by Git.

### Day 04 — Centralized Error Handling

#### Added
- Custom AppError class with HTTP status codes and application error codes.
- Centralized Express error-handling middleware.
- Structured JSON error responses.
- Safe handling of unexpected internal errors.
- Automated tests for custom 404 and unexpected 500 responses.
- Day 04 development progress documentation.

#### Verified
- Custom 404 error response.
- Unexpected 500 error response without exposing internal details.
- API and shared package tests.
- Workspace TypeScript validation and production build.

### Day 03 — API Foundation

#### Added
- Express API workspace at `apps/api`.
- TypeScript development and production build configurations.
- API health-check endpoint at `/api/health`.
- Automated health-check tests using Vitest and Supertest.
- Connection between the API and `@foodbridge/shared`.

### Day 02 — Monorepo Foundation

#### Added
- pnpm workspace and Turborepo configuration.
- Shared TypeScript package with user, donation, and delivery types.
- esbuild build-script permission in the pnpm workspace.

### Day 01 — Project Initialization

#### Added
- Initial Git repository and main branch.
- Project goals and technology stack documentation.
