import mongoose from "mongoose";
import multer from "multer";
import type { ErrorRequestHandler, RequestHandler } from "express";
import { API_STATUS } from "../lib/constants.js";
import type { ApiFailure } from "../helpers/response.helper.js";
import { ApiError } from "../utils/apiError.js";

const isDuplicateKeyError = (error: unknown): error is { code: 11000; keyPattern?: Record<string, unknown> } =>
  typeof error === "object" && error !== null && (error as { code?: unknown }).code === 11000;

// Errors raised by Express itself (bad JSON, body too large) carry a status and are safe to show.
const isHttpError = (error: unknown): error is { status: number; message: string; expose?: boolean; type?: string } =>
  typeof error === "object" &&
  error !== null &&
  typeof (error as { status?: unknown }).status === "number" &&
  (error as { expose?: unknown }).expose === true;

const resolveError = (error: unknown): { status: number; message: string } => {
  if (error instanceof ApiError) {
    return { status: error.status, message: error.message };
  }

  if (isDuplicateKeyError(error)) {
    const field = Object.keys(error.keyPattern ?? {})[0];
    return { status: API_STATUS.CONFLICT, message: field ? `A record with this ${field} already exists` : "Record already exists" };
  }

  if (error instanceof mongoose.Error.CastError) {
    return { status: API_STATUS.BAD_REQUEST, message: `Invalid value for ${error.path}` };
  }

  if (error instanceof mongoose.Error.ValidationError) {
    return { status: API_STATUS.BAD_REQUEST, message: Object.values(error.errors)[0]?.message ?? "Invalid data" };
  }

  if (error instanceof multer.MulterError) {
    return {
      status: API_STATUS.BAD_REQUEST,
      message: error.code === "LIMIT_FILE_SIZE" ? "Each photo must be 5 MB or smaller" : "Invalid image upload",
    };
  }

  if (isHttpError(error)) {
    return { status: error.status, message: error.type === "entity.parse.failed" ? "Malformed JSON body" : error.message };
  }

  return { status: API_STATUS.INTERNAL_ERROR, message: "Something went wrong. Please try again." };
};

export const notFoundHandler: RequestHandler = (req, _res, next) => {
  next(ApiError.notFound(`Route not found: ${req.method} ${req.originalUrl}`));
};

export const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  if (res.headersSent) {
    next(error);
    return;
  }

  const { status, message } = resolveError(error);

  if (status >= API_STATUS.INTERNAL_ERROR) {
    console.error(`[${req.method} ${req.originalUrl}]`, error);
  }

  const body: ApiFailure = { success: false, message };
  res.status(status).json(body);
};