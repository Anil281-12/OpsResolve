
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import "../models/Team.js";

// 1. User Login
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body || {};

        // Validate login inputs
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid email and password are required"
            });
        }

        // Find registered user
        const user = await User.findOne({
            email: email.trim().toLowerCase()
        })
            .select("+password")
            .populate("team", "name");

        // Check account availability
        if (!user || !user.isActive || !user.team) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Verify password
        const isPasswordValid = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                success: false,
                message: "Invalid email or password"
            });
        }

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: user._id.toString(),
                tokenVersion: Number.isInteger(user.tokenVersion)
                    ? user.tokenVersion
                    : 0
            },
            process.env.JWT_SECRET,
            {
                algorithm: "HS256",
                expiresIn: process.env.JWT_EXPIRES_IN || "8h"
            }
        );

        // Return successful login response
        return res.status(200).json({
            success: true,
            message: "Login successful",
            token,
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                role: user.role,
                team: {
                    id: user.team._id,
                    name: user.team.name
                }
            }
        });

    } catch (error) {
        next(error);
    }
};


// 2. Change Password
export const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body || {};

        // Validate password inputs
        if (
            typeof currentPassword !== "string" ||
            typeof newPassword !== "string" ||
            !currentPassword ||
            !newPassword ||
            Buffer.byteLength(currentPassword, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Valid current and new passwords are required"
            });
        }

        // Validate new password strength
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{8,}$/;

        if (
            !passwordRegex.test(newPassword) ||
            Buffer.byteLength(newPassword, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "New password does not meet password requirements"
            });
        }

        // Find authenticated user
        const user = await User.findById(req.user._id)
            .select("+password");

        if (!user || !user.isActive) {
            return res.status(401).json({
                success: false,
                message: "User account is unavailable"
            });
        }

        // Verify current password
        const isValid = await bcrypt.compare(
            currentPassword,
            user.password
        );

        if (!isValid) {
            return res.status(400).json({
                success: false,
                message: "Current password is incorrect"
            });
        }

        // Prevent reuse of current password
        if (currentPassword === newPassword) {
            return res.status(400).json({
                success: false,
                message: "New password must be different"
            });
        }

        // Store the new password and invalidate existing tokens atomically
        const passwordHash = await bcrypt.hash(newPassword, 12);
        const updatedUser = await User.findOneAndUpdate(
            {
                _id: user._id,
                isActive: true
            },
            {
                $set: { password: passwordHash },
                $inc: { tokenVersion: 1 }
            }
        );

        if (!updatedUser) {
            return res.status(401).json({
                success: false,
                message: "User account is unavailable"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {
        next(error);
    }
};
