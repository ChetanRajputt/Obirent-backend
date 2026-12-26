import { app } from "./app.js";
import { PORT } from "./app.config.js";
import { connectDb } from "./config/mongodb.config.js";

const startServer = async (): Promise<void> => {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`Obirent API listening on port ${PORT}`);
  });
};

startServer().catch((error: unknown) => {
  console.error("Failed to start Obirent API", error);
  process.exitCode = 1;
});
