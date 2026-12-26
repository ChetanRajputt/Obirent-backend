import type { RequestHandler } from "express";
import { CLIENT_ORIGIN } from "../app.config.js";
import { ApiError } from "../utils/apiError.js";

export const validateClientOrigin: RequestHandler = (req, _res, next) => {
  const origin = req.get("origin");
  if (origin && origin !== CLIENT_ORIGIN) {
    next(ApiError.forbidden("Request origin is not allowed"));
    return;
  }
  next();
};
