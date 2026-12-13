# AI Development Log - OpsResolve

## Overview

- Project: OpsResolve
- Assessment: Frigga Cloud - Software Developer Intern
- AI Tool: Code0 VS Code Extension
- AI Backend: GitHub Copilot CLI
- Additional Guidance: ChatGPT

AI assistance was used for technical understanding, code review,
security improvements, and development guidance. Suggestions were
reviewed and independently verified where possible.

---

## Activity 1 - Backend Technology Understanding

### Objective
Understand the responsibilities of Express.js, MongoDB,
and Mongoose in the MERN architecture.

### Prompt
Explain the purpose of Express.js and MongoDB in my
OpsResolve MERN project. Do not modify any files.

### AI Assistance
Code0 inspected the project structure and package.json
and explained the responsibilities of backend technologies.

### Independent Verification
Checked the installed dependencies and project structure.
Later verified the Express server and MongoDB connection
through successful server startup.

### Outcome
Established a clear separation between API handling,
database operations, and frontend responsibilities.

### Files Modified by Code0
None.

---

## Activity 2 - Incident Schema Review

### Objective
Review the Mongoose incident schema for validation,
data consistency, and lifecycle management.

### Prompt Summary
Review Incident.js for required fields, data types,
default values, enums, validation, and potential bugs.
Do not modify files or access environment secrets.

### AI Assistance
Code0 identified potential inconsistencies between
incident status and resolvedAt. It also identified
that occurrences could accept decimal values.

### Independent Verification
Added an integer validator for occurrences and tested
the schema with occurrences set to 1.5.

Observed result:
Occurrences must be a whole number.

### Outcome
Improved incident data validation and identified
lifecycle consistency requirements.

### Related File
backend/models/Incident.js

---

## Activity 3 - Frontend API Service Review

### Objective
Ensure that the React incident service communicates
correctly with the Express REST API.

### Prompt Summary
Review incidentService.js for API compatibility,
error handling, validation, and maintainability.

### AI Assistance
Code0 reviewed the API endpoints and suggested
consistent error handling, incident ID validation,
and configurable API URLs.

### Independent Verification
Checked the JavaScript syntax and ran frontend
ESLint and production build commands.

Subsequent authenticated incident workflows were
tested through the application and Postman.

### Outcome
Improved API service consistency and error handling.

### Related File
frontend/src/services/incidentService.js

---

## Activity 4 - Authentication Security Improvement

### Objective
Review authentication and incident authorization,
especially JWT behavior after password changes.

### AI Assistance
Code0 identified that previously issued JWT tokens
could remain valid after a password change.

An implementation plan was reviewed and approved
before allowing Code0 to modify the authentication code.

### Implementation
- Added tokenVersion to the User model.
- Included tokenVersion in newly issued JWTs.
- Incremented tokenVersion when passwords changed.
- Compared the JWT version against the database value
  in authentication middleware.

### Independent Verification
Tested the authentication workflow using Postman.

Observed results:
- Fresh JWT authentication: HTTP 200.
- Password change: successful.
- Previously issued JWT after password change: HTTP 401.
- Login using the old password: HTTP 401.
- Login using the new password: HTTP 200.

An initial authentication failure was observed during
testing, but its exact cause was not established.
Subsequent direct tests verified token invalidation.

### Outcome
Previously issued tokens are rejected after a
successful password change.

### Files Modified by Code0
- backend/models/User.js
- backend/controllers/authController.js
- backend/middleware/authMiddleware.js

---

## Activity 5 - Final Project Review

### Objective
Perform a final read-only review of the MERN application
before internship assessment submission.

### Prompt Summary
Review backend, frontend, and integration code for
architecture, API compatibility, authentication,
authorization, incident workflows, validation,
security risks, and GitHub submission readiness.

Do not modify files or access environment secrets.
Distinguish static findings from runtime verification.

### AI Assistance
Code0 reported 12 findings:

- Critical: 1
- High: 2
- Medium: 6
- Low: 3

Important findings included:
- Create Incident page contained placeholder content.
- Login rate limiting was missing.
- Resolution notes validation existed only in the frontend.
- CORS configuration was unrestricted.
- Integration and production security limitations.

### Independent Verification and Actions
1. Inspected CreateIncident.jsx and confirmed the
   existing IncidentForm component was not mounted.

2. Restored the incident creation page and added
   the missing page styling.

3. Successfully created a manual test incident
   through the React interface.

4. Added backend resolution notes validation.

5. Added login rate limiting using express-rate-limit.

6. Restricted browser CORS access to the local
   OpsResolve frontend origins.

7. Verified backend syntax and successful server startup.

8. Ran production dependency audits for frontend
   and backend, which reported zero vulnerabilities.

### Outcome
The critical incident creation issue was corrected
and additional backend security controls were added.

The new security controls require further targeted
runtime testing. The dependency audit is not a
complete application security assessment.

### Related Files
- frontend/src/pages/CreateIncident/CreateIncident.jsx
- frontend/src/pages/CreateIncident/CreateIncident.css
- backend/controllers/incidentController.js
- backend/routes/authRoutes.js
- backend/server.js

---

## Independent Testing Summary

- Express server startup and MongoDB connectivity.
- Authentication with valid and invalid credentials.
- JWT-protected API access.
- Admin, Developer, and Reporter access restrictions.
- Incident creation and assignment.
- Incident investigation and resolution.
- Password change and previous JWT invalidation.
- Manual incident creation through the React interface.
- Automatic incident reporting from a local Anvira demo.
- Simulated Login API outage and successful recovery.
- Frontend lint and production build checks.
- Backend JavaScript syntax checks.

---

## Responsible AI Usage

AI-generated suggestions were treated as recommendations
rather than automatically accepted solutions.

Code was reviewed, tested, and adjusted according to
the project requirements. Code0 was used for both
read-only reviews and an approved authentication change.

ChatGPT provided additional implementation guidance,
PowerShell commands, explanations, and documentation support.

The project uses a rule-based Runbook Assistant.
It does not claim to perform AI-powered root cause
analysis or automatic bug fixing.

---

## Known Limitations

- Cross-team isolation requires additional runtime testing.
- Login rate limiting uses an in-memory store.
- JWT storage uses browser sessionStorage.
- Integration bridge requires restart after token expiry.
- Automatic incident deduplication is not implemented.
- Incident source is not independently authenticated.
- Automated backend test coverage is not implemented.
- Some development dependency audit warnings remain.
- Frontend bundle size requires future optimization.
- The application is designed as a local assessment demo,
  not a production-ready monitoring platform.

