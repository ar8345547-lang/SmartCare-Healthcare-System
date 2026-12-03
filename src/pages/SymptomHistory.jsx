import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function SymptomHistory() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const token = localStorage.getItem("access_token");

  const [records, setRecords] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!patient) {
      window.location.href = "/patient-login";
      return;
    }

    if (!token) {
      window.location.href = "/patient-login";
      return;
    }

    fetch(`http://127.0.0.1:5000/symptom-history/${patient.id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.records) {
          setRecords(data.records);
        } else {
          setMessage(data.message);
        }
      })
      .catch(() => {
        setMessage("Unable to connect to the backend.");
      });
  }, [patient, token]);

  if (!patient) {
    return null;
  }

  return (
    <div className="history-page">

      {/* Navbar */}
      <nav className="history-navbar">
        <div className="history-logo">
          <span className="history-logo-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 21C12 21 4 16.5 4 10V5.5L12 2L20 5.5V10C20 16.5 12 21 12 21Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M12 7V13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M9 10H15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </span>

          <span>SmartCare</span>
        </div>

        <Link to="/patient-dashboard" className="history-back">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 12H5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M10 7L5 12L10 17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          Dashboard
        </Link>
      </nav>

      {/* Main Content */}
      <main className="history-main">

        {/* Header */}
        <section className="history-header">
          <div className="history-header-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M7 3H17C18.1 3 19 3.9 19 5V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V5C5 3.9 5.9 3 7 3Z"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M8.5 8H15.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M8.5 12H15.5"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M8.5 16H13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div>
            <h1>Symptom History</h1>
            <p>
              View your previously submitted symptoms and health assessments.
            </p>
          </div>
        </section>

        {/* Information Banner */}
        <div className="history-info">
          <div className="history-info-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M12 10V16"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="12" cy="7" r="1" fill="currentColor" />
            </svg>
          </div>

          <div>
            <strong>Your symptom records</strong>
            <p>
              These records contain the symptoms you previously submitted,
              along with the preliminary condition and advice provided by the
              system.
            </p>
          </div>
        </div>

        {/* Error / Backend Message */}
        {message && (
          <div className="history-message">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.8"
              />
              <path
                d="M12 8V12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <circle cx="12" cy="16" r="1" fill="currentColor" />
            </svg>

            <span>{message}</span>
          </div>
        )}

        {/* Empty State */}
        {records.length === 0 && !message && (
          <div className="history-empty">
            <div className="history-empty-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 3H17C18.1 3 19 3.9 19 5V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V5C5 3.9 5.9 3 7 3Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />
                <path
                  d="M8.5 8H15.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M8.5 12H13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h2>No Symptom Records</h2>

            <p>
              You have not submitted any symptoms yet.
            </p>

            <Link to="/symptom-checker" className="history-check-button">
              Check Symptoms
            </Link>
          </div>
        )}

        {/* History Records */}
        {records.length > 0 && (
          <section className="history-records-section">

            <div className="history-section-title">
              <div>
                <h2>Your Previous Records</h2>
                <p>
                  {records.length} symptom record
                  {records.length !== 1 ? "s" : ""} found
                </p>
              </div>

              <Link to="/symptom-checker" className="history-new-button">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M12 5V19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M5 12H19"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>

                New Symptom Check
              </Link>
            </div>

            <div className="history-grid">
              {records.map((record) => (
                <div className="history-record-card" key={record.id}>

                  {/* Card Header */}
                  <div className="history-card-header">
                    <div className="history-card-title">
                      <div className="history-card-icon">
                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            d="M12 21C12 21 4 16.5 4 10V5.5L12 2L20 5.5V10C20 16.5 12 21 12 21Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinejoin="round"
                          />
                          <path
                            d="M12 7V13"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                          <path
                            d="M9 10H15"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                          />
                        </svg>
                      </div>

                      <div>
                        <h3>Symptom Assessment</h3>
                        <span>
                          {new Date(record.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>

                    <div
                      className={`history-severity ${record.severity
                        ?.toLowerCase()
                        .replace(/\s+/g, "-")}`}
                    >
                      {record.severity}
                    </div>
                  </div>

                  {/* Symptoms */}
                  <div className="history-detail">
                    <div className="history-detail-label">
                      Symptoms
                    </div>

                    <p>{record.symptoms}</p>
                  </div>

                  {/* Duration */}
                  <div className="history-detail-row">
                    <div className="history-detail-box">
                      <span>Duration</span>
                      <strong>{record.duration}</strong>
                    </div>

                    <div className="history-detail-box">
                      <span>Date</span>
                      <strong>
                        {new Date(record.created_at).toLocaleDateString()}
                      </strong>
                    </div>
                  </div>

                  {/* Possible Condition */}
                  <div className="history-condition">
                    <div className="history-condition-label">
                      Possible Condition
                    </div>

                    <p>
                      {record.possible_condition || "Not available"}
                    </p>
                  </div>

                  {/* Advice */}
                  <div className="history-advice">
                    <div className="history-advice-label">
                      Advice
                    </div>

                    <p>
                      {record.advice || "Not available"}
                    </p>
                  </div>

                  {/* Timestamp */}
                  <div className="history-card-footer">
                    Recorded on{" "}
                    {new Date(record.created_at).toLocaleString()}
                  </div>

                </div>
              ))}
            </div>

          </section>
        )}

      </main>
    </div>
  );
}

export default SymptomHistory;