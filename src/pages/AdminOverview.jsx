import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function AdminOverview() {
  const admin = JSON.parse(localStorage.getItem("admin"));
  const token = localStorage.getItem("access_token");

  const [overview, setOverview] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!admin || !token) {
      window.location.href = "/admin-login";
      return;
    }

    fetch("http://127.0.0.1:5000/admin-overview", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.total_patients !== undefined) {
          setOverview(data);
        } else {
          setMessage(
            data.message || "Unable to load system statistics."
          );
        }
      })
      .catch(() => {
        setMessage("Unable to connect to the backend.");
      });
  }, [admin, token]);

  if (!admin || !token) {
    return null;
  }

  return (
    <div className="admin-overview-page">

      {/* Navbar */}
      <nav className="admin-overview-navbar">

        <div className="admin-overview-logo">

          <div className="admin-overview-logo-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14" />
              <path d="M5 12h14" />
            </svg>
          </div>

          <span>SmartCare</span>

        </div>

        <Link
          to="/admin-dashboard"
          className="admin-overview-back"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>

          Dashboard
        </Link>

      </nav>

      {/* Main */}
      <main className="admin-overview-container">

        {/* Header */}
        <div className="admin-overview-header">

          <div>
            <span className="admin-overview-label">
              ADMINISTRATION
            </span>

            <h1>System Overview</h1>

            <p>
              View the overall statistics of the SmartCare
              healthcare system.
            </p>
          </div>

          <div className="admin-overview-icon-large">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M4 19V5" />
              <path d="M4 19h17" />
              <path d="M7 16l4-5 3 2 5-7" />
            </svg>
          </div>

        </div>

        {/* Error */}
        {message && (
          <div className="admin-overview-message">
            {message}
          </div>
        )}

        {/* Loading */}
        {!overview && !message && (
          <div className="admin-overview-loading">
            Loading system statistics...
          </div>
        )}

        {overview && (
          <>
            {/* Main Statistics */}
            <section className="admin-overview-section">

              <div className="admin-overview-section-title">
                <h2>System Statistics</h2>
                <span>Live Data</span>
              </div>

              <div className="admin-overview-stats-grid">

                {/* Patients */}
                <div className="admin-overview-stat-card">

                  <div className="admin-overview-stat-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <circle cx="9" cy="8" r="3" />
                      <circle cx="17" cy="9" r="2.5" />
                      <path d="M3 20c0-4 2.5-6 6-6s6 2 6 6" />
                      <path d="M14 15c3 0 5 1.7 5 5" />
                    </svg>
                  </div>

                  <div>
                    <strong>{overview.total_patients}</strong>
                    <span>Total Patients</span>
                  </div>

                </div>

                {/* Doctors */}
                <div className="admin-overview-stat-card">

                  <div className="admin-overview-stat-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M8 3v5" />
                      <path d="M5 5.5h6" />
                      <path d="M17 13a5 5 0 1 1-10 0" />
                      <path d="M12 18v3" />
                      <path d="M9 21h6" />
                    </svg>
                  </div>

                  <div>
                    <strong>{overview.total_doctors}</strong>
                    <span>Total Doctors</span>
                  </div>

                </div>

                {/* Appointments */}
                <div className="admin-overview-stat-card">

                  <div className="admin-overview-stat-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <rect
                        x="3"
                        y="4"
                        width="18"
                        height="17"
                        rx="2"
                      />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                  </div>

                  <div>
                    <strong>{overview.total_appointments}</strong>
                    <span>Total Appointments</span>
                  </div>

                </div>

                {/* Medical Records */}
                <div className="admin-overview-stat-card">

                  <div className="admin-overview-stat-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <path d="M6 3h9l3 3v15H6z" />
                      <path d="M15 3v4h4" />
                      <path d="M9 12h6M9 16h6" />
                    </svg>
                  </div>

                  <div>
                    <strong>
                      {overview.total_medical_records}
                    </strong>

                    <span>Total Medical Records</span>
                  </div>

                </div>

              </div>

            </section>

            {/* Appointment Status */}
            <section className="admin-overview-section">

              <div className="admin-overview-section-title">
                <h2>Appointment Status</h2>
                <span>Current Overview</span>
              </div>

              <div className="admin-overview-status-grid">

                {/* Pending */}
                <div className="admin-overview-status-card pending">

                  <div className="admin-overview-status-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="M12 7v5l3 2" />
                    </svg>
                  </div>

                  <div>
                    <strong>
                      {overview.pending_appointments}
                    </strong>

                    <span>Pending Appointments</span>
                  </div>

                </div>

                {/* Accepted */}
                <div className="admin-overview-status-card accepted">

                  <div className="admin-overview-status-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="m8 12 3 3 5-6" />
                    </svg>
                  </div>

                  <div>
                    <strong>
                      {overview.accepted_appointments}
                    </strong>

                    <span>Accepted Appointments</span>
                  </div>

                </div>

                {/* Rejected */}
                <div className="admin-overview-status-card rejected">

                  <div className="admin-overview-status-icon">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <circle cx="12" cy="12" r="9" />
                      <path d="m9 9 6 6M15 9l-6 6" />
                    </svg>
                  </div>

                  <div>
                    <strong>
                      {overview.rejected_appointments}
                    </strong>

                    <span>Rejected Appointments</span>
                  </div>

                </div>

              </div>

            </section>
          </>
        )}

      </main>
    </div>
  );
}

export default AdminOverview;