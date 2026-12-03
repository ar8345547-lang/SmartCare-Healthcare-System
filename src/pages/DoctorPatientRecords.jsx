import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function DoctorPatientRecords() {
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

  if (!doctor || !token) {
    return null;
  }

  return (
    <div className="doctor-records-page">

      {/* Navbar */}
      <nav className="doctor-records-navbar">

        <div className="doctor-records-logo">

          <div className="doctor-records-logo-icon">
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
          to="/doctor-dashboard"
          className="doctor-records-back"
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

      {/* Main */}
      <main className="doctor-records-container">

        <div className="doctor-records-header">

          <div>
            <span className="doctor-records-badge">
              PATIENT MANAGEMENT
            </span>

            <h1>Patient Records</h1>

            <p>
              View patient information, symptoms and medical records.
            </p>
          </div>

          <div className="doctor-patient-count">
            <strong>{patients.length}</strong>
            <span>Patients</span>
          </div>

        </div>

        {message && (
          <div className="doctor-records-message">
            {message}
          </div>
        )}

        {patients.length === 0 && !message ? (

          <div className="doctor-records-empty">

            <div className="doctor-records-empty-icon">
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
              There are currently no patients available.
            </p>

          </div>

        ) : (

          <div className="doctor-patients-grid">

            {patients.map((patient) => (

              <div
                className="doctor-patient-card"
                key={patient.id}
              >

                <div className="doctor-patient-card-top">

                  <div className="doctor-patient-avatar">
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

                  <span className="doctor-patient-id">
                    ID #{patient.id}
                  </span>

                </div>

                <h2>{patient.full_name}</h2>

                <div className="doctor-patient-info">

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

                <Link
                  to={`/doctor-patient/${patient.id}`}
                  className="doctor-view-record-button"
                >
                  View Patient Records

                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <line x1="5" y1="12" x2="19" y2="12" />
                    <polyline points="12 5 19 12 12 19" />
                  </svg>

                </Link>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default DoctorPatientRecords;