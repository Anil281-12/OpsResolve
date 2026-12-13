import { Navigate, Outlet } from "react-router-dom";
import useAuth from "../../context/useAuth";

const ProtectedRoute = ({ allowedRoles }) => {
    const {
        user,
        loading,
        isAuthenticated
    } = useAuth();

    if (loading) {
        return <p>Verifying your session...</p>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    if (
        allowedRoles &&
        !allowedRoles.includes(user.role)
    ) {
        return <Navigate to="/" replace />;
    }

    return <Outlet />;
};

export default ProtectedRoute;