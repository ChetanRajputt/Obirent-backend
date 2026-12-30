import { AuthSessionModel } from "../models/authSession.model.js";
import { UserModel, type UserDocument } from "../models/user.model.js";
import type { Types } from "mongoose";

const findUserByEmail = (email: string): Promise<UserDocument | null> =>
  UserModel.findOne({ email }).select("+passwordHash").exec();

const findUserById = (id: Types.ObjectId): Promise<UserDocument | null> => UserModel.findById(id).exec();

const findProfileById = (id: Types.ObjectId) =>
  UserModel.findById(id).select("name phone createdAt").exec();

const createUser = (user: { name: string; email: string; phone: string; passwordHash: string }): Promise<UserDocument> =>
  UserModel.create(user);

const createSession = (userId: Types.ObjectId, tokenHash: string, expiresAt: Date) =>
  AuthSessionModel.create({ userId, tokenHash, expiresAt });

const findSession = (tokenHash: string, now: Date) =>
  AuthSessionModel.findOne({ tokenHash, expiresAt: { $gt: now } }).exec();

const deleteSession = (tokenHash: string) => AuthSessionModel.deleteOne({ tokenHash }).exec();

export const authRepository = {
  findUserByEmail,
  findUserById,
  findProfileById,
  createUser,
  createSession,
  findSession,
  deleteSession,
};
