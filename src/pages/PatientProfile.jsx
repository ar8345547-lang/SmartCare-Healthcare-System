import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function PatientProfile() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const token = localStorage.getItem("access_token");

  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!patient) {
      window.location.href = "/patient-login";
      return;
    }

    if (!token) {
      window.location.href = "/patient-login";
      return;
    }

    fetch(`http://127.0.0.1:5000/patient/${patient.id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.patient) {
          setProfile(data.patient);
        } else {
          setMessage(data.message);
        }
      })
      .catch((error) => {
        console.error(error);
        setMessage("Unable to connect to the backend.");
      });
  }, [patient, token]);

  if (!patient) {
    return null;
  }

  return (
    <div className="patient-profile-page">

      {/* Navbar */}
      <nav className="patient-profile-navbar">

        <div className="patient-profile-logo">
          <div className="patient-profile-logo-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 21C12 21 4 16.5 4 10V5.5L12 2L20 5.5V10C20 16.5 12 21 12 21Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              <path
                d="M12 7V13"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M9 10H15"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span>SmartCare</span>
        </div>

        <Link
          to="/patient-dashboard"
          className="patient-profile-back"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 12H5"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
            />
            <path
              d="M10 7L5 12L10 17"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>

          Dashboard
        </Link>

      </nav>

      {/* Main */}
      <main className="patient-profile-main">

        {/* Header */}
        <section className="patient-profile-header">

          <div className="patient-profile-avatar">
            {patient.full_name.charAt(0).toUpperCase()}
          </div>

          <div>
            <h1>My Profile</h1>
            <p>
              View your personal healthcare information
            </p>
          </div>

        </section>

        {/* Error Message */}
        {message && (
          <div className="patient-profile-message">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <circle
                cx="12"
                cy="12"
                r="9"
                stroke="currentColor"
                strokeWidth="1.8"
              />

              <path
                d="M12 8V12"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              <circle
                cx="12"
                cy="16"
                r="1"
                fill="currentColor"
              />
            </svg>

            <span>{message}</span>

          </div>
        )}

        {/* Profile */}
        {profile && (
          <section className="patient-profile-card">

            <div className="patient-profile-card-header">

              <div>
                <h2>Personal Information</h2>
                <p>
                  Your registered healthcare details
                </p>
              </div>

              <div className="patient-profile-status">
                Active Patient
              </div>

            </div>

            <div className="patient-profile-grid">

              {/* Full Name */}
              <div className="patient-profile-field">

                <div className="patient-profile-field-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="12"
                      cy="8"
                      r="3"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="M5 20C5.8 16.7 8.1 15 12 15C15.9 15 18.2 16.7 19 20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <span>Full Name</span>
                  <strong>{profile.full_name}</strong>
                </div>

              </div>

              {/* Mobile */}
              <div className="patient-profile-field">

                <div className="patient-profile-field-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="7"
                      y="3"
                      width="10"
                      height="18"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="M10 18H14"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <span>Mobile Number</span>
                  <strong>{profile.mobile}</strong>
                </div>

              </div>

              {/* Email */}
              <div className="patient-profile-field">

                <div className="patient-profile-field-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="3"
                      y="5"
                      width="18"
                      height="14"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="M4 7L12 13L20 7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div>
                  <span>Email Address</span>
                  <strong>
                    {profile.email || "Not provided"}
                  </strong>
                </div>

              </div>

              {/* Date of Birth */}
              <div className="patient-profile-field">

                <div className="patient-profile-field-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <rect
                      x="4"
                      y="5"
                      width="16"
                      height="15"
                      rx="2"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="M8 3V7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    <path
                      d="M16 3V7"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    <path
                      d="M4 10H20"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                <div>
                  <span>Date of Birth</span>
                  <strong>
                    {profile.date_of_birth || "Not provided"}
                  </strong>
                </div>

              </div>

              {/* Gender */}
              <div className="patient-profile-field">

                <div className="patient-profile-field-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <circle
                      cx="10"
                      cy="14"
                      r="4"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <path
                      d="M13 11L19 5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    <path
                      d="M15 5H19V9"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    <path
                      d="M10 10V18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />

                    <path
                      d="M6 14H14"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>

                <div>
                  <span>Gender</span>
                  <strong>
                    {profile.gender || "Not provided"}
                  </strong>
                </div>

              </div>

              {/* Address */}
              <div className="patient-profile-field patient-profile-address">

                <div className="patient-profile-field-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 21C16 17 19 14.1 19 10C19 6.13 15.87 3 12 3C8.13 3 5 6.13 5 10C5 14.1 8 17 12 21Z"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />

                    <circle
                      cx="12"
                      cy="10"
                      r="2.5"
                      stroke="currentColor"
                      strokeWidth="1.8"
                    />
                  </svg>
                </div>

                <div>
                  <span>Address</span>
                  <strong>
                    {profile.address || "Not provided"}
                  </strong>
                </div>

              </div>

            </div>

          </section>
        )}

      </main>

    </div>
  );
}

export default PatientProfile;