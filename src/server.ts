import { createApp } from "./app.js";
import { NODE_ENV, PORT } from "./app.config.js";
import { connectDb, disconnectDb } from "./config/mongodb.config.js";

const main = async () => {
  await connectDb();

  const server = createApp().listen(PORT, () => {
    console.log(`Obirent API listening on http://localhost:${PORT}/api (${NODE_ENV})`);
  });

  const shutdown = (signal: string) => {
    console.log(`${signal} received: shutting down`);
    server.close(() => {
      void disconnectDb().finally(() => process.exit(0));
    });
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.on("SIGINT", () => shutdown("SIGINT"));
  process.on("SIGTERM", () => shutdown("SIGTERM"));
};

process.on("unhandledRejection", (reason) => {
  console.error("Unhandled rejection:", reason);
  process.exit(1);
});

main().catch((error) => {
  console.error("Failed to start server:", error);
  process.exit(1);
});