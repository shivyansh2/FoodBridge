import app from "./app.js";

const PORT = Number(process.env.PORT) || 4000;

const server = app.listen(PORT, () => {
  console.log(`FoodBridge API running at http://localhost:${PORT}`);
});

const shutdown = () => {
  console.log("Shutting down FoodBridge API...");

  server.close(() => {
    process.exit(0);
  });
};

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
