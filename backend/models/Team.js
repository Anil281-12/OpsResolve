import mongoose from "mongoose";

const teamSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true,
            maxlength: 100
        },

        description: {
            type: String,
            trim: true,
            default: "",
            maxlength: 500
        }
    },
    {
        timestamps: true
    }
);

const Team = mongoose.model("Team", teamSchema);

export default Team;