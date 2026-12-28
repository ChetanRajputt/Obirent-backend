import type { RequestHandler } from "express";
import { clearAuthCookie, setAuthCookie } from "../helpers/cookie.helper.js";
import { sendCreated, sendSuccess } from "../helpers/response.helper.js";
import { getValidated } from "../middleware/validation.middleware.js";
import userResource from "../resources/user.resource.js";
import authService from "../services/auth.service.js";
import type { loginSchema, registerSchema } from "../validations/auth.schema.js";
import { getAuth } from "../middleware/auth.middleware.js";

export const register: RequestHandler = async (req, res) => {
  const { body } = getValidated<typeof registerSchema>(req);
  const { user, token } = await authService.register(body);

  setAuthCookie(res, token);
  sendCreated(res, userResource.toAuthUser(user), "Account created");
};

export const login: RequestHandler = async (req, res) => {
  const { body } = getValidated<typeof loginSchema>(req);
  const { user, token } = await authService.login(body);

  setAuthCookie(res, token);
  sendSuccess(res, userResource.toAuthUser(user), { message: "Logged in" });
};

export const logout: RequestHandler = (_req, res) => {
  clearAuthCookie(res);
  sendSuccess(res, null, { message: "Logged out" });
};

export const me: RequestHandler = async (req, res) => {
  const { userId } = getAuth(req);
  const user = await authService.getCurrentUser(userId);

  sendSuccess(res, userResource.toAuthUser(user));
};