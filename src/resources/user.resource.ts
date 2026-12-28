import type { IUser, UserRole } from "../models/user.model.js";

type UserSource = Pick<IUser, "name" | "email" | "role"> & { id: string };

export interface AuthUserResource {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

const toAuthUser = (user: UserSource): AuthUserResource => ({
  id: user.id,
  name: user.name,
  email: user.email,
  role: user.role,
});

const userResource = { toAuthUser };

export default userResource;