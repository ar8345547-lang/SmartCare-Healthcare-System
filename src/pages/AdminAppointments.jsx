import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function AdminAppointments() {
  const admin = JSON.parse(localStorage.getItem("admin"));
  const token = localStorage.getItem("access_token");

  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!admin || !token) {
      window.location.href = "/admin-login";
      return;
    }

    fetch("http://127.0.0.1:5000/admin-appointments", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.appointments) {
          setAppointments(data.appointments);
        } else {
          setMessage(data.message || "Unable to load appointments.");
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
    <div className="admin-appointments-page">

      {/* Navbar */}
      <nav className="admin-appointments-navbar">
        <div className="admin-appointments-logo">
          <div className="admin-appointments-logo-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M12 5v14M5 12h14" />
            </svg>
          </div>

          <span>SmartCare</span>
        </div>

        <Link
          to="/admin-dashboard"
          className="admin-appointments-back"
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

      {/* Main Content */}
      <main className="admin-appointments-container">

        {/* Header */}
        <div className="admin-appointments-header">

          <div>
            <span className="admin-appointments-label">
              ADMINISTRATION
            </span>

            <h1>Manage Appointments</h1>

            <p>
              Monitor all patient and doctor appointments
              in the SmartCare system.
            </p>
          </div>

          <div className="admin-appointments-count">
            <strong>{appointments.length}</strong>
            <span>Appointments</span>
          </div>

        </div>

        {/* Message */}
        {message && (
          <div className="admin-appointments-message">
            {message}
          </div>
        )}

        {/* Empty State */}
        {appointments.length === 0 && !message && (
          <div className="admin-appointments-empty">
            <div className="admin-appointments-empty-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <rect x="3" y="4" width="18" height="17" rx="2" />
                <path d="M16 2v4M8 2v4M3 10h18" />
              </svg>
            </div>

            <h2>No Appointments Found</h2>
            <p>
              There are currently no appointments in the system.
            </p>
          </div>
        )}

        {/* Appointment Cards */}
        {appointments.length > 0 && (
          <div className="admin-appointments-grid">

            {appointments.map((appointment) => (

              <div
                className="admin-appointment-card"
                key={appointment.id}
              >

                {/* Card Top */}
                <div className="admin-appointment-card-top">

                  <div className="admin-appointment-icon">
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
                      <path d="M8 14h2M14 14h2M8 18h2" />
                    </svg>
                  </div>

                  <div>
                    <span className="admin-appointment-id">
                      APPOINTMENT
                    </span>

                    <h2>
                      Appointment #{appointment.id}
                    </h2>
                  </div>

                  <span
                    className={`admin-appointment-status status-${(
                      appointment.status || "pending"
                    )
                      .toLowerCase()
                      .replace(/\s+/g, "-")}`}
                  >
                    {appointment.status || "Pending"}
                  </span>

                </div>

                {/* Patient / Doctor */}
                <div className="admin-appointment-people">

                  <div className="admin-appointment-person">

                    <div className="admin-person-icon">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                      >
                        <circle cx="12" cy="8" r="3.5" />
                        <path d="M5 21c0-4 3-6 7-6s7 2 7 6" />
                      </svg>
                    </div>

                    <div>
                      <span>Patient</span>
                      <strong>
                        {appointment.patient_name}
                      </strong>

                      <small>
                        {appointment.patient_mobile}
                      </small>
                    </div>

                  </div>

                  <div className="admin-appointment-person">

                    <div className="admin-person-icon doctor-icon">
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
                      <span>Doctor</span>
                      <strong>
                        Dr. {appointment.doctor_name}
                      </strong>

                      <small>
                        {appointment.specialization ||
                          "Not provided"}
                      </small>
                    </div>

                  </div>

                </div>

                {/* Appointment Details */}
                <div className="admin-appointment-details">

                  <div>
                    <span>Date</span>
                    <strong>
                      {appointment.appointment_date}
                    </strong>
                  </div>

                  <div>
                    <span>Time</span>
                    <strong>
                      {appointment.appointment_time}
                    </strong>
                  </div>

                </div>

                {/* Reason */}
                <div className="admin-appointment-reason">
                  <span>Reason for Appointment</span>

                  <p>
                    {appointment.reason ||
                      "No reason provided"}
                  </p>
                </div>

              </div>

            ))}

          </div>
        )}

      </main>
    </div>
  );
}

export default AdminAppointments;