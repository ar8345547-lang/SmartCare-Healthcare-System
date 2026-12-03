
import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function DoctorProfile() {
  const doctor = JSON.parse(localStorage.getItem("doctor"));
  const token = localStorage.getItem("access_token");

  const [profile, setProfile] = useState(null);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!doctor || !token) {
      window.location.href = "/doctor-login";
      return;
    }

    fetch(`http://127.0.0.1:5000/doctor/${doctor.id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.doctor) {
          setProfile(data.doctor);
        } else {
          setMessage(data.message || "Unable to load doctor profile.");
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
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              <path d="m16 5 1.5 1.5L20 4" />
            </svg>
          </div>

          <div className="doctor-heading-text">
            <span className="doctor-page-eyebrow">
              DOCTOR ACCOUNT
            </span>
            <h1>My Profile</h1>
            <p>
              View your professional details and contact information.
            </p>
          </div>
        </div>

        {message && (
          <div className="doctor-page-message" role="status">
            {message}
          </div>
        )}

        {!profile && !message && (
          <div className="doctor-page-empty">
            <div className="doctor-empty-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>
            </div>
            <h2>Loading profile...</h2>
            <p>Please wait while your information is retrieved.</p>
          </div>
        )}

        {profile && (
          <section className="doctor-profile-panel">
            <div className="doctor-profile-header">
              <div className="doctor-profile-avatar" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                  strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="7" r="4" />
                  <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                  <path d="M12 13v4M10 15h4" />
                </svg>
              </div>

              <div className="doctor-profile-intro">
                <span className="doctor-page-eyebrow">
                  DOCTOR PROFILE
                </span>
                <h2>{profile.full_name}</h2>
                <p>
                  {profile.specialization || "Specialization not provided"}
                </p>
              </div>
            </div>

            <div className="doctor-profile-divider" />

            <div className="doctor-profile-details">
              <div className="doctor-profile-detail">
                <span className="doctor-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="8" r="4" />
                    <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
                  </svg>
                </span>
                <div>
                  <span className="doctor-detail-label">Full Name</span>
                  <strong>{profile.full_name || "Not provided"}</strong>
                </div>
              </div>

              <div className="doctor-profile-detail">
                <span className="doctor-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 11.2 19a19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.7L7.1 10a16 16 0 0 0 6 6l1.6-1.9a2 2 0 0 1 1.7-.6l3 .5a2 2 0 0 1 1.6 1.9Z" />
                  </svg>
                </span>
                <div>
                  <span className="doctor-detail-label">Mobile</span>
                  <strong>{profile.mobile || "Not provided"}</strong>
                </div>
              </div>

              <div className="doctor-profile-detail">
                <span className="doctor-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="5" width="18" height="14" rx="2" />
                    <path d="m3 7 9 6 9-6" />
                  </svg>
                </span>
                <div>
                  <span className="doctor-detail-label">Email Address</span>
                  <strong>{profile.email || "Not provided"}</strong>
                </div>
              </div>

              <div className="doctor-profile-detail">
                <span className="doctor-detail-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor"
                    strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
                    <path d="M12 8v8M8 12h8" />
                  </svg>
                </span>
                <div>
                  <span className="doctor-detail-label">Specialization</span>
                  <strong>
                    {profile.specialization || "Not provided"}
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

export default DoctorProfile;
