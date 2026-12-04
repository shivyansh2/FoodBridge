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

### Verified
- Shared package tests: 4 passed.
- API automated tests: 1 passed.
- API TypeScript typecheck: passed.
- API production build: passed.
- Live API health endpoint: verified successfully.
