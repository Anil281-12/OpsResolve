const http = require("node:http");

const PORT = 5050;
const OPS_API = "http://127.0.0.1:5000/api";
const ALLOWED_ORIGIN = "http://localhost:5174";

const email = process.env.OPS_REPORTER_EMAIL;
const password = process.env.OPS_REPORTER_PASSWORD;

async function startServer() {
    if (!email || !password) {
        throw new Error("Reporter credentials are required");
    }

    const loginResponse = await fetch(`${OPS_API}/auth/login`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password }),
        signal: AbortSignal.timeout(10000)
    });

    if (!loginResponse.ok) {
        throw new Error("Reporter authentication failed");
    }

    const loginData = await loginResponse.json();

    if (loginData.user?.role !== "Reporter" || !loginData.token) {
        throw new Error("A valid Reporter account is required");
    }

    const token = loginData.token;
    delete process.env.OPS_REPORTER_PASSWORD;

    console.log("Reporter authenticated successfully");

    let reporting = false;
    let lastReportedAt = 0;

    const server = http.createServer(async (req, res) => {
        res.setHeader("Content-Type", "application/json");

        function respond(status, data) {
            res.writeHead(status);
            res.end(JSON.stringify(data));
        }

        if (req.headers.origin !== ALLOWED_ORIGIN) {
            return respond(403, {
                message: "Origin not allowed"
            });
        }

        res.setHeader("Access-Control-Allow-Origin", ALLOWED_ORIGIN);
        res.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
        res.setHeader("Access-Control-Allow-Headers", "Content-Type");

        if (req.method === "OPTIONS") {
            res.writeHead(204);
            return res.end();
        }

        if (
            req.method !== "POST" ||
            req.url !== "/report-login-failure"
        ) {
            return respond(404, {
                message: "Endpoint not found"
            });
        }

        req.resume();

        if (reporting || Date.now() - lastReportedAt < 30000) {
            return respond(429, {
                message: "Please wait before reporting again"
            });
        }

        reporting = true;

        const incident = {
            application: "Anvira Sports E-commerce",
            module: "Login",
            title: "Login API unavailable",
            description: "The local demo application could not retrieve users from the Login API.",
            environment: "Testing",
            severity: "High",
            source: "Automatic"
        };

        try {
            const response = await fetch(`${OPS_API}/incidents`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: `Bearer ${token}`
                },
                body: JSON.stringify(incident),
                signal: AbortSignal.timeout(10000)
            });

            if (!response.ok) {
                return respond(502, {
                    message: "OpsResolve rejected the incident report"
                });
            }

            lastReportedAt = Date.now();

            console.log("Login incident reported successfully");

            return respond(201, {
                success: true,
                message: "Incident reported successfully"
            });

        } catch {
            return respond(502, {
                message: "Unable to connect to OpsResolve"
            });
        } finally {
            reporting = false;
        }
    });

    server.listen(PORT, "127.0.0.1", () => {
        console.log(`Incident Reporting Bridge running on port ${PORT}`);
    });
}

startServer().catch((error) => {
    console.error(error.message);
    process.exit(1);
});
