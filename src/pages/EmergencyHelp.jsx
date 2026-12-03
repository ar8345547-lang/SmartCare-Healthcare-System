import { useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function EmergencyHelp() {
  const [locationMessage, setLocationMessage] = useState("");

  const findNearbyHospitals = () => {
    if (!navigator.geolocation) {
      setLocationMessage(
        "Location services are not supported by your browser."
      );
      return;
    }

    setLocationMessage("Getting your location...");

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const latitude = position.coords.latitude;
        const longitude = position.coords.longitude;

        const mapsUrl = `https://www.google.com/maps/search/hospitals/@${latitude},${longitude},14z`;

        window.open(mapsUrl, "_blank");

        setLocationMessage(
          "Nearby hospitals opened using your current location."
        );
      },
      () => {
        setLocationMessage(
          "Unable to access your location. Please allow location permission."
        );
      }
    );
  };

  return (
    <div className="emergency-page">

      {/* Navbar */}
      <nav className="emergency-navbar">

        <div className="emergency-logo">

          <div className="emergency-logo-icon">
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
          className="emergency-dashboard-link"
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

      <main className="emergency-container">

        {/* Emergency Header */}
        <section className="emergency-hero">

          <div className="emergency-hero-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.3 2.3 2.3 10.3a2.4 2.4 0 0 0 0 3.4l8 8a2.4 2.4 0 0 0 3.4 0l8-8a2.4 2.4 0 0 0 0-3.4l-8-8a2.4 2.4 0 0 0-3.4 0Z" />
              <line x1="12" y1="7" x2="12" y2="13" />
              <circle cx="12" cy="17" r="1" />
            </svg>

          </div>

          <div>

            <span className="emergency-badge">
              EMERGENCY ASSISTANCE
            </span>

            <h1>Emergency Help</h1>

            <p>
              Get quick access to emergency services and nearby
              healthcare facilities.
            </p>

          </div>

        </section>

        {/* Emergency Actions */}
        <section className="emergency-actions">

          {/* Ambulance */}
          <div className="emergency-action-card">

            <div className="emergency-action-icon ambulance-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 17V6a2 2 0 0 1 2-2h9l4 4h3a2 2 0 0 1 2 2v7" />
                <circle cx="7.5" cy="17.5" r="2.5" />
                <circle cx="17.5" cy="17.5" r="2.5" />
                <path d="M14 4v5h4" />
                <path d="M5 10h7" />
                <path d="M8.5 7v6" />
                <path d="M5.5 10h6" />
              </svg>
            </div>

            <div className="emergency-action-content">

              <span className="emergency-action-label">
                AMBULANCE
              </span>

              <h2>Emergency Ambulance</h2>

              <p>
                For serious medical emergencies, call ambulance
                services immediately.
              </p>

              <a
                href="tel:108"
                className="emergency-call-button"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
                </svg>

                Call 108
              </a>

            </div>

          </div>

          {/* Emergency Services */}
          <div className="emergency-action-card">

            <div className="emergency-action-icon services-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
              </svg>
            </div>

            <div className="emergency-action-content">

              <span className="emergency-action-label">
                EMERGENCY SERVICES
              </span>

              <h2>Emergency Helpline</h2>

              <p>
                Contact the national emergency number when immediate
                assistance is required.
              </p>

              <a
                href="tel:112"
                className="emergency-call-button"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.8 19.8 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L8 9.73a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 22 16.92z" />
                </svg>

                Call 112
              </a>

            </div>

          </div>

          {/* Nearby Hospitals */}
          <div className="emergency-action-card">

            <div className="emergency-action-icon hospital-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 21h18" />
                <path d="M5 21V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16" />
                <path d="M9 8h6" />
                <path d="M12 5v6" />
                <path d="M8 21v-4h8v4" />
              </svg>
            </div>

            <div className="emergency-action-content">

              <span className="emergency-action-label">
                FIND CARE
              </span>

              <h2>Nearby Hospitals</h2>

              <p>
                Find hospitals and emergency healthcare facilities
                near your current location.
              </p>

              <button
                type="button"
                className="hospital-button"
                onClick={findNearbyHospitals}
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>

                Find Nearby Hospitals
              </button>

              {locationMessage && (
                <p className="location-message">
                  {locationMessage}
                </p>
              )}

            </div>

          </div>

        </section>

        {/* Warning */}
        <section className="emergency-warning">

          <div className="emergency-warning-icon">

            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.3 2.3 2.3 10.3a2.4 2.4 0 0 0 0 3.4l8 8a2.4 2.4 0 0 0 3.4 0l8-8a2.4 2.4 0 0 0 0-3.4l-8-8a2.4 2.4 0 0 0-3.4 0Z" />
              <line x1="12" y1="7" x2="12" y2="13" />
              <circle cx="12" cy="17" r="1" />
            </svg>

          </div>

          <div>

            <h2>When to seek emergency care</h2>

            <p>
              If someone has severe breathing difficulty,
              unconsciousness, heavy bleeding, severe chest pain,
              seizures, or another life-threatening condition,
              seek emergency medical care immediately.
            </p>

          </div>

        </section>

        {/* Footer note */}
        <div className="emergency-footer-note">
          SmartCare provides emergency contact information for
          quick access to healthcare services. In a life-threatening
          situation, contact emergency services immediately.
        </div>

      </main>

    </div>
  );
}

export default EmergencyHelp;