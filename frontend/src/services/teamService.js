import axios from "axios";

// Configure Axios API instance

const API = axios.create({
    baseURL:
        import.meta.env.VITE_API_URL ||
        "http://localhost:5000/api",

    headers: {
        "Content-Type": "application/json"
    },

    timeout: 10000
});

// Automatically attach JWT authentication token

API.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem(
            "opsresolve_token"
        );

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },

    (error) => Promise.reject(error)
);

// Handle API response errors

API.interceptors.response.use(
    (response) => response,

    (error) => {
        let message =
            error.response?.data?.message ||
            "Unable to complete the team request.";

        if (error.code === "ECONNABORTED") {
            message = "Request timed out. Please try again.";
        } else if (!error.response) {
            message =
                "Unable to connect to the server. Please check your connection.";
        }

        const apiError = new Error(message);

        apiError.status = error.response?.status;

        return Promise.reject(apiError);
    }
);

// GET: Retrieve team members

export const getTeamMembers = async () => {
    const response = await API.get("/team/members");

    return response.data;
};

// POST: Create a new team member

export const createTeamMember = async (memberData) => {
    const response = await API.post(
        "/team/members",
        memberData
    );

    return response.data;
};