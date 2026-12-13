import { FiUser, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";

import useAuth from "../../context/useAuth";
import "./Navbar.css";

const Navbar = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/login", { replace: true });
    };

    return (
        <header className="navbar">

            <div className="navbar-heading">
                <h2>Incident Management System</h2>

                <p>
                    Centralized incident reporting and resolution
                </p>
            </div>

            <div className="navbar-actions">

                <div className="navbar-profile">

                    <div className="profile-avatar">
                        <FiUser />
                    </div>

                    <div className="profile-info">

                        <h4>{user?.name}</h4>

                        <span
                            className={`profile-role ${
                                user?.role?.toLowerCase() || ""
                            }`}
                        >
                            {user?.role}
                        </span>

                    </div>

                </div>

                <button
                    type="button"
                    className="logout-button"
                    onClick={handleLogout}
                    title="Logout"
                >
                    <FiLogOut />
                    <span>Logout</span>
                </button>

            </div>

        </header>
    );
};

export default Navbar;