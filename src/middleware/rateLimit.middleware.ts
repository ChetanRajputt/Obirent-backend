import { rateLimit } from "express-rate-limit";
import { NODE_ENV } from "../app.config.js";
import { API_STATUS } from "../lib/constants.js";
import { ApiError } from "../utils/apiError.js";

export const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: NODE_ENV === "production" ? 10 : 100,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  handler: (_req, _res, next) => {
    next(new ApiError("Too many attempts. Please try again in a few minutes.", API_STATUS.TOO_MANY_REQUESTS));
  },
});