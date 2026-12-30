import { Router } from "express";
import { adminController } from "../controllers/admin.controller.js";
import { requireAdmin, requireAuth } from "../middleware/auth.middleware.js";
import { validateClientOrigin } from "../middleware/origin.middleware.js";
import { validate } from "../middleware/validation.middleware.js";
import { updateUserBlockSchema } from "../validations/admin.schema.js";
import { subscriptionPlanIdSchema, subscriptionPlanSchema } from "../validations/subscriptionPlan.schema.js";

export const adminRouter = Router();

adminRouter.use(requireAuth, requireAdmin);
adminRouter.get("/users", adminController.listUsers);
adminRouter.patch("/users/:id/block", validateClientOrigin, validate(updateUserBlockSchema), adminController.setUserBlocked);
adminRouter.get("/plans", adminController.listPlans);
adminRouter.post("/plans", validateClientOrigin, validate(subscriptionPlanSchema), adminController.createPlan);
adminRouter.patch(
  "/plans/:id",
  validateClientOrigin,
  validate(subscriptionPlanIdSchema.concat(subscriptionPlanSchema)),
  adminController.updatePlan,
);
adminRouter.delete("/plans/:id", validateClientOrigin, validate(subscriptionPlanIdSchema), adminController.deletePlan);
