import type { RequestHandler } from "express";
import { sendSuccess } from "../helpers/response.helper.js";
import { subscriptionPlanService } from "../services/subscriptionPlan.service.js";
import { userSubscriptionService } from "../services/userSubscription.service.js";
import { ApiError } from "../utils/apiError.js";

export const listActivePlans: RequestHandler = async (_req, res) => {
  sendSuccess(res, await subscriptionPlanService.listActive());
};

export const subscribeToPlan: RequestHandler = async (req, res) => {
  if (!req.authUser) throw ApiError.unauthorized();
  const { params } = req.validated as { params: { id: string } };
  sendSuccess(res, await userSubscriptionService.subscribe(req.authUser.id, params.id), { message: "Plan activated" });
};

export const getMySubscription: RequestHandler = async (req, res) => {
  if (!req.authUser) throw ApiError.unauthorized();
  sendSuccess(res, await userSubscriptionService.getForUser(req.authUser.id));
};
