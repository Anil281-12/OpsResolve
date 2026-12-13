import { useEffect, useState } from "react";
import RunbookAssistant from "../../components/RunbookAssistant/RunbookAssistant";
import {
    Link,
    useParams,
    useNavigate
} from "react-router-dom";

import {
    FiArrowLeft,
    FiSave,
    FiTrash2,
    FiCheckCircle,
    FiLock
} from "react-icons/fi";

import useAuth from "../../context/useAuth";

import StatusBadge from
    "../../components/StatusBadge/StatusBadge";

import {
    getIncidentById,
    updateIncident,
    deleteIncident
} from "../../services/incidentService";

import {
    getTeamMembers
} from "../../services/teamService";

import "./IncidentDetails.css";

const IncidentDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { user, logout } = useAuth();

    const [incident, setIncident] = useState(null);
    const [developers, setDevelopers] = useState([]);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const [formData, setFormData] = useState({
        status: "Open",
        severity: "Medium",
        assignedToUser: "",
        resolutionNotes: ""
    });

    const isAdmin = user?.role === "Admin";

    const isAssignedDeveloper =
        user?.role === "Developer" &&
        Boolean(incident?.assignedToUser) &&
        String(incident.assignedToUser) ===
        String(user.id);

    const canEdit = isAdmin || isAssignedDeveloper;

    // Load incident details and developers

    useEffect(() => {
        let active = true;

        const fetchDetails = async () => {
            try {
                setLoading(true);
                setError("");
                setSuccess("");
                setIncident(null);

                const response = await getIncidentById(id);

                if (!active) {
                    return;
                }

                const data = response.data;

                setIncident(data);

                setFormData({
                    status: data.status,
                    severity: data.severity,
                    assignedToUser:
                        data.assignedToUser || "",
                    resolutionNotes:
                        data.resolutionNotes || ""
                });

                if (isAdmin) {
                    const teamResponse =
                        await getTeamMembers();

                    if (active) {
                        setDevelopers(
                            teamResponse.data.filter(
                                (member) =>
                                    member.role === "Developer" &&
                                    member.isActive !== false
                            )
                        );
                    }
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

        fetchDetails();

        return () => {
            active = false;
        };

    }, [id, isAdmin, logout]);

    // Handle form changes

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setSuccess("");
        setError("");
    };

    // Update incident

    const handleUpdate = async (event) => {
        event.preventDefault();

        if (!canEdit || saving) {
            return;
        }

        setError("");
        setSuccess("");

        if (
            formData.status === "Resolved" &&
            !formData.resolutionNotes.trim()
        ) {
            setError(
                "Please provide resolution notes before resolving the incident."
            );

            return;
        }

        try {
            setSaving(true);

            const updateData = {
                status: formData.status,
                resolutionNotes:
                    formData.resolutionNotes.trim()
            };

            if (isAdmin) {
                updateData.severity =
                    formData.severity;

                updateData.assignedToUser =
                    formData.assignedToUser || null;
            }

            const response = await updateIncident(
                id,
                updateData
            );

            setIncident(response.data);

            setSuccess(
                "Incident updated successfully."
            );

        } catch (error) {
            if (error.status === 401) {
                logout();
                return;
            }

            setError(error.message);

        } finally {
            setSaving(false);
        }
    };

    // Delete incident

    const handleDelete = async () => {
        if (!isAdmin || saving) {
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to delete this incident? This action cannot be undone."
        );

        if (!confirmed) {
            return;
        }

        try {
            setSaving(true);
            setError("");

            await deleteIncident(id);

            navigate("/incidents", {
                replace: true
            });

        } catch (error) {
            if (error.status === 401) {
                logout();
                return;
            }

            setError(error.message);

        } finally {
            setSaving(false);
        }
    };

    const formatDate = (date) => {
        return date
            ? new Date(date).toLocaleString("en-IN")
            : "Not available";
    };

    return (
        <div className="incident-details-page">

            <Link
                to="/incidents"
                className="details-back-link"
            >
                <FiArrowLeft />
                Back to Incidents
            </Link>

            <div className="details-page-heading">
                <h1>Incident Details</h1>

                <p>
                    View and manage the incident lifecycle.
                </p>
            </div>

            {error && (
                <div
                    className="details-error"
                    role="alert"
                >
                    {error}
                </div>
            )}

            {success && (
                <div
                    className="details-success"
                    role="status"
                >
                    <FiCheckCircle />
                    {success}
                </div>
            )}

            {loading ? (

                <div className="details-loading">
                    Loading incident details...
                </div>

            ) : incident ? (

                <>

                    <section className="details-card">

                        <div className="details-title">

                            <h2>{incident.title}</h2>

                            <div className="details-badges">

                                <StatusBadge
                                    value={incident.severity}
                                />

                                <StatusBadge
                                    value={incident.status}
                                />

                            </div>

                        </div>

                        <div className="details-grid">

                            <div>
                                <span>Application</span>
                                <strong>
                                    {incident.application}
                                </strong>
                            </div>

                            <div>
                                <span>Module</span>
                                <strong>
                                    {incident.module}
                                </strong>
                            </div>

                            <div>
                                <span>Environment</span>
                                <strong>
                                    {incident.environment}
                                </strong>
                            </div>

                            <div>
                                <span>Source</span>
                                <strong>
                                    {incident.source}
                                </strong>
                            </div>

                            <div>
                                <span>Assigned To</span>
                                <strong>
                                    {incident.assignedTo ||
                                        "Unassigned"}
                                </strong>
                            </div>

                            <div>
                                <span>Occurrences</span>
                                <strong>
                                    {incident.occurrences}
                                </strong>
                            </div>

                            <div>
                                <span>Created At</span>
                                <strong>
                                    {formatDate(
                                        incident.createdAt
                                    )}
                                </strong>
                            </div>

                            <div>
                                <span>Last Updated</span>
                                <strong>
                                    {formatDate(
                                        incident.updatedAt
                                    )}
                                </strong>
                            </div>

                            <div>
                                <span>Resolved At</span>
                                <strong>
                                    {incident.resolvedAt
                                        ? formatDate(
                                            incident.resolvedAt
                                        )
                                        : "Not resolved"}
                                </strong>
                            </div>

                        </div>

                        <div className="details-description">

                            <h3>Description</h3>

                            <p>{incident.description}</p>

                        </div>

                        <div className="details-description">

                            <h3>Resolution Notes</h3>

                            <p>
                                {incident.resolutionNotes ||
                                    "No resolution notes added."}
                            </p>

                        </div>

                    </section>

                    {user?.role !== "Reporter" && (
                     <RunbookAssistant incident={incident} />
                    )}

                    {canEdit ? (

                        <section className="details-card">

                            <h2>Manage Incident</h2>

                            <form
                                className="details-form"
                                onSubmit={handleUpdate}
                            >

                                {isAdmin && (

                                    <div className="details-field">

                                        <label htmlFor="assignedToUser">
                                            Assign Developer
                                        </label>

                                        <select
                                            id="assignedToUser"
                                            name="assignedToUser"
                                            value={
                                                formData.assignedToUser
                                            }
                                            onChange={handleChange}
                                            disabled={saving}
                                        >

                                            <option value="">
                                                Unassigned
                                            </option>

                                            {developers.map(
                                                (developer) => (
                                                    <option
                                                        key={developer._id || developer.id}
                                                        value={developer._id || developer.id}
                                                    >
                                                        {developer.name}
                                                    </option>
                                                )
                                            )}

                                        </select>

                                    </div>

                                )}

                                <div className="details-form-grid">

                                    <div className="details-field">

                                        <label htmlFor="status">
                                            Status
                                        </label>

                                        <select
                                            id="status"
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            disabled={saving}
                                        >
                                            <option>Open</option>

                                            <option>
                                                Investigating
                                            </option>

                                            <option>
                                                Resolved
                                            </option>
                                        </select>

                                    </div>

                                    {isAdmin && (

                                        <div className="details-field">

                                            <label htmlFor="severity">
                                                Severity
                                            </label>

                                            <select
                                                id="severity"
                                                name="severity"
                                                value={
                                                    formData.severity
                                                }
                                                onChange={handleChange}
                                                disabled={saving}
                                            >
                                                <option>Low</option>
                                                <option>Medium</option>
                                                <option>High</option>
                                                <option>Critical</option>
                                            </select>

                                        </div>

                                    )}

                                </div>

                                <div className="details-field">

                                    <label htmlFor="resolutionNotes">
                                        Resolution Notes
                                    </label>

                                    <textarea
                                        id="resolutionNotes"
                                        name="resolutionNotes"
                                        rows={5}
                                        value={
                                            formData.resolutionNotes
                                        }
                                        onChange={handleChange}
                                        placeholder="Describe the investigation, fix and testing results."
                                        disabled={saving}
                                    />

                                </div>

                                <div className="details-actions">

                                    {isAdmin && (

                                        <button
                                            type="button"
                                            className="details-delete"
                                            onClick={handleDelete}
                                            disabled={saving}
                                        >
                                            <FiTrash2 />
                                            Delete Incident
                                        </button>

                                    )}

                                    <button
                                        type="submit"
                                        className="details-save"
                                        disabled={saving}
                                    >
                                        <FiSave />

                                        {saving
                                            ? "Processing..."
                                            : "Save Changes"}

                                    </button>

                                </div>

                            </form>

                        </section>

                    ) : (

                        <div className="details-readonly">

                            <FiLock />

                            You have read-only access
                            to this incident.

                        </div>

                    )}

                </>

            ) : (

                <div className="details-loading">
                    Incident details are unavailable.
                </div>

            )}

        </div>
    );
};

export default IncidentDetails;