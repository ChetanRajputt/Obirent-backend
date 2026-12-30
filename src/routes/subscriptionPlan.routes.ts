import { Router } from "express";
import { getMySubscription, listActivePlans, subscribeToPlan } from "../controllers/subscriptionPlan.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validateClientOrigin } from "../middleware/origin.middleware.js";
import { validate } from "../middleware/validation.middleware.js";
import { subscriptionPlanIdSchema } from "../validations/subscriptionPlan.schema.js";

export const subscriptionPlanRouter = Router();

subscriptionPlanRouter.get("/", listActivePlans);
subscriptionPlanRouter.post("/:id/subscribe", validateClientOrigin, requireAuth, validate(subscriptionPlanIdSchema), subscribeToPlan);

export const userSubscriptionRouter = Router();
userSubscriptionRouter.get("/me", requireAuth, getMySubscription);
