
import { describe, expect, it } from "vitest";

import { envSchema } from "../src/config/env.schema.js";

const validDatabaseUrl =
  "postgres://foodbridge:test_password@localhost:5432/foodbridge";

describe("Environment configuration", () => {
  it("accepts valid environment variables", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "development",
      PORT: "4000",
      DATABASE_URL: validDatabaseUrl,
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.PORT).toBe(4000);
      expect(result.data.NODE_ENV).toBe("development");
      expect(result.data.DATABASE_URL).toBe(validDatabaseUrl);
    }
  });

  it("rejects ports above 65535", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "development",
      PORT: "70000",
      DATABASE_URL: validDatabaseUrl,
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid NODE_ENV values", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "staging",
      PORT: "4000",
      DATABASE_URL: validDatabaseUrl,
    });

    expect(result.success).toBe(false);
  });

  it("uses default values when optional variables are missing", () => {
    const result = envSchema.safeParse({
      DATABASE_URL: validDatabaseUrl,
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.PORT).toBe(4000);
      expect(result.data.NODE_ENV).toBe("development");
    }
  });

  it("rejects decimal ports", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "development",
      PORT: "4000.5",
      DATABASE_URL: validDatabaseUrl,
    });

    expect(result.success).toBe(false);
  });

  it("rejects non-PostgreSQL database URLs", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "development",
      PORT: "4000",
      DATABASE_URL: "https://example.com",
    });

    expect(result.success).toBe(false);
  });
});
