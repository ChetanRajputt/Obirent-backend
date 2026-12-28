import { Router } from "express";
import authRouter from "./auth.routes.js";
import healthRouter from "./health.routes.js";

const indexRouter = Router();

indexRouter.use("/health", healthRouter);
indexRouter.use("/auth", authRouter);

export default indexRouter;