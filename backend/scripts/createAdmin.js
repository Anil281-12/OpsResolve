import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import connectDB from "../config/db.js";
import User from "../models/User.js";
import Team from "../models/Team.js";

dotenv.config();

const createAdmin = async () => {
    try {
        // Read admin credentials
        const name = process.env.ADMIN_NAME?.trim();
        const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
        const password = process.env.ADMIN_PASSWORD;

        // Required fields validation
        if (!name || !email || !password) {
            throw new Error("Admin credentials are required");
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(email)) {
            throw new Error("Please enter a valid email address");
        }

        // Password validation
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{8,}$/;

        if (
            !passwordRegex.test(password) ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            throw new Error(
                "Password must contain at least 8 characters, " +
                "one uppercase letter, one lowercase letter, " +
                "one number and one special character, " +
                "and must not exceed 72 bytes."
            );
        }

        // Connect to MongoDB
        await connectDB();

        // Ensure unique email index is ready
        await User.init();

        // Check existing account
        const existingUser = await User.findOne({ email });

        if (existingUser) {
            console.log("Account already exists. No changes made.");
            return;
        }

        // Hash password securely
        const hashedPassword = await bcrypt.hash(password, 12);

        // Find existing team
        let team = await Team.findOne({
            name: "Anvira Sports"
        });

        // Create team if it does not exist
        if (!team) {
            team = await Team.create({
                name: "Anvira Sports",
                description: "Application incident management team"
            });
        }

        // Create admin account
        const admin = await User.create({
            name,
            email,
            password: hashedPassword,
            role: "Admin",
            team: team._id,
            isActive: true
        });

        // Success message
        console.log("Admin account created successfully");
        console.log("Name:", admin.name);
        console.log("Role:", admin.role);
        console.log("Team:", team.name);

    } catch (error) {
        console.error("Admin creation failed:", error.message);
        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
};

createAdmin();