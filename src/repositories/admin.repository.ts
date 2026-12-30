import { UserModel, type UserDocument } from "../models/user.model.js";
import { AuthSessionModel } from "../models/authSession.model.js";

const findUsers = () =>
  UserModel.find({ role: "user" }).select("name email role isBlocked createdAt").sort({ createdAt: -1 }).exec();

const setUserBlocked = (id: string, isBlocked: boolean): Promise<UserDocument | null> =>
  UserModel.findOneAndUpdate(
    { _id: id, role: "user" },
    { $set: { isBlocked } },
    { new: true, runValidators: true },
  )
    .select("name email role isBlocked createdAt")
    .exec();

const deleteUserSessions = (userId: UserDocument["_id"]) => AuthSessionModel.deleteMany({ userId }).exec();

export const adminRepository = { findUsers, setUserBlocked, deleteUserSessions };
