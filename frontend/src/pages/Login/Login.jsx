import { useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import {
    FiActivity,
    FiMail,
    FiLock,
    FiEye,
    FiEyeOff,
    FiShield
} from "react-icons/fi";

import useAuth from "../../context/useAuth";
import "./Login.css";

const Login = () => {
    const navigate = useNavigate();
    const { login, isAuthenticated } = useAuth();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");

        if (!email.trim() || !password) {
            setError("Email and password are required.");
            return;
        }

        try {
            setSubmitting(true);

            await login({
                email: email.trim().toLowerCase(),
                password
            });

            navigate("/", { replace: true });

        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to sign in. Please try again."
            );

        } finally {
            setSubmitting(false);
        }
    };

    if (isAuthenticated) {
        return <Navigate to="/" replace />;
    }

    return (
        <div className="login-page">

            <div className="login-brand">
                <FiActivity />
                <h1>OpsResolve</h1>
            </div>

            <p className="login-subtitle">
                Centralized Incident Management System
            </p>

            <div className="login-card">

                <h2>Welcome back</h2>

                <p className="login-description">
                    Sign in to your workspace
                </p>

                {error && (
                    <div className="login-error" role="alert">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <label htmlFor="email">
                        Email address
                    </label>

                    <div className="login-input">
                        <FiMail />

                        <input
                            id="email"
                            type="email"
                            placeholder="Enter your email"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                            autoComplete="email"
                            required
                        />
                    </div>

                    <label htmlFor="password">
                        Password
                    </label>

                    <div className="login-input">
                        <FiLock />

                        <input
                            id="password"
                            type={
                                showPassword
                                    ? "text"
                                    : "password"
                            }
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) =>
                                setPassword(e.target.value)
                            }
                            autoComplete="current-password"
                            required
                        />

                        <button
                            type="button"
                            className="password-toggle"
                            aria-label={
                                showPassword
                                    ? "Hide password"
                                    : "Show password"
                            }
                            onClick={() =>
                                setShowPassword(!showPassword)
                            }
                        >
                            {showPassword
                                ? <FiEyeOff />
                                : <FiEye />}
                        </button>
                    </div>

                    <button
                        type="submit"
                        className="login-button"
                        disabled={submitting}
                    >
                        {submitting
                            ? "Signing in..."
                            : "Sign in"}
                    </button>

                </form>

                <div className="login-security">
                    <FiShield />
                    <span>
                        Authorized team members only
                    </span>
                </div>

            </div>

            <p className="login-footer">
                OpsResolve · Incident Management
            </p>

        </div>
    );
};

export default Login;