import { Router } from "express";
import authRouter from "./auth.routes.js";
import categoryRouter from "./category.routes.js";
import healthRouter from "./health.routes.js";

const indexRouter = Router();

indexRouter.use("/health", healthRouter);
indexRouter.use("/auth", authRouter);
indexRouter.use("/categories", categoryRouter);

export default indexRouter;