import express, { type Express } from "express";
import { errorHandler } from "./errors/error-handler.js";

const app: Express = express();

app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    message: "FoodBridge API is healthy",
    service: "foodbridge-api",
    timestamp: new Date().toISOString(),
  });
});

// Error handling must be registered after routes.
app.use(errorHandler);

export default app;