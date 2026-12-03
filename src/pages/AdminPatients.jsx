import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function AdminPatients() {
  const admin = JSON.parse(localStorage.getItem("admin"));
  const token = localStorage.getItem("access_token");

  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!admin || !token) {
      window.location.href = "/admin-login";
      return;
    }

    fetch("http://127.0.0.1:5000/admin-patients", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.patients) {
          setPatients(data.patients);
        } else {
          setMessage(data.message || "Unable to load patients.");
        }
      })
      .catch(() => {
        setMessage("Unable to connect to the backend.");
      });
  }, []);

  if (!admin || !token) {
    return null;
  }

  return (
    <div className="admin-patients-page">

      {/* Navbar */}
      <nav className="admin-patients-navbar">

        <div className="admin-patients-logo">

          <div className="admin-patients-logo-icon">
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
          to="/admin-dashboard"
          className="admin-patients-back"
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

          Dashboard
        </Link>

      </nav>

      <main className="admin-patients-container">

        {/* Page Header */}
        <div className="admin-patients-header">

          <div>
            <span className="admin-patients-badge">
              ADMINISTRATION
            </span>

            <h1>Manage Patients</h1>

            <p>
              View all registered patients in the SmartCare system.
            </p>
          </div>

          <div className="admin-patient-count">
            <strong>{patients.length}</strong>
            <span>Patients</span>
          </div>

        </div>

        {/* Message */}
        {message && (
          <div className="admin-patients-message">
            {message}
          </div>
        )}

        {/* Empty State */}
        {patients.length === 0 && !message ? (

          <div className="admin-patients-empty">

            <div className="admin-patients-empty-icon">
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

            <h3>No patients found</h3>

            <p>
              No registered patients are currently available.
            </p>

          </div>

        ) : (

          <div className="admin-patients-grid">

            {patients.map((patient) => (

              <div
                className="admin-patient-card"
                key={patient.id}
              >

                {/* Card Top */}
                <div className="admin-patient-card-top">

                  <div className="admin-patient-avatar">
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

                  <span className="admin-patient-id">
                    ID #{patient.id}
                  </span>

                </div>

                <h2>{patient.full_name}</h2>

                {/* Patient Information */}
                <div className="admin-patient-info">

                  <div>
                    <span>Mobile</span>
                    <strong>{patient.mobile}</strong>
                  </div>

                  <div>
                    <span>Email</span>
                    <strong>
                      {patient.email || "Not provided"}
                    </strong>
                  </div>

                  <div>
                    <span>Gender</span>
                    <strong>
                      {patient.gender || "Not provided"}
                    </strong>
                  </div>

                  <div>
                    <span>Date of Birth</span>
                    <strong>
                      {patient.date_of_birth || "Not provided"}
                    </strong>
                  </div>

                </div>

                <div className="admin-patient-status">
                  <span className="admin-status-dot"></span>
                  Registered Patient
                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default AdminPatients;