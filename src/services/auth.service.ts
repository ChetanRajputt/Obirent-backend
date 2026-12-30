import { createHash, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { ApiError } from "../utils/apiError.js";
import { AUTH_SESSION_TTL_MS } from "../lib/constants.js";
import { authRepository } from "../repositories/auth.repository.js";
import type { AuthSession, AuthUser, LoginInput, RegisterInput } from "../types/auth.types.js";
import type { UserDocument } from "../models/user.model.js";

const PASSWORD_KEY_LENGTH = 64;
const DUMMY_SALT = "00000000000000000000000000000000";

const derivePasswordKey = (password: string, salt: string): Promise<Buffer> =>
  new Promise((resolve, reject) => {
    scrypt(password, salt, PASSWORD_KEY_LENGTH, (error, key) => {
      if (error) {
        reject(error);
        return;
      }
      resolve(key);
    });
  });

const hashPassword = async (password: string): Promise<string> => {
  const salt = randomBytes(16).toString("hex");
  const key = await derivePasswordKey(password, salt);
  return `${salt}:${key.toString("hex")}`;
};

const verifyPassword = async (password: string, storedHash: string | undefined): Promise<boolean> => {
  const [salt, encodedKey] = storedHash?.split(":") ?? [];
  const validSalt = salt !== undefined && /^[a-f\d]{32}$/i.test(salt);
  const validKey = encodedKey !== undefined && /^[a-f\d]{128}$/i.test(encodedKey);
  const actualKey = await derivePasswordKey(password, validSalt ? salt : DUMMY_SALT);
  const expectedKey = validKey ? Buffer.from(encodedKey, "hex") : Buffer.alloc(PASSWORD_KEY_LENGTH);
  const matches = timingSafeEqual(actualKey, expectedKey);
  return validSalt && validKey && matches;
};

const toAuthUser = (user: UserDocument): AuthUser => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
});

const hashToken = (token: string): string => createHash("sha256").update(token).digest("hex");

const createSession = async (user: UserDocument): Promise<AuthSession> => {
  const token = randomBytes(32).toString("hex");
  await authRepository.createSession(user._id, hashToken(token), new Date(Date.now() + AUTH_SESSION_TTL_MS));
  return { user: toAuthUser(user), token };
};

const register = async (input: RegisterInput): Promise<AuthSession> => {
  const existingUser = await authRepository.findUserByEmail(input.email);
  if (existingUser) {
    throw ApiError.conflict("An account with this email already exists");
  }

  const user = await authRepository.createUser({
    name: input.name,
    email: input.email,
    phone: input.phone,
    passwordHash: await hashPassword(input.password),
  });

  return createSession(user);
};

const login = async ({ email, password }: LoginInput): Promise<AuthSession> => {
  const user = await authRepository.findUserByEmail(email);
  const passwordMatches = await verifyPassword(password, user?.passwordHash);
  if (!user || !passwordMatches) {
    throw ApiError.unauthorized("Invalid email or password");
  }
  if (user.isBlocked) {
    throw ApiError.forbidden("This account has been blocked");
  }

  return createSession(user);
};

const getUserForSession = async (token: string): Promise<AuthUser> => {
  const tokenHash = hashToken(token);
  const session = await authRepository.findSession(tokenHash, new Date());
  if (!session) {
    throw ApiError.unauthorized("Not authenticated");
  }

  const user = await authRepository.findUserById(session.userId);
  if (!user || user.isBlocked) {
    await authRepository.deleteSession(tokenHash);
    throw ApiError.unauthorized("Not authenticated");
  }

  return toAuthUser(user);
};

const logout = async (token: string | undefined): Promise<void> => {
  if (token) {
    await authRepository.deleteSession(hashToken(token));
  }
};

export const authService = { register, login, getUserForSession, logout };
