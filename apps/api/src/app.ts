import express, { type Express } from "express";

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

export default app;