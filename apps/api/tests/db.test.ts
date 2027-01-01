
import { afterAll, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";

import { db, client } from "../src/db/index.js";

// Close the shared database connection after all tests finish.
afterAll(async () => {
  await client.end();
});

describe("Database connection", () => {
  it("connects to PostgreSQL and executes a query", async () => {
    const result = await db.execute(sql`SELECT 1 AS connected`);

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

  it("prevents organizations from referencing nonexistent users", async () => {
    await client.begin(async (tx) => {
      await expect(
        tx.savepoint((sp) =>
          sp`
            INSERT INTO organizations (user_id, name)
            VALUES (
              '00000000-0000-4000-8000-000000000001',
              'Invalid Organization'
            )
          `,
        ),
      ).rejects.toMatchObject({
        code: "23503",
      });
    });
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
});

describe("Donor profile database", () => {
  it("creates a valid donor profile", async () => {
    await client.begin(async (tx) => {
      const email = `donor-${crypto.randomUUID()}@example.test`;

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
          'Donor',
          'User',
          'DONOR'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'Test Restaurant')
        RETURNING id
      `;

      const [profile] = await tx`
        INSERT INTO donor_profiles (
          organization_id,
          business_type,
          contact_phone,
          average_daily_capacity
        )
        VALUES (
          ${organization.id},
          'RESTAURANT',
          '+919876543210',
          '25.50'
        )
        RETURNING *
      `;

      expect(profile.organization_id).toBe(organization.id);
      expect(profile.business_type).toBe("RESTAURANT");
      expect(profile.contact_phone).toBe("+919876543210");
      expect(profile.average_daily_capacity).toBe("25.50");
    });
  });

  it("prevents duplicate donor profiles for the same organization", async () => {
    await client.begin(async (tx) => {
      const email = `unique-donor-${crypto.randomUUID()}@example.test`;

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
          'Donor',
          'User',
          'DONOR'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'Unique Test Organization')
        RETURNING id
      `;

      await tx`
        INSERT INTO donor_profiles (
          organization_id,
          business_type,
          contact_phone
        )
        VALUES (
          ${organization.id},
          'RESTAURANT',
          '+919876543210'
        )
      `;

      await expect(
        tx.savepoint((sp) =>
          sp`
            INSERT INTO donor_profiles (
              organization_id,
              business_type,
              contact_phone
            )
            VALUES (
              ${organization.id},
              'HOTEL',
              '+919876543211'
            )
          `,
        ),
      ).rejects.toMatchObject({
        code: "23505",
      });
    });
  });

  it("rejects donor profiles referencing nonexistent organizations", async () => {
    await client.begin(async (tx) => {
      await expect(
        tx.savepoint((sp) =>
          sp`
            INSERT INTO donor_profiles (
              organization_id,
              business_type,
              contact_phone
            )
            VALUES (
              '00000000-0000-4000-8000-000000000002',
              'RESTAURANT',
              '+919876543210'
            )
          `,
        ),
      ).rejects.toMatchObject({
        code: "23503",
      });
    });
  });

  it("rejects negative donor daily capacity", async () => {
    await client.begin(async (tx) => {
      const email = `negative-donor-${crypto.randomUUID()}@example.test`;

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
          'Donor',
          'User',
          'DONOR'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'Negative Capacity Test')
        RETURNING id
      `;

      await expect(
        tx.savepoint((sp) =>
          sp`
            INSERT INTO donor_profiles (
              organization_id,
              business_type,
              contact_phone,
              average_daily_capacity
            )
            VALUES (
              ${organization.id},
              'RESTAURANT',
              '+919876543210',
              '-10.00'
            )
          `,
        ),
      ).rejects.toMatchObject({
        code: "23514",
      });
    });
  });

  it("deletes donor profiles when their organization is deleted", async () => {
    await client.begin(async (tx) => {
      const email = `donor-cascade-${crypto.randomUUID()}@example.test`;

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
          'Donor',
          'User',
          'DONOR'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'Donor Cascade Test')
        RETURNING id
      `;

      await tx`
        INSERT INTO donor_profiles (
          organization_id,
          business_type,
          contact_phone
        )
        VALUES (
          ${organization.id},
          'RESTAURANT',
          '+919876543210'
        )
      `;

      await tx`
        DELETE FROM organizations WHERE id = ${organization.id}
      `;

      const profilesAfterDelete = await tx`
        SELECT id
        FROM donor_profiles
        WHERE organization_id = ${organization.id}
      `;

      expect(profilesAfterDelete).toHaveLength(0);
    });
  });
});

describe("NGO profile database", () => {
  it("creates a valid NGO profile", async () => {
    await client.begin(async (tx) => {
      const email = `ngo-${crypto.randomUUID()}@example.test`;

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
          'NGO',
          'User',
          'NGO'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'Test NGO')
        RETURNING id
      `;

      const [profile] = await tx`
        INSERT INTO ngo_profiles (
          organization_id,
          registration_number,
          contact_phone,
          beneficiary_count
        )
        VALUES (
          ${organization.id},
          'NGO/2027/001',
          '+919876543210',
          250
        )
        RETURNING *
      `;

      expect(profile.organization_id).toBe(organization.id);
      expect(profile.registration_number).toBe("NGO/2027/001");
      expect(profile.contact_phone).toBe("+919876543210");
      expect(profile.beneficiary_count).toBe(250);
    });
  });

  it("prevents duplicate NGO profiles for the same organization", async () => {
    await client.begin(async (tx) => {
      const email = `unique-ngo-${crypto.randomUUID()}@example.test`;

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
          'NGO',
          'User',
          'NGO'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'Unique Test NGO')
        RETURNING id
      `;

      await tx`
        INSERT INTO ngo_profiles (
          organization_id,
          registration_number,
          contact_phone
        )
        VALUES (
          ${organization.id},
          'NGO/2027/002',
          '+919876543210'
        )
      `;

      await expect(
        tx.savepoint((sp) =>
          sp`
            INSERT INTO ngo_profiles (
              organization_id,
              registration_number,
              contact_phone
            )
            VALUES (
              ${organization.id},
              'NGO/2027/003',
              '+919876543211'
            )
          `,
        ),
      ).rejects.toMatchObject({
        code: "23505",
      });
    });
  });

  it("rejects NGO profiles referencing nonexistent organizations", async () => {
    await client.begin(async (tx) => {
      await expect(
        tx.savepoint((sp) =>
          sp`
            INSERT INTO ngo_profiles (
              organization_id,
              registration_number,
              contact_phone
            )
            VALUES (
              '00000000-0000-4000-8000-000000000003',
              'NGO/2027/004',
              '+919876543210'
            )
          `,
        ),
      ).rejects.toMatchObject({
        code: "23503",
      });
    });
  });

  it("rejects negative NGO beneficiary counts", async () => {
    await client.begin(async (tx) => {
      const email = `negative-ngo-${crypto.randomUUID()}@example.test`;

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
          'NGO',
          'User',
          'NGO'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'Negative Beneficiary NGO')
        RETURNING id
      `;

      await expect(
        tx.savepoint((sp) =>
          sp`
            INSERT INTO ngo_profiles (
              organization_id,
              registration_number,
              contact_phone,
              beneficiary_count
            )
            VALUES (
              ${organization.id},
              'NGO/2027/005',
              '+919876543210',
              -10
            )
          `,
        ),
      ).rejects.toMatchObject({
        code: "23514",
      });
    });
  });

  it("deletes NGO profiles when their organization is deleted", async () => {
    await client.begin(async (tx) => {
      const email = `ngo-cascade-${crypto.randomUUID()}@example.test`;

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
          'NGO',
          'User',
          'NGO'
        )
        RETURNING id
      `;

      const [organization] = await tx`
        INSERT INTO organizations (user_id, name)
        VALUES (${user.id}, 'NGO Cascade Test')
        RETURNING id
      `;

      await tx`
        INSERT INTO ngo_profiles (
          organization_id,
          registration_number,
          contact_phone
        )
        VALUES (
          ${organization.id},
          'NGO/2027/006',
          '+919876543210'
        )
      `;

      await tx`
        DELETE FROM organizations WHERE id = ${organization.id}
      `;

      const profilesAfterDelete = await tx`
        SELECT id
        FROM ngo_profiles
        WHERE organization_id = ${organization.id}
      `;

      expect(profilesAfterDelete).toHaveLength(0);
    });
  });
});
