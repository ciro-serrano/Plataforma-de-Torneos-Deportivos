import mongoose from "mongoose";
import config from "./config.js";

export const connectDB = async () => {
  try {
    await mongoose.connect(config.mongo_url);
    console.log("Base de datos conectada");
  } catch (error) {
    console.error("Error al conectar MongoDB", error);
    process.exit(1);
  }
};
