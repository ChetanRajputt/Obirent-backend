import { Router } from "express";
import { authController } from "../controllers/auth.controller.js";
import { requireAuth } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validation.middleware.js";
import { validateClientOrigin } from "../middleware/origin.middleware.js";
import { loginSchema, registerSchema } from "../validations/auth.schema.js";

export const authRouter = Router();

authRouter.post("/register", validateClientOrigin, validate(registerSchema), authController.register);
authRouter.post("/login", validateClientOrigin, validate(loginSchema), authController.login);
authRouter.get("/me", requireAuth, authController.getMe);
authRouter.post("/logout", validateClientOrigin, authController.logout);
