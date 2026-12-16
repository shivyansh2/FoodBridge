
import { afterAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";

import { db, client } from "../src/db/index.js";

describe("Database connection", () => {
  afterAll(async () => {
    await client.end();
  });

  it("connects to PostgreSQL and executes a query", async () => {
    const result = await db.execute(
      sql`SELECT 1 AS connected`,
    );

    expect(result[0]?.connected).toBe(1);
  });

  it("confirms PostGIS is available", async () => {
    const result = await db.execute(
      sql`SELECT PostGIS_Full_Version() AS version`,
    );

    expect(result[0]?.version).toContain("POSTGIS=");
  });
  it("confirms the users table exists with expected columns", async () => {
  const result = await db.execute(sql`
    SELECT column_name
    FROM information_schema.columns
    WHERE table_schema = 'public'
      AND table_name = 'users'
  `);

  const columns = result.map((row) => row.column_name);

  expect(columns).toContain("id");
  expect(columns).toContain("email");
  expect(columns).toContain("password_hash");
  expect(columns).toContain("role");
  expect(columns).toContain("status");
  expect(columns).toContain("created_at");
});
});
