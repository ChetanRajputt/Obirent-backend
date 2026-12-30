import type { RequestHandler } from "express";
import { sendCreated, sendSuccess } from "../helpers/response.helper.js";
import { adminService } from "../services/admin.service.js";
import { subscriptionPlanService } from "../services/subscriptionPlan.service.js";
import type { SubscriptionPlanInput } from "../models/subscriptionPlan.model.js";
import { ApiError } from "../utils/apiError.js";

const listUsers: RequestHandler = async (_req, res) => {
  sendSuccess(res, await adminService.listUsers());
};

const setUserBlocked: RequestHandler = async (req, res) => {
  const { params, body } = req.validated as { params: { id: string }; body: { isBlocked: boolean } };
  const actor = req.authUser;
  if (!actor) throw ApiError.unauthorized();
  sendSuccess(res, await adminService.setUserBlocked(params.id, body.isBlocked, actor.id));
};

const listPlans: RequestHandler = async (_req, res) => {
  sendSuccess(res, await subscriptionPlanService.listAll());
};

const createPlan: RequestHandler = async (req, res) => {
  const { body } = req.validated as { body: SubscriptionPlanInput };
  sendCreated(res, await subscriptionPlanService.create(body), "Subscription plan created");
};

const updatePlan: RequestHandler = async (req, res) => {
  const { params, body } = req.validated as { params: { id: string }; body: SubscriptionPlanInput };
  sendSuccess(res, await subscriptionPlanService.update(params.id, body));
};

const deletePlan: RequestHandler = async (req, res) => {
  const { params } = req.validated as { params: { id: string } };
  await subscriptionPlanService.remove(params.id);
  sendSuccess(res, null, { message: "Subscription plan deleted" });
};

export const adminController = { listUsers, setUserBlocked, listPlans, createPlan, updatePlan, deletePlan };
