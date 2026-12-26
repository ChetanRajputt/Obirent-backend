import mongoose from "mongoose";
import { MONGODB_DATABASE_URI } from "../app.config.js";

export const connectDb = async (): Promise<void> => {
  await mongoose.connect(MONGODB_DATABASE_URI, { serverSelectionTimeoutMS: 5000 });
  console.log("MongoDB connected");
};