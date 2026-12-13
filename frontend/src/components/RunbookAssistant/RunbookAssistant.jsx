import { FiBookOpen, FiInfo } from "react-icons/fi";

import { getRunbook } from "../../utils/runbook";

import "./RunbookAssistant.css";

const RunbookAssistant = ({ incident }) => {
    const runbook = getRunbook(incident);

    return (
        <section className="runbook-card">

            <div className="runbook-heading">

                <div className="runbook-icon">
                    <FiBookOpen />
                </div>

                <div>
                    <h2>Smart Runbook Assistant</h2>

                    <p>
                        Suggested incident investigation steps
                    </p>
                </div>

            </div>

            <div className="runbook-category">

                <span>Suggested Category</span>

                <strong>{runbook.category}</strong>

            </div>

            <div className="runbook-steps">

                <h3>Recommended Actions</h3>

                {runbook.steps.map((step, index) => (

                    <div
                        className="runbook-step"
                        key={step}
                    >

                        <span className="runbook-number">
                            {index + 1}
                        </span>

                        <p>{step}</p>

                    </div>

                ))}

            </div>

            <div className="runbook-notice">

                <FiInfo />

                <p>
                    These are rule-based recommendations.
                    Developers must verify the actual root
                    cause before resolving the incident.
                </p>

            </div>

        </section>
    );
};

export default RunbookAssistant;