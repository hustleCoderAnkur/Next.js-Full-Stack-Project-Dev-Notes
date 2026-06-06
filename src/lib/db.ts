import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI as string;

if (!MONGODB_URI) {
    throw new Error("Please define MONGODB_URI in .env.local");
}

declare global {
    var _mongooseConn: typeof mongoose | null;
}

let cached = global._mongooseConn;

export async function connectDB() {
    if (cached) return cached;

    try {
        cached = await mongoose.connect(MONGODB_URI);
        global._mongooseConn = cached;
        console.log(" MongoDB connected");
        return cached;
    } catch (error) {
        console.error(" MongoDB connection failed:", error);
        throw error;
    }
}