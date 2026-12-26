import { Router } from "express";
import healthRouter from "./health.routes.js";

const indexRouter = Router();

indexRouter.use("/health", healthRouter);

export default indexRouter;