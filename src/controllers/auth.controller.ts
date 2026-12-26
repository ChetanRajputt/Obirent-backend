import type { RequestHandler } from "express";
import { AUTH_SESSION_COOKIE, AUTH_SESSION_TTL_MS } from "../lib/constants.js";
import { authService } from "../services/auth.service.js";
import type { LoginInput, RegisterInput } from "../types/auth.types.js";
import { sendCreated, sendSuccess } from "../helpers/response.helper.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: AUTH_SESSION_TTL_MS,
};

const register: RequestHandler = async (req, res) => {
  const { body } = req.validated as { body: RegisterInput };
  const session = await authService.register(body);
  res.cookie(AUTH_SESSION_COOKIE, session.token, cookieOptions);
  sendCreated(res, session.user, "Account created successfully");
};

const login: RequestHandler = async (req, res) => {
  const { body } = req.validated as { body: LoginInput };
  const session = await authService.login(body);
  res.cookie(AUTH_SESSION_COOKIE, session.token, cookieOptions);
  sendSuccess(res, session.user);
};

const getMe: RequestHandler = (req, res) => {
  if (!req.authUser) {
    throw new Error("Authenticated user was not attached to the request");
  }
  sendSuccess(res, req.authUser);
};

const logout: RequestHandler = async (req, res) => {
  await authService.logout(req.cookies?.[AUTH_SESSION_COOKIE]);
  res.clearCookie(AUTH_SESSION_COOKIE, {
    httpOnly: cookieOptions.httpOnly,
    secure: cookieOptions.secure,
    sameSite: cookieOptions.sameSite,
    path: cookieOptions.path,
  });
  sendSuccess(res, null);
};

export const authController = { register, login, getMe, logout };
