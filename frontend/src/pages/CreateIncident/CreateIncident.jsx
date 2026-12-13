import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import IncidentForm from "../../components/IncidentForm/IncidentForm";
import { createIncident } from "../../services/incidentService";
import useAuth from "../../context/useAuth";
import "./CreateIncident.css";

const CreateIncident = () => {
    const navigate = useNavigate();
    const { logout } = useAuth();

    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const [createdIncident, setCreatedIncident] = useState(null);

    const handleSubmit = async (formData) => {
        setSubmitting(true);
        setError("");

        try {
            const response = await createIncident(formData);
            setCreatedIncident(response.data);
        } catch (err) {
            if (err.status === 401) {
                logout();
                return;
            }

            setError(err.message || "Unable to create incident.");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="page">
            <h1>Create Incident</h1>
            <p>Report a new application incident.</p>

            {error && (
                <p role="alert" style={{ color: "#dc2626" }}>
                    {error}
                </p>
            )}

            {createdIncident ? (
                <div className="create-success">
                    <h2>Incident created successfully</h2>
                    <p>{createdIncident.title}</p>

                    <Link to={`/incidents/${createdIncident._id}`}>
                        View Incident
                    </Link>

                    <button
                        type="button"
                        onClick={() => setCreatedIncident(null)}
                    >
                        Create Another Incident
                    </button>

                    <Link to="/">Back to Dashboard</Link>
                </div>
            ) : (
                <IncidentForm
                    onSubmit={handleSubmit}
                    onCancel={() => navigate("/incidents")}
                    submitting={submitting}
                />
            )}
        </div>
    );
};

export default CreateIncident;
