import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function BookAppointment() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const token = localStorage.getItem("access_token");

  const [doctors, setDoctors] = useState([]);
  const [doctorId, setDoctorId] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [reason, setReason] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!patient || !token) {
      window.location.href = "/patient-login";
      return;
    }

    fetch("http://127.0.0.1:5000/doctors", {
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

  const handleBooking = async (e) => {
    e.preventDefault();

    if (!patient || !token) {
      window.location.href = "/patient-login";
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/book-appointment",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            doctor_id: doctorId,
            appointment_date: date,
            appointment_time: time,
            reason: reason,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);

        setDoctorId("");
        setDate("");
        setTime("");
        setReason("");
      } else {
        setMessage(data.message || "Unable to book appointment.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the backend.");
    }
  };

  if (!patient) {
    return null;
  }

  return (
    <div className="book-appointment-page">

      {/* Navbar */}
      <nav className="book-appointment-navbar">

        <div className="book-appointment-logo">

          <div className="book-appointment-logo-icon">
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
          className="book-dashboard-link"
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
      <main className="book-appointment-container">

        {/* Left information section */}
        <section className="book-appointment-intro">

          <span className="book-appointment-badge">
            APPOINTMENT
          </span>

          <h1>
            Book Your
            <br />
            <span>Doctor Appointment</span>
          </h1>

          <p>
            Schedule a consultation with a qualified doctor
            at a time that works for you.
          </p>

          <div className="booking-info-list">

            <div className="booking-info-item">

              <div className="booking-info-icon">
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
                <strong>Choose a Doctor</strong>
                <p>Select from our available doctors.</p>
              </div>

            </div>

            <div className="booking-info-item">

              <div className="booking-info-icon">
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

              <div>
                <strong>Select Date & Time</strong>
                <p>Choose a convenient appointment slot.</p>
              </div>

            </div>

            <div className="booking-info-item">

              <div className="booking-info-icon">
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

              <div>
                <strong>Add Your Reason</strong>
                <p>Briefly tell us why you need consultation.</p>
              </div>

            </div>

          </div>

        </section>

        {/* Booking form */}
        <section className="book-appointment-card">

          <div className="book-form-header">

            <div className="book-form-icon">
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

            <div>
              <h2>Schedule Appointment</h2>
              <p>Fill in the details below.</p>
            </div>

          </div>

          <form onSubmit={handleBooking}>

            {/* Doctor */}
            <div className="book-form-group">

              <label>Select Doctor</label>

              <div className="book-input-wrapper">

                <svg
                  className="book-input-icon"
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

                <select
                  value={doctorId}
                  onChange={(e) => setDoctorId(e.target.value)}
                  required
                >
                  <option value="">Choose a doctor</option>

                  {doctors.map((doctor) => (
                    <option key={doctor.id} value={doctor.id}>
                      {doctor.full_name} - {doctor.specialization}
                    </option>
                  ))}
                </select>

              </div>

            </div>

            {/* Date and Time */}
            <div className="book-form-row">

              <div className="book-form-group">

                <label>Appointment Date</label>

                <div className="book-input-wrapper">

                  <svg
                    className="book-input-icon"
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

                  <input
                    type="date"
                    value={date}
                    min={new Date().toISOString().split("T")[0]}
                    onChange={(e) => setDate(e.target.value)}
                    required
                  />

                </div>

              </div>

              <div className="book-form-group">

                <label>Appointment Time</label>

                <div className="book-input-wrapper">

                  <svg
                    className="book-input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <polyline points="12 7 12 12 15 15" />
                  </svg>

                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    required
                  >
                    <option value="">Select time</option>

                    <option value="09:00">9:00 AM</option>
                    <option value="09:30">9:30 AM</option>
                    <option value="10:00">10:00 AM</option>
                    <option value="10:30">10:30 AM</option>
                    <option value="11:00">11:00 AM</option>
                    <option value="11:30">11:30 AM</option>
                    <option value="12:00">12:00 PM</option>
                    <option value="12:30">12:30 PM</option>
                    <option value="13:00">1:00 PM</option>
                    <option value="13:30">1:30 PM</option>
                    <option value="14:00">2:00 PM</option>
                    <option value="14:30">2:30 PM</option>
                    <option value="15:00">3:00 PM</option>
                    <option value="15:30">3:30 PM</option>
                    <option value="16:00">4:00 PM</option>
                    <option value="16:30">4:30 PM</option>
                    <option value="17:00">5:00 PM</option>
                    <option value="17:30">5:30 PM</option>
                    <option value="18:00">6:00 PM</option>
                    <option value="18:30">6:30 PM</option>
                    <option value="19:00">7:00 PM</option>
                    <option value="19:30">7:30 PM</option>
                    <option value="20:00">8:00 PM</option>
                  </select>

                </div>

              </div>

            </div>

            {/* Reason */}
            <div className="book-form-group">

              <label>Reason for Appointment</label>

              <div className="book-textarea-wrapper">

                <svg
                  className="book-textarea-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4z" />
                </svg>

                <textarea
                  value={reason}
                  onChange={(e) => setReason(e.target.value)}
                  placeholder="Briefly describe the reason for your appointment..."
                  rows="4"
                />

              </div>

            </div>

            {/* Submit */}
            <button
              type="submit"
              className="book-appointment-submit"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 2L11 13" />
                <polygon points="22 2 15 22 11 13 2 9 22 2" />
              </svg>

              Book Appointment
            </button>

          </form>

          {message && (
            <div
              className={`book-appointment-message ${
                message.toLowerCase().includes("unable") ||
                message.toLowerCase().includes("error") ||
                message.toLowerCase().includes("already")
                  ? "book-message-error"
                  : "book-message-success"
              }`}
            >
              {message}
            </div>
          )}

        </section>

      </main>

    </div>
  );
}

export default BookAppointment;