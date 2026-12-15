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
- .
- Verified API typechecking, production build, tests, and live HTTP response.

## License

MIT
