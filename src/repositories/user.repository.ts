import User, { type IUser } from "../models/user.model.js";

export type NewUser = Pick<IUser, "name" | "email" | "phone" | "passwordHash">;

const userRepository = {
    create: (data: NewUser) => User.create(data),

    findById: (id: string) => User.findById(id),

    findByEmailWithPassword: (email: string) => User.findOne({ email }).select("+passwordHash"),
};

export default userRepository;