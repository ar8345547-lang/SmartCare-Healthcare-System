import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";


function AdminDoctors() {
  const admin = JSON.parse(localStorage.getItem("admin"));
  const token = localStorage.getItem("access_token");

  const [doctors, setDoctors] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!admin || !token) {
      window.location.href = "/admin-login";
      return;
    }

    fetch("http://127.0.0.1:5000/admin-doctors", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.doctors) {
          setDoctors(data.doctors);
        } else {
          setMessage(data.message || "Unable to load doctors.");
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
    <div className="admin-doctors-page">

      {/* Navbar */}
      <nav className="admin-doctors-navbar">

        <div className="admin-doctors-logo">

          <div className="admin-doctors-logo-icon">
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
          className="admin-doctors-back"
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
      <main className="admin-doctors-container">

        {/* Header */}
        <div className="admin-doctors-header">

          <div>

            <span className="admin-doctors-badge">
              ADMINISTRATION
            </span>

            <h1>Manage Doctors</h1>

            <p>
              View all registered doctors in the SmartCare system.
            </p>

          </div>

          <div className="admin-doctor-count">
            <strong>{doctors.length}</strong>
            <span>Doctors</span>
          </div>

        </div>

        {/* Message */}
        {message && (
          <div className="admin-doctors-message">
            {message}
          </div>
        )}

        {/* Empty State */}
        {doctors.length === 0 && !message ? (

          <div className="admin-doctors-empty">

            <div className="admin-doctors-empty-icon">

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
                <path d="M16 3v4" />
                <path d="M14 5h4" />
              </svg>

            </div>

            <h3>No doctors found</h3>

            <p>
              No registered doctors are currently available.
            </p>

          </div>

        ) : (

          <div className="admin-doctors-grid">

            {doctors.map((doctor) => (

              <div
                className="admin-doctor-card"
                key={doctor.id}
              >

                {/* Card Top */}
                <div className="admin-doctor-card-top">

                  <div className="admin-doctor-avatar">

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

                  <span className="admin-doctor-id">
                    ID #{doctor.id}
                  </span>

                </div>

                <h2>{doctor.full_name}</h2>

                {/* Specialization */}
                <div className="admin-doctor-specialization">

                  <span>Specialization</span>

                  <strong>
                    {doctor.specialization || "Not provided"}
                  </strong>

                </div>

                {/* Doctor Information */}
                <div className="admin-doctor-info">

                  <div>

                    <span>Mobile</span>

                    <strong>
                      {doctor.mobile}
                    </strong>

                  </div>

                  <div>

                    <span>Email</span>

                    <strong>
                      {doctor.email || "Not provided"}
                    </strong>

                  </div>

                </div>

                {/* Status */}
                <div className="admin-doctor-status">

                  <span className="admin-doctor-status-dot"></span>

                  Registered Doctor

                </div>

              </div>

            ))}

          </div>

        )}

      </main>

    </div>
  );
}

export default AdminDoctors;