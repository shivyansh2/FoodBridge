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