import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function PatientMedicalRecords() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const token = localStorage.getItem("access_token");

  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!patient || !token) {
      window.location.href = "/patient-login";
      return;
    }

    fetch(
      `http://127.0.0.1:5000/patient-medical-records/${patient.id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    )
      .then(async (response) => {
        const data = await response.json();

        console.log("Medical Records API:", data);

        if (!response.ok) {
          throw new Error(
            data.message ||
              data.msg ||
              "Unable to load medical records."
          );
        }

        return data;
      })
      .then((data) => {
        setRecords(data.records || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Medical records error:", error);
        setMessage(error.message || "Unable to connect to backend.");
        setLoading(false);
      });
  }, []);

  if (!patient || !token) {
    return null;
  }

  return (
    <div className="patient-medical-records-page">

      {/* ================= NAVBAR ================= */}

      <nav className="patient-medical-records-navbar">

        <div className="patient-medical-records-logo">

          <div className="patient-medical-records-logo-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2v20" />
              <path d="M2 12h20" />
            </svg>
          </div>

          <span>SmartCare</span>

        </div>

        <Link
          to="/patient-dashboard"
          className="patient-records-back"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>

          Back to Dashboard
        </Link>

      </nav>


      {/* ================= MAIN ================= */}

      <main className="patient-medical-records-container">

        {/* ================= HEADER ================= */}

        <section className="patient-medical-records-header">

          <div className="patient-records-heading">

            <span className="patient-records-badge">
              HEALTHCARE RECORDS
            </span>

            <h1>My Medical Records</h1>

            <p>
              View your diagnosis, prescription and consultation notes.
            </p>

          </div>

          <div className="patient-record-count">

            <strong>{records.length}</strong>

            <span>
              {records.length === 1 ? "Medical Record" : "Medical Records"}
            </span>

          </div>

        </section>


        {/* ================= LOADING ================= */}

        {loading && (
          <div className="patient-record-loading">

            <div className="patient-record-loading-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  strokeDasharray="42"
                />
              </svg>
            </div>

            <h3>Loading medical records...</h3>

            <p>
              Please wait while we retrieve your healthcare information.
            </p>

          </div>
        )}


        {/* ================= ERROR ================= */}

        {!loading && message && (
          <div className="patient-record-error">

            <div className="patient-record-error-icon">
              !
            </div>

            <div>
              <h3>Unable to load records</h3>

              <p>{message}</p>
            </div>

          </div>
        )}


        {/* ================= EMPTY ================= */}

        {!loading &&
          !message &&
          records.length === 0 && (

            <div className="patient-records-empty">

              <div className="patient-records-empty-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="8" y1="13" x2="16" y2="13" />
                  <line x1="8" y1="17" x2="14" y2="17" />
                </svg>

              </div>

              <h3>No medical records available</h3>

              <p>
                Your consultation records will appear here after
                a doctor adds them.
              </p>

              <Link
                to="/patient-dashboard"
                className="patient-record-empty-button"
              >
                Back to Dashboard
              </Link>

            </div>
          )}


        {/* ================= RECORDS ================= */}

        {!loading &&
          !message &&
          records.length > 0 && (

            <div className="patient-medical-records-list">

              {records.map((record) => (

                <article
                  className="patient-medical-record-card"
                  key={record.id}
                >

                  {/* Doctor header */}

                  <div className="patient-medical-record-top">

                    <div className="patient-record-doctor">

                      <div className="patient-record-doctor-icon">

                        <svg
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                          <circle cx="12" cy="7" r="4" />
                        </svg>

                      </div>

                      <div>

                        <span className="patient-record-doctor-label">
                          CONSULTATION WITH
                        </span>

                        <h2>
                          Dr. {record.doctor_name || "Doctor"}
                        </h2>

                        <p>
                          {record.specialization || "Healthcare Professional"}
                        </p>

                      </div>

                    </div>


                    <div className="patient-record-date">

                      <span>Date</span>

                      <strong>
                        {record.created_at
                          ? new Date(
                              record.created_at
                            ).toLocaleDateString("en-IN", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "Not available"}
                      </strong>

                    </div>

                  </div>


                  {/* Record details */}

                  <div className="patient-record-content">

                    {/* Diagnosis */}

                    <div className="patient-record-section">

                      <div className="patient-record-section-title">

                        <div className="patient-record-section-icon">

                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                          </svg>

                        </div>

                        <span>
                          Diagnosis / Observation
                        </span>

                      </div>

                      <p>
                        {record.diagnosis || "Not provided"}
                      </p>

                    </div>


                    {/* Prescription */}

                    <div className="patient-record-section">

                      <div className="patient-record-section-title">

                        <div className="patient-record-section-icon">

                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M4 4h16v16H4z" />
                            <path d="M8 8h8" />
                            <path d="M8 12h8" />
                            <path d="M8 16h5" />
                          </svg>

                        </div>

                        <span>
                          Prescription
                        </span>

                      </div>

                      <p>
                        {record.prescription || "Not provided"}
                      </p>

                    </div>


                    {/* Doctor notes */}

                    <div className="patient-record-section">

                      <div className="patient-record-section-title">

                        <div className="patient-record-section-icon">

                          <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                          </svg>

                        </div>

                        <span>
                          Doctor Notes
                        </span>

                      </div>

                      <p>
                        {record.doctor_notes || "Not provided"}
                      </p>

                    </div>

                  </div>

                </article>

              ))}

            </div>
          )}

      </main>

    </div>
  );
}

export default PatientMedicalRecords;