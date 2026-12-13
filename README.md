# OpsResolve

### Centralized Application Incident Reporting and Resolution System

![MongoDB](https://img.shields.io/badge/MongoDB-Database-47A248)
![Express.js](https://img.shields.io/badge/Express.js-Backend-000000)
![React](https://img.shields.io/badge/React-Frontend-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933)
![Code0](https://img.shields.io/badge/Code0-AI_Assisted_Development-blue)

## Project Overview

OpsResolve is a full-stack MERN application developed
for the Frigga Cloud Software Developer Intern assessment.

It provides a centralized platform for reporting,
tracking, assigning, investigating, and resolving
application incidents.

The application helps development teams understand
which application modules are experiencing issues,
who is responsible for resolving them, and how many
incidents are pending or completed.

## Problem Statement

Application issues are often reported through
different communication channels, making it difficult
for developers to track ownership, severity, progress,
and resolution history.

OpsResolve addresses this problem by maintaining
incident information in a centralized database
with role-based access and a structured workflow.

## Key Features

- JWT-based authentication.
- Password hashing using bcryptjs.
- Token invalidation after password changes.
- Admin, Developer, and Reporter roles.
- Team-based incident access restrictions.
- Manual incident reporting.
- Automatic reporting through an integration bridge.
- Incident assignment to developers.
- Severity and environment classification.
- Open, Investigating, and Resolved status tracking.
- Resolution notes and timestamps.
- Search and incident filtering.
- Dashboard with incident statistics.
- Analytics with charts.
- Admin-controlled team member management.
- Rule-based troubleshooting Runbook Assistant.
- Backend validation and centralized error handling.
- Login rate limiting and restricted browser CORS.

## Technology Stack

| Layer | Technology |
|---|---|
| Frontend | React.js, Vite, CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| API Communication | Axios, REST APIs |
| Routing | React Router |
| Visualization | Recharts |
| Icons | React Icons |
| API Testing | Postman |
| Version Control | Git and GitHub |
| AI Assistance | Code0, GitHub Copilot CLI |

## System Architecture

```mermaid
flowchart TD
    U[Admin / Developer / Reporter]
    F[React Frontend]
    A[Express REST API]
    M[Authentication and Authorization]
    C[Controllers and Business Logic]
    D[(MongoDB Atlas)]
    E[Anvira Local Demo Application]
    B[Node.js Reporting Bridge]

    U --> F
    F -->|Axios and JWT| A
    A --> M
    M --> C
    C --> D
    E -->|Login API failure| B
    B -->|Authenticated incident report| A
```

### Architecture Responsibilities

- React provides the user interface and dashboard.
- Express exposes REST API endpoints.
- Node.js executes backend and integration logic.
- Mongoose manages database schemas and validation.
- MongoDB stores users, teams, and incidents.
- JWT identifies authenticated users.
- Authorization middleware and controllers enforce
  role-based and team-based access restrictions.

## Incident Lifecycle

```mermaid
flowchart LR
    A[Issue Detected] --> B[Open]
    B --> C[Developer Assigned]
    C --> D[Investigating]
    D --> E[Fix Original Application]
    E --> F[Verify Recovery]
    F --> G[Resolved]
```

OpsResolve tracks incidents and their resolution.
It does not automatically repair external applications.

## Role-Based Access

| Permission | Admin | Developer | Reporter |
|---|---|---|---|
| View dashboard | Yes | Yes | Yes |
| Create incident | Yes | Yes | Yes |
| View all team incidents | Yes | No | No |
| View own incidents | Yes | Yes | Yes |
| View assigned incidents | Yes | Yes | No |
| Assign developers | Yes | No | No |
| Update incident status | Yes | Assigned only | No |
| Delete incident | Yes | No | No |
| Manage team members | Yes | No | No |

Dashboard statistics and analytics are calculated
from incidents accessible to the authenticated user.

## Project Structure

```text
OpsResolve/
|-- backend/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- scripts/
|   |-- server.js
|   |-- package.json
|   |-- .env.example
|-- frontend/
|   |-- src/
|   |   |-- components/
|   |   |-- context/
|   |   |-- pages/
|   |   |-- services/
|   |   |-- utils/
|   |   |-- App.jsx
|   |   |-- main.jsx
|   |-- package.json
|   |-- .env.example
|-- integration/
|   |-- report-bridge.cjs
|-- docs/
|   |-- AI_DEVELOPMENT_LOG.md
|-- screenshots/
|-- .gitignore
|-- README.md
```

## Database Design

### Users

Stores user identity, hashed password, role,
team membership, active status, and token version.

### Teams

Stores team name and description.

### Incidents

Stores application name, module, title, description,
environment, severity, source, status, team,
reporter, assigned developer, occurrence count,
resolution notes, and lifecycle timestamps.

## Installation and Setup

### Prerequisites

- Node.js 24 recommended
- npm
- Git
- MongoDB Atlas account or local MongoDB
- VS Code recommended

### 1. Clone the Repository

Clone this GitHub repository and open the
OpsResolve directory in a terminal.

### 2. Backend Setup

```bash
cd backend
npm ci
```

Create a backend .env file using the following
configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_random_secret
JWT_EXPIRES_IN=8h
```

Use a MongoDB database named opsresolve.

Generate a secure random JWT secret locally:

```bash
node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
```

Never commit actual environment variables or credentials.

### 3. Create the Initial Admin

Run the following commands in Windows PowerShell
from the backend directory:

```powershell
$env:ADMIN_NAME = "Demo Admin"
$env:ADMIN_EMAIL = Read-Host "Admin email"

$securePassword = Read-Host "Admin password" -AsSecureString

$env:ADMIN_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password

node scripts/createAdmin.js

Remove-Item Env:ADMIN_NAME
Remove-Item Env:ADMIN_EMAIL
Remove-Item Env:ADMIN_PASSWORD
Remove-Variable securePassword
```

Use a strong password containing uppercase,
lowercase, numeric, and special characters.

The seed script creates the initial team and Admin.

### 4. Start the Backend

```bash
npm run dev
```

Backend URL:

http://localhost:5000

### 5. Frontend Setup

Open another terminal:

```bash
cd frontend
npm ci
```

Create frontend/.env:

```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev -- --port 5173 --strictPort
```

Frontend URL:

http://localhost:5173

Login using the Admin account created earlier.

Use the Team Members page to create Developer
and Reporter accounts.

## REST API Reference

### Authentication

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/auth/login | Public |
| GET | /api/auth/me | Authenticated |
| PATCH | /api/auth/change-password | Authenticated |

### Team Management

| Method | Endpoint | Access |
|---|---|---|
| GET | /api/team/members | Admin |
| POST | /api/team/members | Admin |

### Incident Management

| Method | Endpoint | Access |
|---|---|---|
| POST | /api/incidents | Authenticated |
| GET | /api/incidents | Role scoped |
| GET | /api/incidents/:id | Role scoped |
| PATCH | /api/incidents/:id | Admin or assigned Developer |
| DELETE | /api/incidents/:id | Admin |

Protected endpoints require:

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

## External Application Integration

### Demonstration: Anvira Sports E-commerce

A separate local copy of an existing sports
e-commerce application was used to demonstrate
automatic incident reporting.

The original deployed application was not modified.

### Demonstrated Workflow

1. A local JSON Server provides the demo Login API.
2. The Login API is intentionally stopped.
3. The React application detects the API failure.
4. The application sends a request to the reporting bridge.
5. The bridge submits an authenticated incident to OpsResolve.
6. MongoDB stores the incident.
7. Admin views and assigns the incident.
8. Developer investigates the issue.
9. The local JSON Server is restarted.
10. Successful login verifies service recovery.
11. Developer adds resolution notes and marks it Resolved.
12. Admin and Developer views reflect the updated status.

### Integration Ports

| Service | Port |
|---|---|
| OpsResolve backend | 5000 |
| OpsResolve frontend | 5173 |
| Anvira demo frontend | 5174 |
| Anvira demo JSON Server | 3001 |
| Reporting bridge | 5050 |

### Start the Reporting Bridge

Create a Reporter account in OpsResolve first.

From the integration directory, run:

```powershell
$env:OPS_REPORTER_EMAIL = Read-Host "Reporter email"

$securePassword = Read-Host "Reporter password" -AsSecureString

$env:OPS_REPORTER_PASSWORD = [System.Net.NetworkCredential]::new("", $securePassword).Password

try {
    node report-bridge.cjs
} finally {
    Remove-Item Env:OPS_REPORTER_EMAIL -ErrorAction SilentlyContinue
    Remove-Item Env:OPS_REPORTER_PASSWORD -ErrorAction SilentlyContinue
    Remove-Variable securePassword -ErrorAction SilentlyContinue
}
```

The bridge accepts a local browser POST request at:

```text
http://127.0.0.1:5050/report-login-failure
```

The demo application calls this endpoint when its
Login API is unavailable.

The bridge creates a predefined incident without
including user credentials or sensitive login data.

The complete Anvira source code and its local database
are not included in this repository.

The bridge can also be tested independently using
PowerShell while the backend and bridge are running:

```powershell
Invoke-RestMethod `
    -Method Post `
    -Uri "http://127.0.0.1:5050/report-login-failure" `
    -Headers @{ Origin = "http://localhost:5174" } `
    -ContentType "application/json" `
    -Body "{}"
```

This creates a synthetic login incident for testing.
The request alone does not prove an external outage.

## Runbook Assistant

The Runbook Assistant provides troubleshooting
recommendations based on incident titles and modules.

It uses predefined keyword-based rules for common
issues such as authentication, database, cart,
network, registration, and user interface problems.

It is not a generative AI system and does not
automatically diagnose or repair applications.

## Testing and Verification

Manual testing was performed using Postman,
the React application, and MongoDB Atlas.

| Test | Observed Result |
|---|---|
| Backend startup | Passed |
| MongoDB connection | Passed |
| Valid login | Passed |
| Invalid login | Rejected |
| Unauthenticated incident access | HTTP 401 |
| Restricted role operations | HTTP 403 |
| Unauthorized incident visibility | HTTP 404 |
| Manual incident creation | Passed |
| Developer assignment | Passed |
| Incident investigation | Passed |
| Incident resolution | Passed |
| Reporter incident access restrictions | Passed |
| Password change | Passed |
| Previous JWT after password change | HTTP 401 |
| Automatic incident reporting | Passed |
| Simulated Login API recovery | Passed |
| Frontend ESLint | Passed in recorded checks |
| Frontend production build | Passed in recorded checks |
| Backend syntax verification | Passed |
| Production dependency audits | 0 reported vulnerabilities |

### Verification Commands

Frontend:

```bash
npm run lint
npm run build
npm audit --omit=dev
```

Backend:

```bash
node --check server.js
npm audit --omit=dev
```

The latest security changes were checked for syntax
and successful server startup.

Targeted runtime tests for the new rate limiter,
CORS policy, and backend resolution validation
remain to be completed.

Automated backend test coverage is not implemented.

## AI-Assisted Development

Code0 was used for five development activities:

1. Understanding Express.js and MongoDB.
2. Reviewing the incident database schema.
3. Reviewing frontend API service compatibility.
4. Implementing JWT token invalidation after password changes.
5. Performing the final project and security review.

AI recommendations were independently reviewed
and tested where possible.

ChatGPT provided additional development guidance,
implementation commands, explanations, and
documentation support.

Detailed prompts, findings, decisions, verification,
and outcomes are available in:

[AI Development Log](docs/AI_DEVELOPMENT_LOG.md)

## Security Considerations

- Passwords are hashed using bcryptjs.
- Protected APIs require valid JWTs.
- Password changes invalidate previously issued JWTs.
- Incident access is restricted by role and team.
- Developer assignments are validated against team membership.
- Login attempts are rate limited.
- Browser CORS access is restricted to local frontend origins.
- Environment credentials are excluded from version control.

These controls do not constitute a complete
production security assessment.

## Known Limitations and Future Improvements

- The application is configured for local demonstration.
- Cross-team isolation needs additional runtime verification.
- Automatic incident deduplication is not implemented.
- Incident source attribution is not independently verified.
- The bridge requires restart after JWT expiry.
- Login rate limiting uses an in-memory store.
- JWTs are stored in browser sessionStorage.
- Automated backend tests are not implemented.
- Development dependency audit warnings remain.
- Frontend bundle size can be optimized through code splitting.
- The external Anvira demo uses dummy local data and
  is not intended as a production authentication system.
- Future improvements include notifications, audit logs,
  pagination, and production deployment.

## Screenshots

Application screenshots will be provided in the
screenshots directory.

## Author

Sai Anil Kumar Kotla

Developed for the Frigga Cloud Software Developer
Intern assessment.

## Conclusion

OpsResolve demonstrates MERN full-stack development,
REST API design, database modeling, authentication,
role-based access, incident lifecycle management,
external application integration, and responsible
AI-assisted development.


## Application Screenshots

### Admin Dashboard
![Admin Dashboard](screenshots/01-admin-dashboard.png)

### Incident Management
![Incident Management](screenshots/02-incident-management.png)

### Create Incident
![Create Incident](screenshots/03-create-incident.png)

### Smart Runbook Assistant
![Runbook Assistant](screenshots/04-runbook-assistant.png)

### Incident Analytics
![Incident Analytics](screenshots/05-incident-analytics.png)

### Team Management
![Team Management](screenshots/06-team-management.png)

