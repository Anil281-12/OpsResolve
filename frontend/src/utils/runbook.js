const runbooks = [
    {
        category: "Database Issue",

        keywords: [
            "database",
            "mongodb",
            "mongoose",
            "connection refused"
        ],

        steps: [
            "Check whether the database server is available.",
            "Verify database connection configuration.",
            "Check database authentication and network access.",
            "Inspect backend logs for connection errors.",
            "Retest the database operation after fixing the issue."
        ]
    },

    {
        category: "Registration Issue",

        keywords: [
            "registration",
            "register",
            "signup",
            "sign up",
            "duplicate email"
        ],

        steps: [
            "Verify registration form input values.",
            "Check frontend and backend validations.",
            "Verify whether the email already exists.",
            "Inspect the registration API response.",
            "Retest registration using a unique test email."
        ]
    },

    {
        category: "Authentication Issue",

        keywords: [
            "login",
            "authentication",
            "jwt",
            "unauthorized",
            "password"
        ],

        steps: [
            "Check whether the backend server is running.",
            "Verify the authentication API endpoint.",
            "Inspect browser Network and Console errors.",
            "Check authentication logic and database connectivity.",
            "Retest login using a valid test account."
        ]
    },

    {
        category: "Cart Issue",

        keywords: [
            "cart",
            "quantity",
            "checkout",
            "localstorage"
        ],

        steps: [
            "Reproduce the issue using a test account.",
            "Check product ID and quantity values.",
            "Inspect cart state and local storage.",
            "Verify cart update and removal logic.",
            "Retest cart operations after applying the fix."
        ]
    },

    {
        category: "API or Network Issue",

        keywords: [
            "api",
            "network",
            "timeout",
            "server",
            "500",
            "503",
            "cors"
        ],

        steps: [
            "Check backend server availability.",
            "Verify API URL and HTTP method.",
            "Inspect request and response details.",
            "Check backend logs and CORS configuration.",
            "Retest the API using Postman."
        ]
    },

    {
        category: "User Interface Issue",

        keywords: [
            "ui",
            "layout",
            "button",
            "display",
            "responsive",
            "render"
        ],

        steps: [
            "Reproduce the issue in the browser.",
            "Inspect browser Console errors.",
            "Check component props and state.",
            "Verify CSS and responsive layout.",
            "Retest on different screen sizes."
        ]
    }
];

const defaultRunbook = {
    category: "General Incident",

    steps: [
        "Read the incident description carefully.",
        "Reproduce the reported issue.",
        "Inspect application logs and error messages.",
        "Identify the root cause and implement a fix.",
        "Test the fix and document the resolution."
    ]
};

export const getRunbook = (incident) => {
    if (!incident) {
        return defaultRunbook;
    }

    const text = [
        incident.title,
        incident.module,
        incident.description
    ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

    const matchedRunbook = runbooks.find(
        (runbook) =>
            runbook.keywords.some(
                (keyword) => text.includes(keyword)
            )
    );

    return matchedRunbook || defaultRunbook;
};