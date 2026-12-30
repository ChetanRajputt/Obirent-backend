import type { SubscriptionPlanDocument, SubscriptionPlanInput } from "../models/subscriptionPlan.model.js";
import { subscriptionPlanRepository } from "../repositories/subscriptionPlan.repository.js";
import { userSubscriptionRepository } from "../repositories/userSubscription.repository.js";
import { ApiError } from "../utils/apiError.js";

const toPlan = (plan: SubscriptionPlanDocument) => ({
  id: plan._id.toString(),
  name: plan.name,
  description: plan.description,
  price: plan.price,
  durationDays: plan.durationDays,
  listingLimit: plan.listingLimit,
  isActive: plan.isActive,
  createdAt: plan.createdAt?.toISOString() ?? new Date().toISOString(),
});

const listActive = async () => (await subscriptionPlanRepository.findActive()).map(toPlan);
const listAll = async () => (await subscriptionPlanRepository.findAll()).map(toPlan);

const create = async (input: SubscriptionPlanInput) => toPlan(await subscriptionPlanRepository.create(input));

const update = async (id: string, input: SubscriptionPlanInput) => {
  const plan = await subscriptionPlanRepository.updateById(id, input);
  if (!plan) throw ApiError.notFound("Subscription plan not found");
  return toPlan(plan);
};

const remove = async (id: string): Promise<void> => {
  const existing = await subscriptionPlanRepository.findById(id);
  if (!existing) throw ApiError.notFound("Subscription plan not found");
  if (await userSubscriptionRepository.countActiveByPlanId(existing._id, new Date())) {
    throw ApiError.conflict("Cannot delete a plan with active subscriptions");
  }
  await subscriptionPlanRepository.deleteById(id);
};

export const subscriptionPlanService = { listActive, listAll, create, update, remove };
