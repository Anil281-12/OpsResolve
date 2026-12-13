import { useEffect, useState } from "react";

import {
    FiUsers,
    FiUser,
    FiCode,
    FiUserPlus,
    FiRefreshCw,
    FiEye,
    FiEyeOff,
    FiCheckCircle,
    FiX
} from "react-icons/fi";

import useAuth from "../../context/useAuth";
import StatCard from "../../components/StatCard/StatCard";

import {
    getTeamMembers,
    createTeamMember
} from "../../services/teamService";

import "./TeamMembers.css";

const initialForm = {
    name: "",
    email: "",
    password: "",
    role: "Developer"
};

const TeamMembers = () => {
    const { user, logout } = useAuth();

    const [members, setMembers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);

    const [showForm, setShowForm] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const [error, setError] = useState("");
    const [formError, setFormError] = useState("");
    const [success, setSuccess] = useState("");

    const [refreshKey, setRefreshKey] = useState(0);
    const [formData, setFormData] = useState(initialForm);

    // Fetch workspace members

    useEffect(() => {
        let active = true;

        const fetchMembers = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await getTeamMembers();

                if (active) {
                    setMembers(response.data);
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

        fetchMembers();

        return () => {
            active = false;
        };

    }, [refreshKey, logout]);

    // Calculate team statistics

    const totalMembers = members.length;

    const totalDevelopers = members.filter(
        (member) => member.role === "Developer"
    ).length;

    const totalReporters = members.filter(
        (member) => member.role === "Reporter"
    ).length;

    // Handle input changes

    const handleChange = (event) => {
        const { name, value } = event.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));

        setFormError("");
    };

    // Open member creation form

    const openForm = () => {
        setFormData(initialForm);
        setFormError("");
        setSuccess("");
        setShowPassword(false);
        setShowForm(true);
    };

    // Close member creation form

    const closeForm = () => {
        setShowForm(false);
        setFormData(initialForm);
        setFormError("");
        setShowPassword(false);
    };

    // Password validation

    const passwordPattern =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[^A-Za-z0-9\s]).{8,}$/;

    // Create new team member

    const handleCreateMember = async (event) => {
        event.preventDefault();

        if (submitting) {
            return;
        }

        setFormError("");
        setSuccess("");

        if (
            !formData.name.trim() ||
            !formData.email.trim() ||
            !formData.password
        ) {
            setFormError(
                "Please complete all required fields."
            );

            return;
        }

        if (!passwordPattern.test(formData.password)) {
            setFormError(
                "Password must contain at least 8 characters, uppercase, lowercase, number and special character."
            );

            return;
        }

        if (
            new TextEncoder().encode(formData.password).length > 72
        ) {
            setFormError(
                "Password must not exceed 72 bytes."
            );

            return;
        }

        try {
            setSubmitting(true);

            await createTeamMember({
                name: formData.name.trim(),
                email: formData.email.trim().toLowerCase(),
                password: formData.password,
                role: formData.role
            });

            closeForm();

            setSuccess(
                "Team member created successfully."
            );

            setRefreshKey(
                (previous) => previous + 1
            );

        } catch (error) {
            if (error.status === 401) {
                logout();
                return;
            }

            setFormError(error.message);

        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="team-page">

            <div className="team-header">

                <div>
                    <h1>Team Members</h1>

                    <p>
                        Manage members and roles
                        in your workspace.
                    </p>
                </div>

                <div className="team-header-actions">

                    <button
                        type="button"
                        className="team-secondary-button"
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

                    <button
                        type="button"
                        className="team-primary-button"
                        onClick={openForm}
                        disabled={showForm}
                    >
                        <FiUserPlus />
                        Add Member
                    </button>

                </div>

            </div>

            {success && (
                <div className="team-success" role="status">
                    <FiCheckCircle />
                    {success}
                </div>
            )}

            {error && (
                <div className="team-error" role="alert">
                    {error}
                </div>
            )}

            {!loading && !error && (

                <div className="team-stats">

                    <StatCard
                        title="Total Members"
                        value={totalMembers}
                        icon={<FiUsers />}
                        color="blue"
                    />

                    <StatCard
                        title="Developers"
                        value={totalDevelopers}
                        icon={<FiCode />}
                        color="green"
                    />

                    <StatCard
                        title="Reporters"
                        value={totalReporters}
                        icon={<FiUser />}
                        color="purple"
                    />

                </div>

            )}

            {showForm && (

                <section className="team-card">

                    <div className="team-card-heading">

                        <h2>Add Team Member</h2>

                        <button
                            type="button"
                            className="team-close-button"
                            onClick={closeForm}
                            disabled={submitting}
                            aria-label="Close form"
                        >
                            <FiX />
                        </button>

                    </div>

                    {formError && (
                        <div
                            className="team-error"
                            role="alert"
                        >
                            {formError}
                        </div>
                    )}

                    <form onSubmit={handleCreateMember}>

                        <div className="team-form-grid">

                            <div className="team-field">

                                <label htmlFor="member-name">
                                    Full Name *
                                </label>

                                <input
                                    id="member-name"
                                    name="name"
                                    placeholder="Enter member name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    maxLength={100}
                                    disabled={submitting}
                                    required
                                />

                            </div>

                            <div className="team-field">

                                <label htmlFor="member-email">
                                    Email Address *
                                </label>

                                <input
                                    id="member-email"
                                    name="email"
                                    type="email"
                                    placeholder="Enter member email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    maxLength={254}
                                    disabled={submitting}
                                    required
                                />

                            </div>

                            <div className="team-field">

                                <label htmlFor="member-password">
                                    Password *
                                </label>

                                <div className="team-password">

                                    <input
                                        id="member-password"
                                        name="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Create a strong password"
                                        value={formData.password}
                                        onChange={handleChange}
                                        autoComplete="new-password"
                                        disabled={submitting}
                                        required
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                        aria-label={
                                            showPassword
                                                ? "Hide password"
                                                : "Show password"
                                        }
                                    >
                                        {showPassword
                                            ? <FiEyeOff />
                                            : <FiEye />}
                                    </button>

                                </div>

                                <small>
                                    Minimum 8 characters with uppercase,
                                    lowercase, number and special character.
                                </small>

                            </div>

                            <div className="team-field">

                                <label htmlFor="member-role">
                                    Role *
                                </label>

                                <select
                                    id="member-role"
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    disabled={submitting}
                                >
                                    <option value="Developer">
                                        Developer
                                    </option>

                                    <option value="Reporter">
                                        Reporter
                                    </option>
                                </select>

                            </div>

                        </div>

                        <div className="team-form-actions">

                            <button
                                type="button"
                                className="team-secondary-button"
                                onClick={closeForm}
                                disabled={submitting}
                            >
                                Cancel
                            </button>

                            <button
                                type="submit"
                                className="team-primary-button"
                                disabled={submitting}
                            >
                                <FiUserPlus />

                                {submitting
                                    ? "Creating..."
                                    : "Create Member"}
                            </button>

                        </div>

                    </form>

                </section>

            )}

            <section className="team-card">

                <div className="team-card-heading">
                    <h2>Workspace Members</h2>
                </div>

                {loading ? (

                    <div className="team-message">
                        Loading team members...
                    </div>

                ) : error ? (

                    <div className="team-message">
                        Unable to load team members.
                    </div>

                ) : members.length === 0 ? (

                    <div className="team-message">
                        No team members found.
                    </div>

                ) : (

                    <div className="team-table-wrapper">

                        <table className="team-table">

                            <thead>
                                <tr>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Role</th>
                                    <th>Status</th>
                                </tr>
                            </thead>

                            <tbody>

                                {members.map((member) => (

                                    <tr key={member._id || member.id}>

                                        <td>

                                            <div className="team-member-name">

                                                <div className="team-avatar">
                                                    <FiUser />
                                                </div>

                                                <div>

                                                    <strong>
                                                        {member.name}
                                                    </strong>

                                                    {String(member._id || member.id) ===
                                                        String(user?.id) && (
                                                            <small>
                                                                You
                                                            </small>
                                                        )}

                                                </div>

                                            </div>

                                        </td>

                                        <td>{member.email}</td>

                                        <td>
                                            <span
                                                className={`team-role ${member.role.toLowerCase()}`}
                                            >
                                                {member.role}
                                            </span>
                                        </td>

                                        <td>
                                            <span
                                                className={
                                                    member.isActive
                                                        ? "team-active"
                                                        : "team-inactive"
                                                }
                                            >
                                                {member.isActive
                                                    ? "Active"
                                                    : "Inactive"}
                                            </span>
                                        </td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                )}

            </section>

        </div>
    );
};

export default TeamMembers;