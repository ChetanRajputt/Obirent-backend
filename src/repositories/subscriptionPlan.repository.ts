import type { Types } from "mongoose";
import { SubscriptionPlanModel, type SubscriptionPlanInput } from "../models/subscriptionPlan.model.js";

const findActive = () => SubscriptionPlanModel.find({ isActive: true }).sort({ price: 1, _id: 1 }).exec();
const findAll = () => SubscriptionPlanModel.find().sort({ price: 1, _id: 1 }).exec();
const findById = (id: string | Types.ObjectId) => SubscriptionPlanModel.findById(id).exec();
const create = (input: SubscriptionPlanInput) => SubscriptionPlanModel.create(input);
const updateById = (id: string, input: SubscriptionPlanInput) =>
  SubscriptionPlanModel.findByIdAndUpdate(id, { $set: input }, { returnDocument: "after", runValidators: true }).exec();
const deleteById = (id: string) => SubscriptionPlanModel.findByIdAndDelete(id).exec();

export const subscriptionPlanRepository = { findActive, findAll, findById, create, updateById, deleteById };
