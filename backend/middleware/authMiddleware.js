import jwt from "jsonwebtoken";
import mongoose from "mongoose";
import User from "../models/User.js";

// Verify authenticated user
export const protect = async (req, res, next) => {
    try {
        const authorization = req.headers.authorization;

        // Check authorization header
        if (
            !authorization ||
            !authorization.startsWith("Bearer ")
        ) {
            return res.status(401).json({
                success: false,
                message: "Authentication token is required"
            });
        }

        // Extract JWT token
        const token = authorization.slice(7).trim();

        let decoded;

        // Verify JWT token
        try {
            decoded = jwt.verify(
                token,
                process.env.JWT_SECRET,
                {
                    algorithms: ["HS256"]
                }
            );
        } catch {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        // Require a valid token version so older tokens cannot be reused
        if (
            !Number.isInteger(decoded.tokenVersion) ||
            decoded.tokenVersion < 0
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token"
            });
        }

        // Validate user ID
        if (
            typeof decoded.userId !== "string" ||
            !mongoose.isValidObjectId(decoded.userId)
        ) {
            return res.status(401).json({
                success: false,
                message: "Invalid authentication token"
            });
        }

        // Find authenticated user
        const user = await User.findById(decoded.userId);

        // Check account availability
        if (!user || !user.isActive || !user.team) {
            return res.status(401).json({
                success: false,
                message: "User account is unavailable"
            });
        }

        const currentTokenVersion = Number.isInteger(user.tokenVersion)
            ? user.tokenVersion
            : 0;

        if (decoded.tokenVersion !== currentTokenVersion) {
            return res.status(401).json({
                success: false,
                message: "Invalid or expired token"
            });
        }

        // Attach authenticated user to request
        req.user = user;

        // Continue to next middleware or controller
        next();

    } catch (error) {
        next(error);
    }
};