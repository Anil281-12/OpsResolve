import { useEffect, useState } from "react";

import {
    PieChart,
    Pie,
    Cell,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    Legend,
    ResponsiveContainer
} from "recharts";

import {
    FiTrendingUp,
    FiAlertTriangle,
    FiClock,
    FiLayers,
    FiRefreshCw
} from "react-icons/fi";

import useAuth from "../../context/useAuth";
import StatCard from "../../components/StatCard/StatCard";
import { getIncidents } from "../../services/incidentService";

import "./Analytics.css";

const Analytics = () => {
    const { logout } = useAuth();

    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [refreshKey, setRefreshKey] = useState(0);

    useEffect(() => {
        let active = true;

        const fetchAnalytics = async () => {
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

        fetchAnalytics();

        return () => {
            active = false;
        };

    }, [refreshKey, logout]);

    // Calculate status counts

    const total = incidents.length;

    const resolved = incidents.filter(
        (incident) => incident.status === "Resolved"
    ).length;

    const open = incidents.filter(
        (incident) => incident.status === "Open"
    ).length;

    const investigating = incidents.filter(
        (incident) => incident.status === "Investigating"
    ).length;

    const critical = incidents.filter(
        (incident) => incident.severity === "Critical"
    ).length;

    const resolutionRate = total > 0
        ? Math.round((resolved / total) * 100)
        : 0;

    // Status distribution

    const statusData = [
        {
            name: "Open",
            count: open,
            color: "#ef4444"
        },
        {
            name: "Investigating",
            count: investigating,
            color: "#f59e0b"
        },
        {
            name: "Resolved",
            count: resolved,
            color: "#22c55e"
        }
    ];

    // Severity distribution

    const severityData = [
        { name: "Low", color: "#22c55e" },
        { name: "Medium", color: "#f59e0b" },
        { name: "High", color: "#ef4444" },
        { name: "Critical", color: "#881337" }
    ].map((severity) => ({
        ...severity,

        count: incidents.filter(
            (incident) =>
                incident.severity === severity.name
        ).length
    }));

    // Group incidents by a particular field

    const groupIncidents = (field) => {
        const counts = new Map();

        incidents.forEach((incident) => {
            const name = incident[field] || "Unknown";

            counts.set(
                name,
                (counts.get(name) || 0) + 1
            );
        });

        return Array.from(
            counts,
            ([name, count]) => ({ name, count })
        ).sort((a, b) => b.count - a.count);
    };

    const moduleData = groupIncidents("module");

    const applicationData =
        groupIncidents("application");

    const sourceData = groupIncidents("source");

    return (
        <div className="analytics-page">

            <div className="analytics-header">

                <div>
                    <h1>Incident Analytics</h1>

                    <p>
                        Analyze incident patterns and
                        resolution performance.
                    </p>
                </div>

                <button
                    type="button"
                    className="analytics-refresh"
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

            </div>

            {loading ? (

                <div className="analytics-message">
                    Loading analytics...
                </div>

            ) : error ? (

                <div className="analytics-error" role="alert">
                    {error}
                </div>

            ) : (

                <>

                    <div className="analytics-stats">

                        <StatCard
                            title="Total Incidents"
                            value={total}
                            icon={<FiLayers />}
                            color="blue"
                        />

                        <StatCard
                            title="Resolution Rate"
                            value={`${resolutionRate}%`}
                            icon={<FiTrendingUp />}
                            color="green"
                        />

                        <StatCard
                            title="Critical Incidents"
                            value={critical}
                            icon={<FiAlertTriangle />}
                            color="red"
                        />

                        <StatCard
                            title="Pending Incidents"
                            value={open + investigating}
                            icon={<FiClock />}
                            color="orange"
                        />

                    </div>

                    {total === 0 ? (

                        <div className="analytics-message">
                            No incidents available for analysis.
                        </div>

                    ) : (

                        <>

                            <div className="analytics-chart-grid">

                                <section className="analytics-card">

                                    <h2>
                                        Incident Status Distribution
                                    </h2>

                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >

                                        <PieChart>

                                            <Pie
                                                data={statusData}
                                                dataKey="count"
                                                nameKey="name"
                                                innerRadius={60}
                                                outerRadius={95}
                                                paddingAngle={3}
                                            >

                                                {statusData.map(
                                                    (entry) => (
                                                        <Cell
                                                            key={entry.name}
                                                            fill={entry.color}
                                                        />
                                                    )
                                                )}

                                            </Pie>

                                            <Tooltip />
                                            <Legend />

                                        </PieChart>

                                    </ResponsiveContainer>

                                </section>

                                <section className="analytics-card">

                                    <h2>
                                        Severity Distribution
                                    </h2>

                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >

                                        <BarChart data={severityData}>

                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                vertical={false}
                                            />

                                            <XAxis dataKey="name" />

                                            <YAxis allowDecimals={false} />

                                            <Tooltip />

                                            <Bar
                                                dataKey="count"
                                                name="Incidents"
                                                radius={[6, 6, 0, 0]}
                                            >

                                                {severityData.map(
                                                    (entry) => (
                                                        <Cell
                                                            key={entry.name}
                                                            fill={entry.color}
                                                        />
                                                    )
                                                )}

                                            </Bar>

                                        </BarChart>

                                    </ResponsiveContainer>

                                </section>

                                <section className="analytics-card">

                                    <h2>
                                        Most Affected Modules
                                    </h2>

                                    <ResponsiveContainer
                                        width="100%"
                                        height={Math.max(
                                            260,
                                            moduleData.length * 45
                                        )}
                                    >

                                        <BarChart
                                            data={moduleData}
                                            layout="vertical"
                                        >

                                            <CartesianGrid
                                                strokeDasharray="3 3"
                                                horizontal={false}
                                            />

                                            <XAxis
                                                type="number"
                                                allowDecimals={false}
                                            />

                                            <YAxis
                                                type="category"
                                                dataKey="name"
                                                width={110}
                                            />

                                            <Tooltip />

                                            <Bar
                                                dataKey="count"
                                                name="Incidents"
                                                fill="#2563eb"
                                                radius={[0, 6, 6, 0]}
                                            />

                                        </BarChart>

                                    </ResponsiveContainer>

                                </section>

                                <section className="analytics-card">

                                    <h2>Incident Sources</h2>

                                    <ResponsiveContainer
                                        width="100%"
                                        height={300}
                                    >

                                        <PieChart>

                                            <Pie
                                                data={sourceData}
                                                dataKey="count"
                                                nameKey="name"
                                                outerRadius={90}
                                            >

                                                {sourceData.map(
                                                    (entry, index) => (
                                                        <Cell
                                                            key={entry.name}
                                                            fill={[
                                                                "#2563eb",
                                                                "#7c3aed",
                                                                "#0d9488"
                                                            ][index % 3]}
                                                        />
                                                    )
                                                )}

                                            </Pie>

                                            <Tooltip />
                                            <Legend />

                                        </PieChart>

                                    </ResponsiveContainer>

                                </section>

                            </div>

                            <section className="analytics-card">

                                <h2>
                                    Application-wise Incidents
                                </h2>

                                <div className="analytics-table-wrapper">

                                    <table className="analytics-table">

                                        <thead>
                                            <tr>
                                                <th>Application</th>
                                                <th>Total Incidents</th>
                                                <th>Incident Share</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {applicationData.map(
                                                (application) => (

                                                    <tr key={application.name}>

                                                        <td>
                                                            {application.name}
                                                        </td>

                                                        <td>
                                                            {application.count}
                                                        </td>

                                                        <td>
                                                            {Math.round(
                                                                application.count /
                                                                total * 100
                                                            )}%
                                                        </td>

                                                    </tr>

                                                )
                                            )}

                                        </tbody>

                                    </table>

                                </div>

                            </section>

                        </>

                    )}

                </>

            )}

        </div>
    );
};

export default Analytics;