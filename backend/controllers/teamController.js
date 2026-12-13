
import bcrypt from "bcryptjs";
import User from "../models/User.js";

// 1. Create a new team member
export const createMember = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body || {};

        // Required field validation
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.status(400).json({
                success: false,
                message: "Name, email and password are required"
            });
        }

        // Email validation
        const normalizedEmail = email.trim().toLowerCase();
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailRegex.test(normalizedEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address"
            });
        }

        // Strong password validation
        const passwordRegex =
            /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{8,}$/;

        if (
            !passwordRegex.test(password) ||
            Buffer.byteLength(password, "utf8") > 72
        ) {
            return res.status(400).json({
                success: false,
                message: "Password must contain at least 8 characters, uppercase, lowercase, number and special character, and must not exceed 72 bytes"
            });
        }

        // Restrict allowed member roles
        if (!["Developer", "Reporter"].includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Role must be Developer or Reporter"
            });
        }

        // Check duplicate email
        const existingUser = await User.findOne({
            email: normalizedEmail
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 12);

        // Create member within the Admin's team
        const member = await User.create({
            name: name.trim(),
            email: normalizedEmail,
            password: hashedPassword,
            role,
            team: req.user.team,
            isActive: true
        });

        // Return safe member details
        res.status(201).json({
            success: true,
            message: "Team member created successfully",
            data: {
                id: member._id,
                name: member.name,
                email: member.email,
                role: member.role,
                team: member.team,
                isActive: member.isActive
            }
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Email is already registered"
            });
        }

        next(error);
    }
};

// 2. Get members belonging to the Admin's team
export const getMembers = async (req, res, next) => {
    try {
        const members = await User.find({
            team: req.user.team
        })
            .select("name email role team isActive createdAt")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: members.length,
            data: members
        });

    } catch (error) {
        next(error);
    }
};
