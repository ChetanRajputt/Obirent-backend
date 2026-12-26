import { API_STATUS } from "../lib/constants.js";

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status: number = API_STATUS.BAD_REQUEST,
  ) {
    super(message);
    this.name = "ApiError";
  }

  static badRequest = (message: string) => new ApiError(message, API_STATUS.BAD_REQUEST);
  static unauthorized = (message = "Authentication required") => new ApiError(message, API_STATUS.UNAUTHORIZED);
  static forbidden = (message = "You do not have permission to do this") => new ApiError(message, API_STATUS.FORBIDDEN);
  static notFound = (message = "Resource not found") => new ApiError(message, API_STATUS.NOT_FOUND);
  static conflict = (message: string) => new ApiError(message, API_STATUS.CONFLICT);
}