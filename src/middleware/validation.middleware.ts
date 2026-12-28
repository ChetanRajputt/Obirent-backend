import type { Request, RequestHandler } from "express";
import { type InferType, type Schema, ValidationError } from "yup";
import { ApiError } from "../utils/apiError.js";

export const validate =
  (schema: Schema): RequestHandler =>
  async (req, _res, next) => {
    try {
      req.validated = await schema.validate(
        { body: req.body, query: req.query, params: req.params },
        { abortEarly: true, stripUnknown: true },
      );
      next();
    } catch (error) {
      next(error instanceof ValidationError ? ApiError.badRequest(error.errors[0] ?? "Invalid request") : error);
    }
  };

export const getValidated = <S extends Schema>(req: Request): InferType<S> => req.validated as InferType<S>;