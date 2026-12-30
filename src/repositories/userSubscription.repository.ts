import type { Types } from "mongoose";
import { UserSubscriptionModel } from "../models/userSubscription.model.js";

const findByUserId = (userId: Types.ObjectId) => UserSubscriptionModel.findOne({ userId }).exec();

const assign = (userId: Types.ObjectId, planId: Types.ObjectId, startsAt: Date, expiresAt: Date) =>
  UserSubscriptionModel.findOneAndUpdate(
    { userId, expiresAt: { $lte: startsAt } },
    { $set: { userId, planId, startsAt, expiresAt } },
    { upsert: true, returnDocument: "after", runValidators: true },
  ).exec();

const countActiveByPlanId = (planId: Types.ObjectId, now: Date) =>
  UserSubscriptionModel.countDocuments({ planId, expiresAt: { $gt: now } }).exec();

const findActiveUserIds = (now: Date) => UserSubscriptionModel.find({ expiresAt: { $gt: now } }).distinct("userId").exec();

export const userSubscriptionRepository = { findByUserId, assign, countActiveByPlanId, findActiveUserIds };
