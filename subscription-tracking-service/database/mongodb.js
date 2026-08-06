import mongoose from "mongoose";
import { DB_URI, NODE_ENV } from "../config/index.js";

if (!DB_URI) {
  throw new Error("DB_URI is not defined in the environment variables.");
}

export const connectDB = async () => {
  try {
    await mongoose.connect(DB_URI);
    console.log(`MongoDB connected successfully in ${NODE_ENV} mode.`);
  } catch (err) {
    console.error("Error connecting to MongoDB:", err);
    throw err;
  }
};
