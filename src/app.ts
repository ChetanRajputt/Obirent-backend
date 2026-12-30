import cookieParser from "cookie-parser";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { CLIENT_ORIGIN } from "./app.config.js";
import { uploadsDirectory } from "./helpers/productImage.helper.js";
import { errorHandler, notFoundHandler } from "./middleware/error.middleware.js";
import { adminRouter } from "./routes/admin.routes.js";
import { authRouter } from "./routes/auth.routes.js";
import { productRouter } from "./routes/product.routes.js";
import { subscriptionPlanRouter, userSubscriptionRouter } from "./routes/subscriptionPlan.routes.js";

export const app = express();

app.use(helmet());
app.use(cors({ origin: CLIENT_ORIGIN, credentials: true }));
app.use(express.json({ limit: "10kb" }));
app.use(cookieParser());
app.use(
  "/uploads",
  (_req, res, next) => {
    res.setHeader("Cross-Origin-Resource-Policy", "cross-origin");
    next();
  },
  express.static(uploadsDirectory, { maxAge: "1y", immutable: true }),
);
app.use("/api/auth", authRouter);
app.use("/api/admin", adminRouter);
app.use("/api/plans", subscriptionPlanRouter);
app.use("/api/subscriptions", userSubscriptionRouter);
app.use("/api", productRouter);
app.use(notFoundHandler);
app.use(errorHandler);
