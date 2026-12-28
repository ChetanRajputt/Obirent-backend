import type { TokenPayload } from "../utils/jwt.js";

export {};

declare global {
  namespace Express {
    interface Request {
      validated?: unknown;
      auth?: TokenPayload;
    }
  }
}