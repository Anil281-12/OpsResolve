
const errorHandler = (error, req, res, next) => {

    // Handle Mongoose validation errors
    if (error.name === "ValidationError") {
        const messages = Object.values(error.errors)
            .map((item) => item.message);

        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: messages
        });
    }

    // Handle invalid data types
    if (error.name === "CastError") {
        return res.status(400).json({
            success: false,
            message: "Invalid data format"
        });
    }

    // Handle invalid JSON
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            success: false,
            message: "Invalid JSON format"
        });
    }

    // Handle unexpected server errors
    console.error("Server error:", error.name);

    return res.status(500).json({
        success: false,
        message: "Internal server error"
    });
};

export default errorHandler;
