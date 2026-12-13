import {
    BrowserRouter,
    Routes,
    Route,
    Outlet
} from "react-router-dom";

import Sidebar from "./components/Sidebar/Sidebar";
import Navbar from "./components/Navbar/Navbar";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Incidents from "./pages/Incidents/Incidents";
import CreateIncident from "./pages/CreateIncident/CreateIncident";
import IncidentDetails from "./pages/IncidentDetails/IncidentDetails";
import Analytics from "./pages/Analytics/Analytics";
import TeamMembers from "./pages/TeamMembers/TeamMembers";

import "./App.css";

const AppLayout = () => {
    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-layout">
                <Navbar />

                <main className="main-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

const App = () => {
    return (
        <BrowserRouter>
            <Routes>

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route element={<ProtectedRoute />}>

                    <Route element={<AppLayout />}>

                        <Route
                            index
                            element={<Dashboard />}
                        />

                        <Route
                            path="incidents"
                            element={<Incidents />}
                        />

                        <Route
                            path="incidents/create"
                            element={<CreateIncident />}
                        />

                        <Route
                            path="incidents/:id"
                            element={<IncidentDetails />}
                        />

                        <Route
                            path="analytics"
                            element={<Analytics />}
                        />

                        <Route
                            element={
                                <ProtectedRoute
                                    allowedRoles={["Admin"]}
                                />
                            }
                        >
                            <Route
                                path="team"
                                element={<TeamMembers />}
                            />
                        </Route>

                        <Route
                            path="*"
                            element={
                                <div className="page">
                                    <h1>404</h1>
                                    <p>Page not found.</p>
                                </div>
                            }
                        />

                    </Route>

                </Route>

            </Routes>
        </BrowserRouter>
    );
};

export default App;