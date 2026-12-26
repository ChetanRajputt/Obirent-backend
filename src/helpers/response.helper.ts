import type { Response } from "express";
import { API_STATUS } from "../lib/constants.js";

export interface ApiSuccess<T> {
  success: true;
  message?: string;
  data: T;
}

export interface ApiFailure {
  success: false;
  message: string;
}

interface SendOptions {
  status?: number;
  message?: string;
}

export function sendSuccess<T>(res: Response, data: T, { status = API_STATUS.OK, message }: SendOptions = {}): void {
  const body: ApiSuccess<T> = message ? { success: true, message, data } : { success: true, data };
  res.status(status).json(body);
}

export const sendCreated = <T>(res: Response, data: T, message?: string): void =>
  sendSuccess(res, data, { status: API_STATUS.CREATED, message });