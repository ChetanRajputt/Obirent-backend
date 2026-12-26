import { Schema, model } from "mongoose";

export const USER_ROLES = ["user", "admin"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export interface IUser {
  name: string;
  email: string;
  phone: string;
  passwordHash: string;
  role: UserRole;
}

const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: [true, "Name is required"], trim: true, minlength: 2, maxlength: 60 },
    email: { type: String, required: [true, "Email is required"], unique: true, lowercase: true, trim: true },
    phone: { type: String, required: [true, "Phone is required"], trim: true, select: false },
    passwordHash: { type: String, required: [true, "Password hash is required"], select: false },
    role: { type: String, enum: USER_ROLES, default: "user" },
  },
  { timestamps: true },
);

const User = model<IUser>("User", userSchema);

export default User;