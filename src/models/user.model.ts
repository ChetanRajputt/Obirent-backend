import { model, Schema, type HydratedDocument } from "mongoose";
import type { AuthRole } from "../types/auth.types.js";

export interface UserRecord {
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: AuthRole;
  isBlocked: boolean;
  createdAt?: Date;
}

export type UserDocument = HydratedDocument<UserRecord>;

const userSchema = new Schema<UserRecord>(
  {
    name: { type: String, required: true, trim: true, minlength: 2, maxlength: 60 },
    email: { type: String, required: true, trim: true, lowercase: true, maxlength: 254 },
    phone: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["user", "admin"], default: "user", required: true },
    isBlocked: { type: Boolean, required: true, default: false },
  },
  { timestamps: true },
);

userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ isBlocked: 1 });

export const UserModel = model<UserRecord>("User", userSchema);
