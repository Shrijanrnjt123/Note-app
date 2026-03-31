import mongoose from "mongoose";
import { config } from "../config.js";

export const connectDB = async (req, res) => {
  try {
    if (!config.MONGO_URI) {
      throw new Error("MONGO_URI is not defined in environment variables");
    }
    const conn = await mongoose.connect(config.MONGO_URI);
    console.log("MongoDB connected: ", conn.connection.host);
  } catch (error) {
    console.error("Error in connecting MongoDB: ", error);
    process.exit(1);
  }
};
