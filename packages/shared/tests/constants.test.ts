import { describe, expect, it } from "vitest";

import {
  USER_ROLES,
  DONATION_STATUSES,
  DELIVERY_STATUSES,
} from "../src/index.js";

describe("FoodBridge shared constants", () => {
  it("contains all four user roles", () => {
    expect(USER_ROLES).toHaveLength(4);
    expect(USER_ROLES).toContain("DONOR");
    expect(USER_ROLES).toContain("NGO");
    expect(USER_ROLES).toContain("VOLUNTEER");
    expect(USER_ROLES).toContain("ADMIN");
  });

  it("contains all donation statuses", () => {
    expect(DONATION_STATUSES).toHaveLength(5);
    expect(DONATION_STATUSES).toContain("AVAILABLE");
    expect(DONATION_STATUSES).toContain("DELIVERED");
    expect(DONATION_STATUSES).toContain("CANCELLED");
  });

  it("contains all delivery statuses", () => {
    expect(DELIVERY_STATUSES).toHaveLength(8);
    expect(DELIVERY_STATUSES).toContain("PENDING");
    expect(DELIVERY_STATUSES).toContain("IN_TRANSIT");
    expect(DELIVERY_STATUSES).toContain("DELIVERED");
  });

  it("does not contain duplicate values", () => {
    expect(new Set(USER_ROLES).size).toBe(USER_ROLES.length);
    expect(new Set(DONATION_STATUSES).size).toBe(
      DONATION_STATUSES.length,
    );
    expect(new Set(DELIVERY_STATUSES).size).toBe(
      DELIVERY_STATUSES.length,
    );
  });
});