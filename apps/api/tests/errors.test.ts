
import express from "express";
import request from "supertest";
import { describe, expect, it } from "vitest";

import { AppError } from "../src/errors/app-error.js";
import { errorHandler } from "../src/errors/error-handler.js";

const testApp = express();

testApp.get("/test/not-found", (_req, _res, next) => {
  next(
    new AppError(
      "Donation not found",
      404,
      "DONATION_NOT_FOUND"
    )
  );
});

testApp.get("/test/server-error", (_req, _res, next) => {
  next(new Error("Database connection details"));
});

testApp.use(errorHandler);

describe("Centralized error handler", () => {
  it("returns a structured 404 response for AppError", async () => {
    const response = await request(testApp)
      .get("/test/not-found");

    expect(response.status).toBe(404);
    expect(response.body).toEqual({
      success: false,
      error: {
        code: "DONATION_NOT_FOUND",
        message: "Donation not found",
      },
    });
  });

  it("hides unexpected internal error details", async () => {
    const response = await request(testApp)
      .get("/test/server-error");

    expect(response.status).toBe(500);
    expect(response.body).toEqual({
      success: false,
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred",
      },
    });
  });
});
