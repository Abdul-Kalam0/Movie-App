import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const dbInitialization = async () => {
  await mongoose
    .connect(process.env.DB_URI)
    .then(() => console.log("Database connected"))
    .catch((error) => console.log(error));
};

export default dbInitialization;
