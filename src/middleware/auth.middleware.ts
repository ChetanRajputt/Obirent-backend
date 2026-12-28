import type { Request, RequestHandler } from "express";
import { AUTH_COOKIE_NAME } from "../lib/constants.js";
import { ApiError } from "../utils/apiError.js";
import { type TokenPayload, verifyToken } from "../utils/jwt.js";

export const authenticate: RequestHandler = (req, _res, next) => {
  const token: unknown = req.cookies?.[AUTH_COOKIE_NAME];
  const auth = typeof token === "string" ? verifyToken(token) : null;

  if (!auth) {
    next(ApiError.unauthorized());
    return;
  }

  req.auth = auth;
  next();
};

export const getAuth = (req: Request): TokenPayload => {
  if (!req.auth) {
    throw ApiError.unauthorized();
  }
  return req.auth;
};