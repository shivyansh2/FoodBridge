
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

it("deletes an organization when its user is deleted", async () => {
  await client.begin(async (tx) => {
    const email = `cascade-${crypto.randomUUID()}@example.test`;

    const [user] = await tx`
      INSERT INTO users (
        email,
        password_hash,
        first_name,
        last_name,
        role
      )
      VALUES (
        ${email},
        'test-hash',
        'Test',
        'User',
        'DONOR'
      )
      RETURNING id
    `;

    await tx`
      INSERT INTO organizations (user_id, name)
      VALUES (${user.id}, 'Cascade Test Organization')
    `;

    await tx`
      DELETE FROM users WHERE id = ${user.id}
    `;

    const organizationsAfterDelete = await tx`
      SELECT id
      FROM organizations
      WHERE user_id = ${user.id}
    `;

    expect(organizationsAfterDelete).toHaveLength(0);
  });
});

  it("prevents organizations from referencing nonexistent users", async () => {
  await expect(
    client`
      INSERT INTO organizations (user_id, name)
      VALUES (
        '00000000-0000-4000-8000-000000000001',
        'Invalid Organization'
      )
    `,
  ).rejects.toMatchObject({
    code: "23503",
  });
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

  it("enforces unique organization user IDs", async () => {
    const result = await client`
      SELECT indexname, indexdef
      FROM pg_indexes
      WHERE schemaname = 'public'
        AND tablename = 'organizations'
        AND indexname = 'organizations_user_id_unique'
    `;

    expect(result).toHaveLength(1);
    expect(result[0]?.indexdef).toContain("UNIQUE");
  });
});
