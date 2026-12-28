import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import "./helpers/validation.helper.js";
import { CLIENT_ORIGIN, NODE_ENV } from "./app.config.js";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";
import indexRouter from "./routes/index.js";

export const createApp = () => {
  const app = express();

   if (NODE_ENV === "production") app.set("trust proxy", 1);

  app.use(helmet());
  app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
  app.use(express.json({ limit: "100kb" }));
  app.use(cookieParser());

  app.use("/api", indexRouter);

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
};