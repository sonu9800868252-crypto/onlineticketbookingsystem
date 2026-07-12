import mongoose from "mongoose";
import app from "./app";
import { config } from "./config";

const connectDB = async () => {
    if (mongoose.connection.readyState >= 1) return;
    try {
        console.log("Connecting to database...");
        await mongoose.connect(`${config.dbUrl}`);
        console.log("Database connection successful");
    }
    catch (error) {
        console.log("Database connection failed", error);
    }
}

connectDB();

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    app.listen(`${config.port}`, () => {
        console.log(`Server is running on port ${config.port}`);
    })
}

export default app;