\# Day 07 — Database Schema Engineering



\## Objective

Implement production-quality database relationships, constraints, and automated integrity tests for FoodBridge.



\## Completed



\### 1. Organization Schema

\- Created the `organizations` table using Drizzle ORM.

\- Added UUID primary key.

\- Added required user foreign key.

\- Added unique constraint on `user\_id`.

\- Added organization name and description.

\- Added created and updated timestamps.



\### 2. Database Relationships

\- Implemented one-to-one relationship between users and organizations.

\- Added foreign-key reference to `users(id)`.

\- Configured `ON DELETE CASCADE`.

\- Verified unique organization ownership.



\### 3. Database Migration

\- Generated migration `0001\_kind\_famine.sql`.

\- Reviewed generated SQL.

\- Applied migration successfully.

\- Verified the PostgreSQL table, indexes, and foreign-key constraints.



\### 4. Automated Database Tests

Added tests for:

\- PostgreSQL connectivity.

\- PostGIS availability.

\- Users table structure.

\- Unique organization user IDs.

\- Foreign-key integrity.

\- Cascade deletion.



\## Verification



| Check | Result |

|---|---|

| API tests | 15 passed |

| Shared tests | 4 passed |

| Total tests | 19 passed |

| TypeScript typecheck | Passed |

| Production build | Passed |

| Database migration | Passed |



\## Technology

\- PostgreSQL 17

\- PostGIS 3.5

\- Drizzle ORM

\- TypeScript

\- Vitest

\- Docker Compose



\## Outcome

Successfully implemented and verified the one-to-one user-organization relationship with database-level integrity constraints and automated tests.



\## Next

Continue database schema engineering with the donation domain and its relationships.
