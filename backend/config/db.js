import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const uri = process.env.MONGO_URI;

        if (!uri) {
            throw new Error("MONGO_URI is missing");
        }

        if (!uri.startsWith("mongodb+srv://") &&
            !uri.startsWith("mongodb://")) {
            throw new Error("Invalid MongoDB URI format");
        }

        await mongoose.connect(uri, {
            serverSelectionTimeoutMS: 15000
        });

        console.log("MongoDB connected successfully");

    } catch (error) {
        console.error("MongoDB connection failed");
        console.error("Error type:", error.name);
        console.error("Error code:", error.code ?? "N/A");
        console.error("Error details:",
            error.message.replace(
                /mongodb(?:\+srv)?:\/\/[^\s]+/g,
                "[REDACTED]"
            )
        );

        process.exit(1);
    }
};

export default connectDB;
