import "../App.css";
import { Link } from "react-router-dom";

function DoctorDashboard() {
  const doctor = JSON.parse(localStorage.getItem("doctor"));

  const handleLogout = () => {
    localStorage.removeItem("doctor");
    window.location.href = "/doctor-login";
  };

  if (!doctor) {
    window.location.href = "/doctor-login";
    return null;
  }

  return (
    <div className="doctor-dashboard-page">

      {/* Navbar */}
      <nav className="doctor-dashboard-navbar">

        <div className="doctor-dashboard-logo">
          <div className="doctor-dashboard-logo-icon">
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

        <div className="doctor-dashboard-nav-right">

          <div className="doctor-dashboard-user">
            <div className="doctor-dashboard-user-avatar">
              {doctor.full_name.charAt(0).toUpperCase()}
            </div>

            <div className="doctor-dashboard-user-info">
              <strong>{doctor.full_name}</strong>
              <span>Doctor</span>
            </div>
          </div>

          <button
            onClick={handleLogout}
            className="doctor-dashboard-logout"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10 17L15 12L10 7"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M15 12H3"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <path
                d="M21 19V5C21 3.9 20.1 3 19 3H13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            Logout
          </button>

        </div>

      </nav>

      {/* Main */}
      <main className="doctor-dashboard-main">

        {/* Welcome Section */}
        <section className="doctor-dashboard-welcome">

          <div className="doctor-dashboard-welcome-content">

            <div className="doctor-dashboard-welcome-badge">
              Doctor Portal
            </div>

            <h1>
              Welcome, {doctor.full_name}
            </h1>

            <p>
              Manage your patients, appointments, and healthcare records
              from one place.
            </p>

          </div>

          <div className="doctor-dashboard-welcome-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 21C12 21 4 16.5 4 10V5.5L12 2L20 5.5V10C20 16.5 12 21 12 21Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />

              <path
                d="M12 7V13"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              <path
                d="M9 10H15"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

        </section>

        {/* Section Title */}
        <div className="doctor-dashboard-section-header">
          <div>
            <h2>Doctor Services</h2>
            <p>Access your healthcare management tools.</p>
          </div>
        </div>

        {/* Service Cards */}
        <section className="doctor-dashboard-grid">

          {/* My Patients */}
          <div className="doctor-dashboard-card">

            <div className="doctor-dashboard-card-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="9"
                  cy="8"
                  r="3"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />

                <path
                  d="M3 20C3.8 16.7 5.8 15 9 15C12.2 15 14.2 16.7 15 20"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M16 11C18.2 11 20 12.8 20 15"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M16 5C17.7 5 19 6.3 19 8"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3>My Patients</h3>

            <p>
              View and manage patients assigned to you.
            </p>

            <Link
              to="/doctor-patients"
              className="doctor-dashboard-card-button"
            >
              View Patients

              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  d="M14 7L19 12L14 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

          </div>

          {/* Appointments */}
          <div className="doctor-dashboard-card">

            <div className="doctor-dashboard-card-icon">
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

                <path
                  d="M8 14H10"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M14 14H16"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3>Appointments</h3>

            <p>
              View and manage your scheduled patient appointments.
            </p>

            <Link
              to="/doctor-appointments"
              className="doctor-dashboard-card-button"
            >
              View Appointments

              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  d="M14 7L19 12L14 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

          </div>

          {/* Patient Records */}
          <div className="doctor-dashboard-card">

            <div className="doctor-dashboard-card-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M7 3H17C18.1 3 19 3.9 19 5V19C19 20.1 18.1 21 17 21H7C5.9 21 5 20.1 5 19V5C5 3.9 5.9 3 7 3Z"
                  stroke="currentColor"
                  strokeWidth="1.8"
                />

                <path
                  d="M8.5 8H15.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M8.5 12H15.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />

                <path
                  d="M8.5 16H13"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h3>Patient Records</h3>

            <p>
              Review patient symptoms and healthcare history.
            </p>

            <Link
              to="/doctor-patient-records"
              className="doctor-dashboard-card-button"
            >
              View Records

              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  d="M14 7L19 12L14 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

          </div>

          {/* My Profile */}
          <div className="doctor-dashboard-card">

            <div className="doctor-dashboard-card-icon">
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

            <h3>My Profile</h3>

            <p>
              View your professional doctor information.
            </p>

            <Link
              to="/doctor-profile"
              className="doctor-dashboard-card-button"
            >
              View Profile

              <svg
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M5 12H19"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />

                <path
                  d="M14 7L19 12L14 17"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

          </div>

        </section>

      </main>

    </div>
  );
}

export default DoctorDashboard;