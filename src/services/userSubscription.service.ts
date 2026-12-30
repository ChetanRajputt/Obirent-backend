import mongoose from "mongoose";
import { productRepository } from "../repositories/product.repository.js";
import { subscriptionPlanRepository } from "../repositories/subscriptionPlan.repository.js";
import { userSubscriptionRepository } from "../repositories/userSubscription.repository.js";
import { ApiError } from "../utils/apiError.js";

const getActiveForUser = async (userId: string) => {
  const subscription = await userSubscriptionRepository.findByUserId(new mongoose.Types.ObjectId(userId));
  if (!subscription || subscription.expiresAt <= new Date()) return null;

  const plan = await subscriptionPlanRepository.findById(subscription.planId);
  if (!plan) return null;

  return {
    id: subscription._id.toString(),
    startsAt: subscription.startsAt.toISOString(),
    expiresAt: subscription.expiresAt.toISOString(),
    plan: {
      id: plan._id.toString(),
      name: plan.name,
      description: plan.description,
      price: plan.price,
      durationDays: plan.durationDays,
      listingLimit: plan.listingLimit,
    },
  };
};

const getForUser = getActiveForUser;

const subscribe = async (userId: string, planId: string) => {
  if (!mongoose.isValidObjectId(planId)) throw ApiError.notFound("Subscription plan not found");
  if (await getActiveForUser(userId)) {
    throw ApiError.conflict("You already have an active subscription");
  }

  const plan = await subscriptionPlanRepository.findById(planId);
  if (!plan || !plan.isActive) throw ApiError.notFound("Subscription plan not found");
  const publishedCount = await productRepository.countPublishedByOwner(new mongoose.Types.ObjectId(userId));
  if (publishedCount > plan.listingLimit) {
    throw ApiError.conflict("Delete listings until you are within this plan's active listing limit");
  }

  const startsAt = new Date();
  const expiresAt = new Date(startsAt.getTime() + plan.durationDays * 24 * 60 * 60 * 1000);
  await userSubscriptionRepository.assign(
    new mongoose.Types.ObjectId(userId),
    plan._id,
    startsAt,
    expiresAt,
  );
  const activeSubscription = await getActiveForUser(userId);
  if (!activeSubscription) throw new Error("Subscription could not be loaded after activation");
  return activeSubscription;
};

export const userSubscriptionService = { getActiveForUser, getForUser, subscribe };
