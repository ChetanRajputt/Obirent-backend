import type { RequestHandler } from "express";
import { isDbConnected } from "../config/mongodb.config.js";
import { API_STATUS } from "../lib/constants.js";

export const getHealth: RequestHandler = (_req, res) => {
  const database = isDbConnected();
  res.status(database ? API_STATUS.OK : API_STATUS.SERVICE_UNAVAILABLE).json({
    success: database,
    data: {
      status: database ? "ok" : "degraded",
      database: database ? "connected" : "disconnected",
      uptimeSeconds: Math.round(process.uptime()),
    },
  });
};