import { model, Schema, Types } from "mongoose";

export interface UserSubscriptionRecord {
  userId: Types.ObjectId;
  planId: Types.ObjectId;
  startsAt: Date;
  expiresAt: Date;
}

const userSubscriptionSchema = new Schema<UserSubscriptionRecord>({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true, unique: true },
  planId: { type: Schema.Types.ObjectId, ref: "SubscriptionPlan", required: true },
  startsAt: { type: Date, required: true },
  expiresAt: { type: Date, required: true, index: true },
});

export const UserSubscriptionModel = model<UserSubscriptionRecord>("UserSubscription", userSubscriptionSchema);
