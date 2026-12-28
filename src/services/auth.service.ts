import userRepository from "../repositories/user.repository.js";
import { ApiError } from "../utils/apiError.js";
import { signToken } from "../utils/jwt.js";
import { hashPassword, verifyPassword } from "../utils/password.js";
import type { LoginInput, RegisterInput } from "../validations/auth.schema.js";

// A real bcrypt hash of a throwaway password. Used so login takes the same time whether or not the email exists.
const DUMMY_HASH = "$2b$12$aImfLdJRQutFGpELMg/XEORB0Tfpf2Ct4IZszqP529iP2T65o/Svy";

const register = async (input: RegisterInput) => {
  const passwordHash = await hashPassword(input.password);

  const user = await userRepository.create({
    name: input.name,
    email: input.email,
    phone: input.phone,
    passwordHash,
  });

  const token = signToken({ userId: user.id, role: user.role });
  return { user, token };
};

const login = async (input: LoginInput) => {
  const user = await userRepository.findByEmailWithPassword(input.email);

  const passwordOk = await verifyPassword(input.password, user?.passwordHash ?? DUMMY_HASH);
  if (!user || !passwordOk) {
    throw ApiError.unauthorized("Invalid email or password");
  }

  const token = signToken({ userId: user.id, role: user.role });
  return { user, token };
};

const getCurrentUser = async (userId: string) => {
  const user = await userRepository.findById(userId);
  if (!user) {
    throw ApiError.unauthorized();
  }
  return user;
};

const authService = { register, login, getCurrentUser };

export default authService;