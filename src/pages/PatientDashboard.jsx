import "../App.css";
import { Link } from "react-router-dom";
import doctorImage from "../assets/doctor-dashboard.png";

function PatientDashboard() {
  const patient = JSON.parse(localStorage.getItem("patient"));

  const patientName = patient ? patient.full_name : "Patient";

  const handleLogout = () => {
    localStorage.removeItem("patient");
    window.location.href = "/patient-login";
  };

  return (
    <div className="patient-dashboard-page">

      {/* Navbar */}
      <nav className="patient-dashboard-navbar">

        <div className="patient-dashboard-logo">
          <div className="patient-dashboard-logo-icon">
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

        <div className="patient-dashboard-nav-right">

          <div className="patient-nav-user">
            <div className="patient-nav-user-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="12" cy="7" r="4" />
              </svg>
            </div>

            <span>{patientName}</span>
          </div>

          <button
            onClick={handleLogout}
            className="patient-dashboard-logout"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M21 19V5a2 2 0 0 0-2-2h-6" />
            </svg>

            Logout
          </button>

        </div>

      </nav>

      {/* Main Content */}
      <main className="patient-dashboard-container">

        {/* Welcome Section */}
        <section className="patient-welcome-section">

          <div className="patient-welcome-text">

            <div className="patient-welcome-badge">
              PATIENT PORTAL
            </div>

            <h1>Welcome, {patientName}</h1>

            <p>
              Manage your healthcare, appointments and medical information
              from one simple place.
            </p>

          </div>

          {/* Doctor Image */}
          <div className="patient-welcome-doctor">
            <img
              src={doctorImage}
              alt="Doctor"
            />
          </div>

        </section>

        {/* Services Header */}
        <div className="patient-services-header">

          <div>
            <h2>Your Healthcare Services</h2>

            <p>
              Choose a service to continue.
            </p>
          </div>

        </div>

        {/* Services */}
        <div className="patient-dashboard-grid">

          {/* Profile */}
          <div className="patient-dashboard-card">

            <div className="patient-dashboard-card-top">

              <div className="patient-dashboard-icon">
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

              <span className="patient-card-number">
                01
              </span>

            </div>

            <h3>My Profile</h3>

            <p>
              View and manage your personal information.
            </p>

            <Link
              to="/patient-profile"
              className="patient-dashboard-card-button"
            >
              View Profile

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>

            </Link>

          </div>

          {/* Symptom Checker */}
          <div className="patient-dashboard-card">

            <div className="patient-dashboard-card-top">

              <div className="patient-dashboard-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M19 14c1.49-1.46 2-3.18 2-5a7 7 0 0 0-14 0c0 1.82.51 3.54 2 5" />
                  <path d="M9 18h6" />
                  <path d="M10 22h4" />
                  <path d="M12 2v4" />
                  <path d="M4.93 4.93l2.83 2.83" />
                  <path d="M19.07 4.93l-2.83 2.83" />
                </svg>
              </div>

              <span className="patient-card-number">
                02
              </span>

            </div>

            <h3>Check Symptoms</h3>

            <p>
              Enter your symptoms and get preliminary health guidance.
            </p>

            <Link
              to="/symptom-checker"
              className="patient-dashboard-card-button"
            >
              Check Symptoms

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>

            </Link>

          </div>

          {/* Appointments */}
          <div className="patient-dashboard-card">

            <div className="patient-dashboard-card-top">

              <div className="patient-dashboard-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect
                    x="3"
                    y="4"
                    width="18"
                    height="18"
                    rx="2"
                  />
                  <line x1="16" y1="2" x2="16" y2="6" />
                  <line x1="8" y1="2" x2="8" y2="6" />
                  <line x1="3" y1="10" x2="21" y2="10" />
                  <path d="M8 14h2" />
                  <path d="M14 14h2" />
                  <path d="M8 18h2" />
                </svg>
              </div>

              <span className="patient-card-number">
                03
              </span>

            </div>

            <h3>Appointments</h3>

            <p>
              Book and manage your doctor appointments.
            </p>

            <Link
              to="/patient-appointments"
              className="patient-dashboard-card-button"
            >
              View Appointments

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>

            </Link>

          </div>

          {/* Symptom History */}
          <div className="patient-dashboard-card">

            <div className="patient-dashboard-card-top">

              <div className="patient-dashboard-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <line x1="8" y1="13" x2="16" y2="13" />
                  <line x1="8" y1="17" x2="14" y2="17" />
                </svg>
              </div>

              <span className="patient-card-number">
                04
              </span>

            </div>

            <h3>Symptom History</h3>

            <p>
              View your previously submitted symptoms.
            </p>

            <Link
              to="/symptom-history"
              className="patient-dashboard-card-button"
            >
              View History

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>

            </Link>

          </div>

          {/* Medical Records */}
          <div className="patient-dashboard-card">

            <div className="patient-dashboard-card-top">

              <div className="patient-dashboard-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                  <polyline points="14 2 14 8 20 8" />
                  <path d="M8 13h2" />
                  <path d="M8 17h5" />
                  <path d="M14 13h2" />
                </svg>
              </div>

              <span className="patient-card-number">
                05
              </span>

            </div>

            <h3>Medical Records</h3>

            <p>
              View your doctor's diagnosis, prescription and notes.
            </p>

            <Link
              to="/patient-medical-records"
              className="patient-dashboard-card-button"
            >
              View Medical Records

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>

            </Link>

          </div>

          {/* Emergency Help */}
          <div className="patient-dashboard-card patient-emergency-card">

            <div className="patient-dashboard-card-top">

              <div className="patient-dashboard-icon patient-emergency-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M12 8v5" />
                  <circle
                    cx="12"
                    cy="16.5"
                    r=".5"
                    fill="currentColor"
                  />
                </svg>
              </div>

              <span className="patient-card-number">
                06
              </span>

            </div>

            <h3>Emergency Help</h3>

            <p>
              Quickly access emergency healthcare information.
            </p>

            <Link
              to="/emergency-help"
              className="patient-dashboard-card-button patient-emergency-button"
            >
              Get Emergency Help

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>

            </Link>

          </div>

          {/* Medicine Store */}
          <div className="patient-dashboard-card">

            <div className="patient-dashboard-card-top">

              <div className="patient-dashboard-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M10.5 3.5a4.95 4.95 0 0 1 7 7L10 18a4.95 4.95 0 0 1-7-7l7.5-7.5z" />
                  <path d="M8 8l8 8" />
                </svg>
              </div>

              <span className="patient-card-number">
                07
              </span>

            </div>

            <h3>Medicine Store</h3>

            <p>
              View prescribed medicines and order them easily.
            </p>

            <Link
              to="/medicine-store"
              className="patient-dashboard-card-button"
            >
              Open Medicine Store

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="5" y1="12" x2="19" y2="12" />
                <polyline points="12 5 19 12 12 19" />
              </svg>

            </Link>

          </div>
          <div className="patient-dashboard-card">
  <span className="patient-card-number">08</span>

  <div className="patient-dashboard-card-icon">
    💊
  </div>

  <h3>My Prescriptions</h3>

  <p>
    View prescriptions created by your doctor and check your prescribed medicines.
  </p>

  <Link
    to="/patient-prescriptions"
    className="patient-dashboard-card-button"
  >
    View Prescriptions
    <span>→</span>
  </Link>
</div>

<div className="patient-dashboard-card">
  <span className="patient-card-number">09</span>

  <div className="patient-dashboard-card-icon">
    📦
  </div>

  <h3>My Medicine Orders</h3>

  <p>
    Track your medicine orders and check their current status.
  </p>

  <Link
    to="/patient-medicine-orders"
    className="patient-dashboard-card-button"
  >
    View Orders
    <span>→</span>
  </Link>
</div>

        </div>

      </main>

    </div>
  );
}

export default PatientDashboard;