import { Link } from "react-router-dom";
import { FiEye, FiInbox } from "react-icons/fi";

import StatusBadge from "../StatusBadge/StatusBadge";
import "./IncidentTable.css";

const IncidentTable = ({ incidents }) => {

    if (incidents.length === 0) {
        return (
            <div className="incident-table-empty">
                <FiInbox />
                <h3>No incidents found</h3>
                <p>
                    Try changing your search or filters.
                </p>
            </div>
        );
    }

    return (
        <div className="incident-table-wrapper">

            <table className="incident-table">

                <thead>
                    <tr>
                        <th>Incident</th>
                        <th>Application</th>
                        <th>Environment</th>
                        <th>Severity</th>
                        <th>Status</th>
                        <th>Assigned To</th>
                        <th>Created Date</th>
                        <th>Action</th>
                    </tr>
                </thead>

                <tbody>

                    {incidents.map((incident) => (

                        <tr key={incident._id}>

                            <td>
                                <Link
                                    to={`/incidents/${incident._id}`}
                                    className="table-incident-title"
                                >
                                    {incident.title}
                                </Link>

                                <span className="table-incident-module">
                                    {incident.module}
                                </span>
                            </td>

                            <td>{incident.application}</td>

                            <td>{incident.environment}</td>

                            <td>
                                <StatusBadge
                                    value={incident.severity}
                                />
                            </td>

                            <td>
                                <StatusBadge
                                    value={incident.status}
                                />
                            </td>

                            <td>
                                {incident.assignedTo || "Unassigned"}
                            </td>

                            <td>
                                {incident.createdAt
                                    ? new Date(
                                        incident.createdAt
                                    ).toLocaleDateString("en-IN")
                                    : "-"}
                            </td>

                            <td>
                                <Link
                                    to={`/incidents/${incident._id}`}
                                    className="table-view-button"
                                    aria-label={`View ${incident.title}`}
                                >
                                    <FiEye />
                                    View
                                </Link>
                            </td>

                        </tr>

                    ))}

                </tbody>

            </table>

        </div>
    );
};

export default IncidentTable;