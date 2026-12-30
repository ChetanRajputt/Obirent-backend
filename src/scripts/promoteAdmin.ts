import mongoose from "mongoose";
import { connectDb } from "../config/mongodb.config.js";
import { UserModel } from "../models/user.model.js";

const promoteAdmin = async (emailInput: string | undefined): Promise<void> => {
  const email = emailInput?.trim().toLowerCase();
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new Error("Provide the email address of an existing account");
  }

  await connectDb();
  try {
    const user = await UserModel.findOneAndUpdate(
      { email },
      { $set: { role: "admin" } },
      { returnDocument: "after" },
    )
      .select("_id")
      .exec();
    if (!user) throw new Error("No account exists with that email");
    console.log("Admin role granted");
  } finally {
    await mongoose.disconnect();
  }
};

promoteAdmin(process.argv[2]).catch((error: unknown) => {
  console.error("Failed to grant admin role", error);
  process.exitCode = 1;
});
