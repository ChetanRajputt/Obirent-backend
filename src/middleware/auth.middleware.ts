import type { RequestHandler } from "express";
import { AUTH_SESSION_COOKIE } from "../lib/constants.js";
import { authService } from "../services/auth.service.js";
import { ApiError } from "../utils/apiError.js";

export const requireAuth: RequestHandler = async (req, _res, next) => {
  const token = req.cookies?.[AUTH_SESSION_COOKIE];
  if (!token) {
    throw ApiError.unauthorized("Not authenticated");
  }

  req.authUser = await authService.getUserForSession(token);
  next();
};

export const requireAdmin: RequestHandler = (req, _res, next) => {
  if (req.authUser?.role !== "admin") {
    throw ApiError.forbidden("Administrator access required");
  }
  next();
};
