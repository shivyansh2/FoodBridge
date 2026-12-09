import { describe, expect, it } from "vitest";

import { envSchema } from "../src/config/env.schema.js";

describe("Environment configuration", () => {
  it("accepts valid environment variables", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "development",
      PORT: "4000",
    });

    expect(result.success).toBe(true);

    if (result.success) {
      expect(result.data.PORT).toBe(4000);
      expect(result.data.NODE_ENV).toBe("development");
    }
  });

  it("rejects ports above 65535", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "development",
      PORT: "70000",
    });

    expect(result.success).toBe(false);
  });

  it("rejects invalid NODE_ENV values", () => {
    const result = envSchema.safeParse({
      NODE_ENV: "staging",
      PORT: "4000",
    });

    expect(result.success).toBe(false);
  });

  it("uses default values when variables are missing", () => {
    const result = envSchema.safeParse({});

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
    });

    expect(result.success).toBe(false);
  });
});