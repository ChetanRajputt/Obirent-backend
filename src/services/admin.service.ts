import mongoose from "mongoose";
import { adminRepository } from "../repositories/admin.repository.js";
import { authRepository } from "../repositories/auth.repository.js";
import { ApiError } from "../utils/apiError.js";

const listUsers = async () =>
  (await adminRepository.findUsers()).map((user) => ({
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    isBlocked: user.isBlocked,
    createdAt: user.createdAt?.toISOString() ?? new Date().toISOString(),
  }));

const setUserBlocked = async (id: string, isBlocked: boolean, actorId: string) => {
  if (!mongoose.isValidObjectId(id)) throw ApiError.badRequest("Invalid user id");
  if (id === actorId) throw ApiError.forbidden("You cannot block your own account");

  const user = await adminRepository.setUserBlocked(id, isBlocked);
  if (!user) throw ApiError.notFound("User not found");
  if (isBlocked) await adminRepository.deleteUserSessions(user._id);

  return {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    isBlocked: user.isBlocked,
    createdAt: user.createdAt?.toISOString() ?? new Date().toISOString(),
  };
};

export const adminService = { listUsers, setUserBlocked };
