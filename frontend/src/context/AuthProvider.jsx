import { useEffect, useState } from "react";
import AuthContext from "./AuthContext";
import {
    loginUser,
    getCurrentUser
} from "../services/authService";

const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(null);

    const [token, setToken] = useState(() =>
        sessionStorage.getItem("opsresolve_token")
    );

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        const verifyUser = async () => {
            if (!token) {
                if (active) {
                    setUser(null);
                    setLoading(false);
                }
                return;
            }

            try {
                const response =
                    await getCurrentUser(token);

                if (active) {
                    setUser(response.user);
                }

            } catch {
                if (active) {
                    sessionStorage.removeItem(
                        "opsresolve_token"
                    );

                    setToken(null);
                    setUser(null);
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        verifyUser();

        return () => {
            active = false;
        };

    }, [token]);

    const login = async (credentials) => {
        const response = await loginUser(credentials);

        sessionStorage.setItem(
            "opsresolve_token",
            response.token
        );

        setUser(response.user);
        setToken(response.token);

        return response.user;
    };

    const logout = () => {
        sessionStorage.removeItem("opsresolve_token");

        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                token,
                loading,
                login,
                logout,
                isAuthenticated: Boolean(user && token)
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export default AuthProvider;