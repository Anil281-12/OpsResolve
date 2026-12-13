import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import {
    FiSearch,
    FiRefreshCw,
    FiPlusCircle,
    FiX
} from "react-icons/fi";

import useAuth from "../../context/useAuth";
import IncidentTable from "../../components/IncidentTable/IncidentTable";
import { getIncidents } from "../../services/incidentService";

import "./Incidents.css";

const Incidents = () => {
    const { user, logout } = useAuth();

    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");
    const [severityFilter, setSeverityFilter] = useState("All");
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

    // Search and filter accessible incidents

    const searchTerm = search.trim().toLowerCase();

    const filteredIncidents = incidents.filter((incident) => {

        const matchesSearch = [
            incident.title,
            incident.application,
            incident.module,
            incident.assignedTo,
            incident.description
        ].some((value) =>
            String(value || "")
                .toLowerCase()
                .includes(searchTerm)
        );

        const matchesStatus =
            statusFilter === "All" ||
            incident.status === statusFilter;

        const matchesSeverity =
            severityFilter === "All" ||
            incident.severity === severityFilter;

        return (
            matchesSearch &&
            matchesStatus &&
            matchesSeverity
        );
    });

    const clearFilters = () => {
        setSearch("");
        setStatusFilter("All");
        setSeverityFilter("All");
    };

    return (
        <div className="incidents-page">

            <div className="incidents-header">

                <div>
                    <h1>
                        {user?.role === "Admin"
                            ? "All Incidents"
                            : "My Incidents"}
                    </h1>

                    <p>
                        Track and manage your accessible
                        application incidents.
                    </p>
                </div>

                <div className="incidents-header-actions">

                    <button
                        type="button"
                        className="incidents-refresh"
                        disabled={loading}
                        onClick={() =>
                            setRefreshKey(
                                (previous) => previous + 1
                            )
                        }
                    >
                        <FiRefreshCw />
                        Refresh
                    </button>

                    <Link
                        to="/incidents/create"
                        className="incidents-create"
                    >
                        <FiPlusCircle />
                        Create Incident
                    </Link>

                </div>

            </div>

            <section className="incidents-panel">

                <div className="incidents-filters">

                    <div className="incidents-search">

                        <FiSearch />

                        <input
                            type="search"
                            aria-label="Search incidents"
                            placeholder="Search incidents..."
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                        />

                    </div>

                    <select
                        aria-label="Filter by status"
                        value={statusFilter}
                        onChange={(event) =>
                            setStatusFilter(event.target.value)
                        }
                    >
                        <option value="All">All Statuses</option>
                        <option value="Open">Open</option>
                        <option value="Investigating">
                            Investigating
                        </option>
                        <option value="Resolved">Resolved</option>
                    </select>

                    <select
                        aria-label="Filter by severity"
                        value={severityFilter}
                        onChange={(event) =>
                            setSeverityFilter(event.target.value)
                        }
                    >
                        <option value="All">All Severities</option>
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                    </select>

                    <button
                        type="button"
                        className="incidents-clear"
                        onClick={clearFilters}
                    >
                        <FiX />
                        Clear
                    </button>

                </div>

                {loading ? (

                    <div className="incidents-loading">
                        Loading incidents...
                    </div>

                ) : error ? (

                    <div className="incidents-error" role="alert">
                        {error}
                    </div>

                ) : (

                    <>

                        <div className="incidents-count">
                            Showing {filteredIncidents.length} of{" "}
                            {incidents.length} incidents
                        </div>

                        <IncidentTable
                            incidents={filteredIncidents}
                        />

                    </>

                )}

            </section>

        </div>
    );
};

export default Incidents;