
import express from "express";

import {
    createIncident,
    getIncidents,
    getIncidentById,
    updateIncident,
    deleteIncident
} from "../controllers/incidentController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Protect all incident routes
router.use(protect);

// Create a new incident
router.post("/", createIncident);

// Get accessible incidents
router.get("/", getIncidents);

// Get a specific incident
router.get("/:id", getIncidentById);

// Update an incident
router.patch("/:id", updateIncident);

// Delete an incident
router.delete("/:id", deleteIncident);

export default router;
