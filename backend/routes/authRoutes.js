
import express from "express";
import { rateLimit } from "express-rate-limit";

import {
    login,
    changePassword
} from "../controllers/authController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Public login API
const loginLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-8",
    legacyHeaders: false,
    skipSuccessfulRequests: true,
    message: {
        success: false,
        message: "Too many login attempts. Try again after 15 minutes."
    }
});

router.post("/login", loginLimiter, login);

// Protected user profile API
router.get("/me", protect, (req, res) => {
    res.status(200).json({
        success: true,
        user: {
            id: req.user._id,
            name: req.user.name,
            email: req.user.email,
            role: req.user.role,
            team: req.user.team
        }
    });
});

// Protected password change API
router.patch("/change-password", protect, changePassword);

export default router;

