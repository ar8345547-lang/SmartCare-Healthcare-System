
import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function DoctorAppointments() {
  const doctor = JSON.parse(localStorage.getItem("doctor"));
  const token = localStorage.getItem("access_token");

  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!doctor || !token) {
      window.location.href = "/doctor-login";
      return;
    }

    fetch(`http://127.0.0.1:5000/doctor-appointments/${doctor.id}`, {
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
  }, []);

  const updateAppointmentStatus = async (appointmentId, status) => {
    if (!token) {
      window.location.href = "/doctor-login";
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/update-appointment-status/${appointmentId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAppointments((currentAppointments) =>
          currentAppointments.map((appointment) =>
            appointment.id === appointmentId
              ? { ...appointment, status }
              : appointment
          )
        );

        alert(data.message);
      } else {
        alert(data.message || "Unable to update appointment.");
      }
    } catch (error) {
      console.error(error);
      alert("Unable to connect to the backend.");
    }
  };

  if (!doctor || !token) {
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
              <rect x="3" y="5" width="18" height="16" rx="2" />
              <path d="M16 3v4M8 3v4M3 10h18" />
              <path d="m9 15 2 2 4-4" />
            </svg>
          </div>

          <div className="doctor-heading-text">
            <span className="doctor-page-eyebrow">
              SCHEDULE MANAGEMENT
            </span>
            <h1>Appointments</h1>
            <p>
              Review appointment requests and manage your patient schedule.
            </p>
          </div>
        </div>

        {message && (
          <div className="doctor-page-message" role="status">
            {message}
          </div>
        )}

        {!message && appointments.length === 0 && (
          <div className="doctor-page-empty">
            <div className="doctor-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
              </svg>
            </div>
            <h2>No appointments found</h2>
            <p>Your patient appointment requests will appear here.</p>
          </div>
        )}

        {appointments.length > 0 && (
          <div className="doctor-appointments-grid">
            {appointments.map((appointment) => {
              const statusClass = (appointment.status || "Pending")
                .toLowerCase()
                .replace(/\s+/g, "-");

              return (
                <article
                  className="doctor-standard-card doctor-appointment-card"
                  key={appointment.id}
                >
                  <div className="doctor-card-top">
                    <div className="doctor-card-icon" aria-hidden="true">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                        strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="5" width="18" height="16" rx="2" />
                        <path d="M16 3v4M8 3v4M3 10h18" />
                      </svg>
                    </div>

                    <span className={`doctor-status-badge ${statusClass}`}>
                      {appointment.status || "Pending"}
                    </span>
                  </div>

                  <h2 className="doctor-card-title">
                    {appointment.patient_name || "Patient"}
                  </h2>

                  <div className="doctor-info-list">
                    <div className="doctor-info-row">
                      <span>Mobile</span>
                      <strong>
                        {appointment.patient_mobile || "Not provided"}
                      </strong>
                    </div>

                    <div className="doctor-info-row">
                      <span>Date</span>
                      <strong>
                        {appointment.appointment_date || "Not provided"}
                      </strong>
                    </div>

                    <div className="doctor-info-row">
                      <span>Time</span>
                      <strong>
                        {appointment.appointment_time || "Not provided"}
                      </strong>
                    </div>

                    <div className="doctor-info-row">
                      <span>Reason</span>
                      <strong>
                        {appointment.reason || "Not provided"}
                      </strong>
                    </div>
                  </div>

                  {appointment.status === "Pending" && (
                    <div className="doctor-appointment-actions">
                      <button
                        type="button"
                        className="doctor-accept-button"
                        onClick={() =>
                          updateAppointmentStatus(appointment.id, "Accepted")
                        }
                      >
                        <span aria-hidden="true">✓</span> Accept
                      </button>

                      <button
                        type="button"
                        className="doctor-reject-button"
                        onClick={() =>
                          updateAppointmentStatus(appointment.id, "Rejected")
                        }
                      >
                        <span aria-hidden="true">✕</span> Reject
                      </button>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default DoctorAppointments;
