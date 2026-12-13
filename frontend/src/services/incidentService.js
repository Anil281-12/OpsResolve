import axios from "axios";

const API = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        "http://localhost:5000/api",

    headers: {
        "Content-Type": "application/json"
    },

    timeout: 10000
});

// Attach authentication token

API.interceptors.request.use((config) => {
    const token = sessionStorage.getItem(
        "opsresolve_token"
    );

    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
});

// Handle API errors

API.interceptors.response.use(
    (response) => response,

    (error) => {
        let message;

        if (
            error.code === "ECONNABORTED" ||
            error.code === "ETIMEDOUT"
        ) {
            message = "Request timed out. Please try again.";

        } else if (!error.response) {
            message = "Unable to connect to the OpsResolve server.";

        } else {
            message =
                error.response.data?.message ||
                "Something went wrong. Please try again.";
        }

        const apiError = new Error(message);

        apiError.status = error.response?.status;

        return Promise.reject(apiError);
    }
);

// Validate MongoDB incident ID

const validateId = (id) => {
    if (
        typeof id !== "string" ||
        !/^[a-fA-F0-9]{24}$/.test(id)
    ) {
        throw new Error("Invalid incident ID.");
    }
};

// Get accessible incidents

export const getIncidents = async () => {
    const response = await API.get("/incidents");

    return response.data;
};

// Get single incident

export const getIncidentById = async (id) => {
    validateId(id);

    const response = await API.get(`/incidents/${id}`);

    return response.data;
};

// Create incident

export const createIncident = async (incidentData) => {
    const response = await API.post(
        "/incidents",
        incidentData
    );

    return response.data;
};

// Update incident

export const updateIncident = async (id, incidentData) => {
    validateId(id);

    const response = await API.patch(
        `/incidents/${id}`,
        incidentData
    );

    return response.data;
};

// Delete incident

export const deleteIncident = async (id) => {
    validateId(id);

    const response = await API.delete(`/incidents/${id}`);

    return response.data;
};