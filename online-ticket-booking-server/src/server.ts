import mongoose from "mongoose";
import app from "./app";
import { config } from "./config";

let isConnected = false;

const connectDB = async () => {
    if (isConnected) return;
    try {
        console.log("Connecting to database...");
        await mongoose.connect(`${config.dbUrl}`);
        isConnected = true;
        console.log("Database connection successful");
    }
    catch (error) {
        console.log("Database connection failed", error);
    }
}

if (process.env.NODE_ENV !== 'production' && !process.env.VERCEL) {
    connectDB().then(() => {
        app.listen(`${config.port}`, () => {
            console.log(`Server is running on port ${config.port}`);
        });
    });
}

export default async function handler(req: any, res: any) {
    await connectDB();
    return app(req, res);
}