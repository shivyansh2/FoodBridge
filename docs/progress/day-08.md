# Day 08 — Donor and NGO Profile Schemas

## Objective
Implement separate donor and NGO profile schemas with database-level integrity constraints.

## Completed

### 1. Donor Profile
- Added donor business type enum.
- Created `donor_profiles` table.
- Added organization relationship with cascading deletion.
- Enforced one donor profile per organization.
- Added non-negative average daily capacity constraint.

### 2. NGO Profile
- Created `ngo_profiles` table.
- Added registration number and contact phone.
- Added beneficiary count with a default value of zero.
- Enforced one NGO profile per organization.
- Added non-negative beneficiary count constraint.
- Added cascading deletion through the organization relationship.

### 3. Database Migrations
- `0002_dapper_micromax.sql` — donor profile schema.
- `0003_chemical_blacklash.sql` — NGO profile schema.
- Generated and applied both migrations using Drizzle Kit.

### 4. Database Tests
Verified:
- Valid donor and NGO profile insertion.
- Duplicate profile prevention.
- Foreign key integrity.
- Non-negative capacity and beneficiary count.
- Cascading deletion.

## Verification

- API tests: 25 passed.
- Shared package tests: 4 passed.
- Total tests: 29 passed.
- TypeScript typecheck: Passed.
- Production build: Passed.

## Outcome
Donor and NGO profiles now have separate database structures and enforce important data integrity rules at the PostgreSQL level.

Next: Continue building FoodBridge's backend domain models.