import mongoose from "mongoose";
import { MONGODB_DATABASE_URI } from "../app.config.js";

mongoose.set("sanitizeFilter", true);

export const connectDb = async (): Promise<void> => {
  await mongoose.connect(MONGODB_DATABASE_URI, { serverSelectionTimeoutMS: 5000 });
  console.log("MongoDB connected");
};

export const disconnectDb = async (): Promise<void> => {
  await mongoose.disconnect();
};

export const isDbConnected = (): boolean => mongoose.connection.readyState === 1;