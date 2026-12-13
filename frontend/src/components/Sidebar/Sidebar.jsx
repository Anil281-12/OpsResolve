import { NavLink } from "react-router-dom";

import {
    FiActivity,
    FiGrid,
    FiList,
    FiPlusCircle,
    FiBarChart2,
    FiUsers
} from "react-icons/fi";

import useAuth from "../../context/useAuth";
import "./Sidebar.css";

const Sidebar = () => {
    const { user } = useAuth();

    const isAdmin = user?.role === "Admin";

    const menuItems = [
        {
            path: "/",
            label: "Dashboard",
            icon: FiGrid
        },
        {
            path: "/incidents",
            label: isAdmin
                ? "All Incidents"
                : "My Incidents",
            icon: FiList
        },
        {
            path: "/incidents/create",
            label: "Create Incident",
            icon: FiPlusCircle
        },
        {
            path: "/analytics",
            label: "Analytics",
            icon: FiBarChart2
        }
    ];

    if (isAdmin) {
        menuItems.push({
            path: "/team",
            label: "Team Members",
            icon: FiUsers
        });
    }

    return (
        <aside className="sidebar">

            <div className="sidebar-brand">

                <div className="sidebar-logo">
                    <FiActivity />
                </div>

                <h2>OpsResolve</h2>

            </div>

            <div className="sidebar-workspace">
                {user?.role} Workspace
            </div>

            <nav className="sidebar-nav">

                {menuItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            end
                            className={({ isActive }) =>
                                isActive
                                    ? "sidebar-link active"
                                    : "sidebar-link"
                            }
                        >
                            <Icon />
                            <span>{item.label}</span>
                        </NavLink>
                    );
                })}

            </nav>

            <div className="sidebar-footer">
                OpsResolve v1.0
            </div>

        </aside>
    );
};

export default Sidebar;