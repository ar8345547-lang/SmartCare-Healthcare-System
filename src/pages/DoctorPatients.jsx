
import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function DoctorPatients() {
  const doctor = JSON.parse(localStorage.getItem("doctor"));
  const token = localStorage.getItem("access_token");

  const [patients, setPatients] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!doctor || !token) {
      window.location.href = "/doctor-login";
      return;
    }

    fetch("http://127.0.0.1:5000/doctor-patients", {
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

  if (!doctor) {
    return null;
  }

  return (
    <div className="dashboard-page doctor-standard-page">
      <nav className="dashboard-navbar">
        <div className="dashboard-logo">🏥 SmartCare</div>

        <Link to="/doctor-dashboard" className="doctor-page-back">
          <span aria-hidden="true">←</span>
          Dashboard
        </Link>
      </nav>

      <main className="dashboard-container doctor-standard-container">
        <div className="welcome-section doctor-page-heading">
          <div className="doctor-heading-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="10" cy="7" r="4" />
              <path d="M20 8v6M17 11h6" />
            </svg>
          </div>

          <div className="doctor-heading-text">
            <span className="doctor-page-eyebrow">
              PATIENT MANAGEMENT
            </span>
            <h1>My Patients</h1>
            <p>
              Access registered patient information and manage patient records.
            </p>
          </div>
        </div>

        {message && (
          <div className="doctor-page-message" role="status">
            {message}
          </div>
        )}

        {!message && patients.length === 0 && (
          <div className="doctor-page-empty">
            <div className="doctor-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="8" r="4" />
                <path d="M2 21v-2a7 7 0 0 1 14 0v2" />
                <path d="M16 4.5a4 4 0 0 1 0 7.5M19 15a5 5 0 0 1 3 4.5V21" />
              </svg>
            </div>
            <h2>No patients found</h2>
            <p>Registered patients will appear here when available.</p>
          </div>
        )}

        {patients.length > 0 && (
          <div className="doctor-patients-grid">
            {patients.map((patient) => (
              <article className="doctor-standard-card" key={patient.id}>
                <div className="doctor-card-top">
                  <div className="doctor-card-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                      strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="12" cy="8" r="4" />
                      <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                    </svg>
                  </div>
                  <span className="doctor-card-label">Patient</span>
                </div>

                <h2 className="doctor-card-title">
                  {patient.full_name}
                </h2>

                <div className="doctor-info-list">
                  <div className="doctor-info-row">
                    <span>Mobile</span>
                    <strong>{patient.mobile || "Not provided"}</strong>
                  </div>

                  <div className="doctor-info-row">
                    <span>Email</span>
                    <strong>{patient.email || "Not provided"}</strong>
                  </div>

                  <div className="doctor-info-row">
                    <span>Gender</span>
                    <strong>{patient.gender || "Not provided"}</strong>
                  </div>
                </div>

                <Link
                  to={`/doctor-patient/${patient.id}`}
                  className="doctor-primary-link"
                >
                  View Patient <span aria-hidden="true">→</span>
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}

export default DoctorPatients;
