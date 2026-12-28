import type { CookieOptions, Response } from "express";
import { NODE_ENV } from "../app.config.js";
import { AUTH_COOKIE_NAME } from "../lib/constants.js";
import { TOKEN_TTL_SECONDS } from "../utils/jwt.js";

const baseOptions: CookieOptions = {
    httpOnly: true,
    sameSite: "lax",
    secure: NODE_ENV === "production",
    path: "/",
};

export const setAuthCookie = (res: Response, token: string): void => {
    res.cookie(AUTH_COOKIE_NAME, token, { ...baseOptions, maxAge: TOKEN_TTL_SECONDS * 1000 });
};

export const clearAuthCookie = (res: Response): void => {
    res.clearCookie(AUTH_COOKIE_NAME, baseOptions);
};