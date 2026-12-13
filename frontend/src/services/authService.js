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

// Login user
export const loginUser = async (credentials) => {
    const response = await API.post(
        "/auth/login",
        credentials
    );

    return response.data;
};

// Get authenticated user
export const getCurrentUser = async (token) => {
    const response = await API.get("/auth/me", {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return response.data;
};

// Change user password
export const changePassword = async (
    passwordData,
    token
) => {
    const response = await API.patch(
        "/auth/change-password",
        passwordData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return response.data;
};