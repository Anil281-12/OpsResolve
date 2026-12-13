
import mongoose from "mongoose";
import Incident from "../models/Incident.js";
import User from "../models/User.js";

// Determine which incidents a user can access
const getAccessFilter = (user) => {
    const filter = {
        team: user.team
    };

    if (user.role === "Admin") {
        return filter;
    }

    if (user.role === "Developer") {
        filter.$or = [
            { createdBy: user._id },
            { assignedToUser: user._id }
        ];

        return filter;
    }

    // Reporter can view only their own incidents
    filter.createdBy = user._id;

    return filter;
};


// 1. Create a new incident
export const createIncident = async (req, res, next) => {
    try {
        const {
            application,
            module,
            title,
            description,
            environment,
            severity,
            source
        } = req.body || {};

        const incident = await Incident.create({
            application,
            module,
            title,
            description,
            environment,
            severity,
            source,

            // Obtain ownership from authenticated user
            team: req.user.team,
            createdBy: req.user._id
        });

        return res.status(201).json({
            success: true,
            message: "Incident created successfully",
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// 2. Get accessible incidents
export const getIncidents = async (req, res, next) => {
    try {
        const filter = getAccessFilter(req.user);

        const incidents = await Incident.find(filter)
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: incidents.length,
            data: incidents
        });

    } catch (error) {
        next(error);
    }
};


// 3. Get a specific incident
export const getIncidentById = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID"
            });
        }

        const incident = await Incident.findOne({
            _id: req.params.id,
            ...getAccessFilter(req.user)
        });

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        return res.status(200).json({
            success: true,
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// 4. Update an incident
export const updateIncident = async (req, res, next) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID"
            });
        }

        const isAdmin = req.user.role === "Admin";
        const isDeveloper = req.user.role === "Developer";

        if (!isAdmin && !isDeveloper) {
            return res.status(403).json({
                success: false,
                message: "You cannot update incidents"
            });
        }

        const filter = {
            _id: req.params.id,
            team: req.user.team
        };

        // Developers can update only assigned incidents
        if (isDeveloper) {
            filter.assignedToUser = req.user._id;
        }

        const incident = await Incident.findOne(filter);

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        const body = req.body || {};

        const allowedFields = isAdmin
            ? [
                "status",
                "assignedToUser",
                "severity",
                "resolutionNotes"
            ]
            : [
                "status",
                "resolutionNotes"
            ];

        const fields = Object.keys(body);

        if (fields.length === 0) {
            return res.status(400).json({
                success: false,
                message: "No update fields provided"
            });
        }

        if (fields.some(field => !allowedFields.includes(field))) {
            return res.status(403).json({
                success: false,
                message: "You cannot update these fields"
            });
        }

        const {
            status,
            assignedToUser,
            severity,
            resolutionNotes
        } = body;

        // Admin assignment
        if (isAdmin && assignedToUser !== undefined) {

            if (assignedToUser === null) {
                incident.assignedToUser = null;
                incident.assignedTo = "Unassigned";

            } else {

                if (!mongoose.isValidObjectId(assignedToUser)) {
                    return res.status(400).json({
                        success: false,
                        message: "Invalid developer ID"
                    });
                }

                const developer = await User.findOne({
                    _id: assignedToUser,
                    team: req.user.team,
                    role: "Developer",
                    isActive: true
                });

                if (!developer) {
                    return res.status(400).json({
                        success: false,
                        message: "Active developer not found in your team"
                    });
                }

                incident.assignedToUser = developer._id;
                incident.assignedTo = developer.name;
            }
        }

        // Update incident status
        if (status !== undefined) {
            incident.status = status;

            if (status === "Resolved") {
                incident.resolvedAt =
                    incident.resolvedAt || new Date();
            } else {
                incident.resolvedAt = null;
            }
        }

        // Only Admin can change severity
        if (isAdmin && severity !== undefined) {
            incident.severity = severity;
        }

        if (resolutionNotes !== undefined) {
            incident.resolutionNotes = resolutionNotes;
        }

        // Require valid status and resolution notes
        if (!["Open", "Investigating", "Resolved"].includes(incident.status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident status"
            });
        }

        if (
            incident.status === "Resolved" &&
            (
                typeof incident.resolutionNotes !== "string" ||
                !incident.resolutionNotes.trim()
            )
        ) {
            return res.status(400).json({
                success: false,
                message: "Resolution notes are required before resolving an incident"
            });
        }

        await incident.save();

        return res.status(200).json({
            success: true,
            message: "Incident updated successfully",
            data: incident
        });

    } catch (error) {
        next(error);
    }
};


// 5. Delete an incident
export const deleteIncident = async (req, res, next) => {
    try {
        if (req.user.role !== "Admin") {
            return res.status(403).json({
                success: false,
                message: "Only Admin can delete incidents"
            });
        }

        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid incident ID"
            });
        }

        const incident = await Incident.findOneAndDelete({
            _id: req.params.id,
            team: req.user.team
        });

        if (!incident) {
            return res.status(404).json({
                success: false,
                message: "Incident not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Incident deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};

