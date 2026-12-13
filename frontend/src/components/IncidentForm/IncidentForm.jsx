import { useState } from "react";
import { FiPlusCircle } from "react-icons/fi";

import useAuth from "../../context/useAuth";
import "./IncidentForm.css";

const IncidentForm = ({
    onSubmit,
    onCancel,
    submitting
}) => {
    const { user } = useAuth();

    const [formData, setFormData] = useState({
        application: "",
        module: "",
        title: "",
        description: "",
        environment: "Development",
        severity: "Medium",
        source: user?.role === "Reporter"
            ? "User Report"
            : "Developer Report"
    });

    const [error, setError] = useState("");

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setError("");
    };

    const handleSubmit = (event) => {
        event.preventDefault();

        const incidentData = {
            ...formData,
            application: formData.application.trim(),
            module: formData.module.trim(),
            title: formData.title.trim(),
            description: formData.description.trim()
        };

        if (
            !incidentData.application ||
            !incidentData.module ||
            !incidentData.title ||
            !incidentData.description
        ) {
            setError("Please complete all required fields.");
            return;
        }

        setError("");
        onSubmit(incidentData);
    };

    return (
        <form
            className="incident-form"
            onSubmit={handleSubmit}
        >

            <div className="incident-form-heading">
                <h2>Incident Information</h2>
                <p>Provide details about the application issue.</p>
            </div>

            {error && (
                <div className="incident-form-error" role="alert">
                    {error}
                </div>
            )}

            <div className="incident-form-grid">

                <div className="incident-field">
                    <label htmlFor="application">
                        Application *
                    </label>

                    <input
                        id="application"
                        name="application"
                        placeholder="e.g. Anvira Sports E-commerce"
                        value={formData.application}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="incident-field">
                    <label htmlFor="module">
                        Module *
                    </label>

                    <input
                        id="module"
                        name="module"
                        placeholder="e.g. Login, Add to Cart"
                        value={formData.module}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="incident-field full-width">
                    <label htmlFor="title">
                        Incident Title *
                    </label>

                    <input
                        id="title"
                        name="title"
                        placeholder="Enter a short incident title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="incident-field full-width">
                    <label htmlFor="description">
                        Description *
                    </label>

                    <textarea
                        id="description"
                        name="description"
                        rows={5}
                        placeholder="Describe the issue and how to reproduce it. Do not include passwords or sensitive data."
                        value={formData.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="incident-field">
                    <label htmlFor="environment">
                        Environment
                    </label>

                    <select
                        id="environment"
                        name="environment"
                        value={formData.environment}
                        onChange={handleChange}
                    >
                        <option>Development</option>
                        <option>Testing</option>
                        <option>Production</option>
                    </select>
                </div>

                <div className="incident-field">
                    <label htmlFor="severity">
                        Severity
                    </label>

                    <select
                        id="severity"
                        name="severity"
                        value={formData.severity}
                        onChange={handleChange}
                    >
                        <option>Low</option>
                        <option>Medium</option>
                        <option>High</option>
                        <option>Critical</option>
                    </select>
                </div>

                <div className="incident-field">
                    <label htmlFor="source">
                        Source
                    </label>

                    <input
                        id="source"
                        value={formData.source}
                        readOnly
                    />
                </div>

                <div className="incident-field">
                    <label htmlFor="initial-status">
                        Initial Status
                    </label>

                    <input
                        id="initial-status"
                        value="Open"
                        readOnly
                    />
                </div>

            </div>

            <div className="incident-form-actions">

                <button
                    type="button"
                    className="incident-cancel-button"
                    onClick={onCancel}
                    disabled={submitting}
                >
                    Cancel
                </button>

                <button
                    type="submit"
                    className="incident-submit-button"
                    disabled={submitting}
                >
                    <FiPlusCircle />

                    {submitting
                        ? "Creating..."
                        : "Create Incident"}
                </button>

            </div>

        </form>
    );
};

export default IncidentForm;