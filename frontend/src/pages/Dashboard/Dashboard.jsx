import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FiLayers,
    FiAlertCircle,
    FiSearch,
    FiCheckCircle,
    FiClock,
    FiTrendingUp,
    FiRefreshCw,
    FiPlusCircle
} from "react-icons/fi";

import useAuth from "../../context/useAuth";
import StatCard from "../../components/StatCard/StatCard";
import { getIncidents } from "../../services/incidentService";

import "./Dashboard.css";

const Dashboard = () => {
    const { user, logout } = useAuth();

    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        const fetchIncidents = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getIncidents();

                if (active) {
                    setIncidents(response.data);
                }

            } catch (error) {
                if (active) {
                    if (error.status === 401) {
                        logout();
                        return;
                    }

                    setError(error.message);
                }

            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        fetchIncidents();

        return () => {
            active = false;
        };

    }, [refreshKey, logout]);

    // Calculate incident statistics

    const total = incidents.length;

    const open = incidents.filter(
        (incident) => incident.status === "Open"
    ).length;

    const investigating = incidents.filter(
        (incident) => incident.status === "Investigating"
    ).length;

    const resolved = incidents.filter(
        (incident) => incident.status === "Resolved"
    ).length;

    const pending = open + investigating;

    const resolutionRate = total > 0
        ? Math.round((resolved / total) * 100)
        : 0;

    const recentIncidents = incidents.slice(0, 5);

    return (
        <div className="dashboard">

            <div className="dashboard-header">

                <div>
                    <h1>Dashboard</h1>

                    <p>
                        Welcome back, {user?.name}.
                        Monitor and manage your incidents.
                    </p>
                </div>

                <div className="dashboard-actions">

                    <button
                        type="button"
                        className="dashboard-refresh"
                        disabled={loading}
                        onClick={() =>
                            setRefreshKey((previous) => previous + 1)
                        }
                    >
                        <FiRefreshCw />
                        Refresh
                    </button>

                    <Link
                        to="/incidents/create"
                        className="dashboard-create"
                    >
                        <FiPlusCircle />
                        Create Incident
                    </Link>

                </div>

            </div>

            {loading ? (
                <div className="dashboard-message">
                    Loading incident data...
                </div>

            ) : error ? (
                <div className="dashboard-error" role="alert">
                    {error}
                </div>

            ) : (
                <>

                    <div className="dashboard-stats">

                        <StatCard
                            title="Total Incidents"
                            value={total}
                            icon={<FiLayers />}
                            color="blue"
                        />

                        <StatCard
                            title="Open Incidents"
                            value={open}
                            icon={<FiAlertCircle />}
                            color="red"
                        />

                        <StatCard
                            title="Investigating"
                            value={investigating}
                            icon={<FiSearch />}
                            color="yellow"
                        />

                        <StatCard
                            title="Resolved"
                            value={resolved}
                            icon={<FiCheckCircle />}
                            color="green"
                        />

                        <StatCard
                            title="Pending Incidents"
                            value={pending}
                            icon={<FiClock />}
                            color="orange"
                        />

                        <StatCard
                            title="Resolution Rate"
                            value={`${resolutionRate}%`}
                            icon={<FiTrendingUp />}
                            color="purple"
                        />

                    </div>

                    <section className="dashboard-progress">

                        <div className="dashboard-section-header">
                            <h2>Resolution Progress</h2>
                            <span>{resolutionRate}%</span>
                        </div>

                        <div
                            className="resolution-track"
                            role="progressbar"
                            aria-label="Incident resolution rate"
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={resolutionRate}
                        >
                            <div
                                className="resolution-fill"
                                style={{
                                    width: `${resolutionRate}%`
                                }}
                            />
                        </div>

                        <p>
                            {resolved} of {total} incidents resolved
                        </p>

                    </section>

                    <section className="dashboard-recent">

                        <div className="dashboard-section-header">

                            <h2>Recent Incidents</h2>

                            <Link to="/incidents">
                                View all incidents
                            </Link>

                        </div>

                        {recentIncidents.length === 0 ? (
                            <div className="dashboard-message">
                                No incidents available.
                            </div>

                        ) : (
                            <div className="dashboard-table-wrapper">

                                <table className="dashboard-table">

                                    <thead>
                                        <tr>
                                            <th>Incident</th>
                                            <th>Application</th>
                                            <th>Severity</th>
                                            <th>Status</th>
                                            <th>Assigned To</th>
                                        </tr>
                                    </thead>

                                    <tbody>

                                        {recentIncidents.map(
                                            (incident) => (
                                                <tr key={incident._id}>

                                                    <td>
                                                        <Link
                                                            to={`/incidents/${incident._id}`}
                                                            className="incident-title-link"
                                                        >
                                                            {incident.title}
                                                        </Link>
                                                    </td>

                                                    <td>
                                                        {incident.application}
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={`dashboard-badge severity-${incident.severity.toLowerCase()}`}
                                                        >
                                                            {incident.severity}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        <span
                                                            className={`dashboard-badge status-${incident.status.toLowerCase()}`}
                                                        >
                                                            {incident.status}
                                                        </span>
                                                    </td>

                                                    <td>
                                                        {incident.assignedTo}
                                                    </td>

                                                </tr>
                                            )
                                        )}

                                    </tbody>

                                </table>

                            </div>
                        )}

                    </section>

                </>
            )}

        </div>
    );
};

export default Dashboard;