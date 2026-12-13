import express from "express";

import {
    createMember,
    getMembers
} from "../controllers/teamController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

const router = express.Router();

// All team routes require authentication and Admin role
router.use(protect);
router.use(authorize("Admin"));

// Create team member
router.post("/members", createMember);

// Get team members
router.get("/members", getMembers);

export default router;