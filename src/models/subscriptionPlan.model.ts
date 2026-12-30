import { model, Schema, type HydratedDocument } from "mongoose";

export interface SubscriptionPlanRecord {
  name: string;
  description: string;
  price: number;
  durationDays: number;
  listingLimit: number;
  isActive: boolean;
  createdAt?: Date;
}

export type SubscriptionPlanInput = Pick<
  SubscriptionPlanRecord,
  "name" | "description" | "price" | "durationDays" | "listingLimit" | "isActive"
>;

export type SubscriptionPlanDocument = HydratedDocument<SubscriptionPlanRecord>;

const subscriptionPlanSchema = new Schema<SubscriptionPlanRecord>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 80, unique: true },
    description: { type: String, required: true, trim: true, maxlength: 500 },
    price: { type: Number, required: true, min: 0 },
    durationDays: { type: Number, required: true, min: 1 },
    listingLimit: { type: Number, required: true, min: 1 },
    isActive: { type: Boolean, required: true, default: true },
  },
  { timestamps: true },
);

export const SubscriptionPlanModel = model<SubscriptionPlanRecord>("SubscriptionPlan", subscriptionPlanSchema);
