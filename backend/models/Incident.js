
import mongoose from "mongoose";

const incidentSchema = new mongoose.Schema(
    {
        application: {
            type: String,
            required: true,
            trim: true
        },

        module: {
            type: String,
            required: true,
            trim: true
        },

        title: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        // Team ownership
        team: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Team",
            required: true,
            index: true
        },

        // User who reported the incident
        createdBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        environment: {
            type: String,
            enum: ["Development", "Testing", "Production"],
            default: "Development"
        },

        severity: {
            type: String,
            enum: ["Low", "Medium", "High", "Critical"],
            default: "Medium"
        },

        source: {
            type: String,
            enum: ["Automatic", "User Report", "Developer Report"],
            default: "User Report"
        },

        status: {
            type: String,
            enum: ["Open", "Investigating", "Resolved"],
            default: "Open"
        },

        assignedTo: {
            type: String,
            default: "Unassigned",
            trim: true
        },

        // Assigned developer account
        assignedToUser: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            default: null
        },

        occurrences: {
            type: Number,
            default: 1,
            min: 1,
            validate: {
                validator: Number.isInteger,
                message: "Occurrences must be a whole number"
            }
        },

        resolutionNotes: {
            type: String,
            default: "",
            trim: true
        },

        resolvedAt: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

incidentSchema.index({ team: 1, createdBy: 1 });
incidentSchema.index({ team: 1, assignedToUser: 1 });

const Incident = mongoose.model("Incident", incidentSchema);

export default Incident;
