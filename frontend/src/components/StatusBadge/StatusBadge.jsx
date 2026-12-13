import "./StatusBadge.css";

const StatusBadge = ({ value }) => {
    const badgeClass = String(value || "Unknown")
        .toLowerCase()
        .replace(/\s+/g, "-");

    return (
        <span className={`incident-badge badge-${badgeClass}`}>
            {value || "Unknown"}
        </span>
    );
};

export default StatusBadge;