import { useEffect, useState } from "react";
import "../App.css";
import { Link, useNavigate } from "react-router-dom";

function PatientAppointments() {
  const navigate = useNavigate();

  const patient = JSON.parse(localStorage.getItem("patient"));
  const token = localStorage.getItem("access_token");

  const [appointments, setAppointments] = useState([]);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState(null);

  useEffect(() => {
    if (!patient || !token) {
      navigate("/patient-login");
      return;
    }

    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      const response = await fetch(
        `http://127.0.0.1:5000/patient-appointments/${patient.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setAppointments(data.appointments || []);
      } else {
        setMessage(data.message || "Unable to load appointments.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (appointmentId) => {
    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this appointment?"
    );

    if (!confirmCancel) {
      return;
    }

    setCancellingId(appointmentId);
    setMessage("");

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/cancel-appointment/${appointmentId}`,
        {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage("Appointment cancelled successfully.");
        fetchAppointments();
      } else {
        setMessage(data.message || "Unable to cancel appointment.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the backend.");
    } finally {
      setCancellingId(null);
    }
  };

  const getStatusClass = (status) => {
    if (status === "Accepted") {
      return "appointment-status accepted";
    }

    if (status === "Rejected") {
      return "appointment-status rejected";
    }

    if (status === "Cancelled") {
      return "appointment-status cancelled";
    }

    return "appointment-status pending";
  };

  return (
    <div className="patient-appointments-page">

      {/* Navbar */}
      <nav className="patient-appointments-navbar">

        <div className="patient-appointments-logo">
          <div className="patient-appointments-logo-icon">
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

        <button
          className="patient-appointments-back"
          onClick={() => navigate("/patient-dashboard")}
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
        </button>

      </nav>

      {/* Main */}
      <main className="patient-appointments-container">

        <div className="patient-appointments-header">

          <div>
            <span className="patient-appointments-badge">
              APPOINTMENTS
            </span>

            <h1>My Appointments</h1>

            <p>
              View and manage your doctor appointments.
            </p>
          </div>

          <Link
            to="/book-appointment"
            className="patient-book-appointment-button"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>

            Book Appointment
          </Link>

        </div>

        {message && (
          <div className="patient-appointment-message">
            {message}
          </div>
        )}

        {loading ? (
          <div className="patient-appointments-empty">
            <h3>Loading appointments...</h3>
            <p>Please wait.</p>
          </div>
        ) : appointments.length === 0 ? (

          <div className="patient-appointments-empty">

            <div className="patient-empty-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>

            <h3>No appointments found</h3>

            <p>
              You have not booked any doctor appointments yet.
            </p>

            <Link
              to="/book-appointment"
              className="patient-empty-book-button"
            >
              Book Your First Appointment
            </Link>

          </div>

        ) : (

          <div className="patient-appointments-list">

            {appointments.map((appointment) => (

              <div
                className="patient-appointment-card"
                key={appointment.id}
              >

                <div className="patient-appointment-card-header">

                  <div className="patient-doctor-info">

                    <div className="patient-doctor-icon">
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
                      <h3>
                        Dr. {appointment.doctor_name}
                      </h3>

                      <p>
                        {appointment.specialization}
                      </p>
                    </div>

                  </div>

                  <span className={getStatusClass(appointment.status)}>
                    {appointment.status}
                  </span>

                </div>

                <div className="patient-appointment-details">

                  <div className="appointment-detail">

                    <span className="appointment-detail-label">
                      Date
                    </span>

                    <strong>
                      {appointment.appointment_date}
                    </strong>

                  </div>

                  <div className="appointment-detail">

                    <span className="appointment-detail-label">
                      Time
                    </span>

                    <strong>
                      {appointment.appointment_time}
                    </strong>

                  </div>

                  <div className="appointment-detail">

                    <span className="appointment-detail-label">
                      Reason
                    </span>

                    <strong>
                      {appointment.reason || "Not specified"}
                    </strong>

                  </div>

                </div>

                {appointment.status !== "Cancelled" &&
                  appointment.status !== "Rejected" && (

                    <div className="patient-appointment-actions">

                      <button
                        className="patient-cancel-appointment-button"
                        onClick={() =>
                          handleCancel(appointment.id)
                        }
                        disabled={cancellingId === appointment.id}
                      >
                        {cancellingId === appointment.id
                          ? "Cancelling..."
                          : "Cancel Appointment"}
                      </button>

                    </div>

                  )}

              </div>

            ))}

          </div>

        )}

      </main>
    </div>
  );
}

export default PatientAppointments;