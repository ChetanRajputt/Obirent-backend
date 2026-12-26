import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../app.config.js";
import { USER_ROLES, type UserRole } from "../models/user.model.js";

export const TOKEN_TTL_SECONDS = 60 * 60 * 24 * 7;

export interface TokenPayload {
  userId: string;
  role: UserRole;
}

const isRole = (value: unknown): value is UserRole => USER_ROLES.includes(value as UserRole);

export const signToken = ({ userId, role }: TokenPayload): string =>
  jwt.sign({ role }, JWT_SECRET, { algorithm: "HS256", subject: userId, expiresIn: TOKEN_TTL_SECONDS });

export const verifyToken = (token: string): TokenPayload | null => {
  try {
    const payload = jwt.verify(token, JWT_SECRET, { algorithms: ["HS256"] });
    if (typeof payload === "string" || !payload.sub || !isRole(payload.role)) return null;
    return { userId: payload.sub, role: payload.role };
  } catch {
    return null;
  }
};