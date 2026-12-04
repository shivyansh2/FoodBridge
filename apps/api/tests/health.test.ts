import { describe, expect, it } from "vitest";
import request from "supertest";

import app from "../src/app.js";

describe("GET /api/health", () => {
  it("returns a healthy API response", async () => {
    const response = await request(app).get("/api/health");

    expect(response.status).toBe(200);
    expect(response.body.success).toBe(true);
    expect(response.body.service).toBe("foodbridge-api");
    expect(response.body.message).toBe(
      "FoodBridge API is healthy",
    );
    expect(response.body.timestamp).toBeDefined();
  });
});
