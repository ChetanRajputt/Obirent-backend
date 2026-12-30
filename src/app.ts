import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { resolve } from "node:path";
import { CLIENT_ORIGIN } from "./app.config.js";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";
import { authRouter } from "./routes/auth.routes.js";
import { productRouter } from "./routes/product.routes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use("/uploads", express.static(resolve(process.cwd(), "public", "uploads"), { maxAge: "1y", immutable: true }));
app.use("/api/auth", authRouter);
app.use("/api", productRouter);
app.use(notFoundHandler);
app.use(errorHandler);
