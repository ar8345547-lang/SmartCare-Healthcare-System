import "../App.css";
import { Link } from "react-router-dom";
import adminDashboardImage from "../assets/admin-dashboard.png";

function AdminDashboard() {
  const admin = JSON.parse(localStorage.getItem("admin"));

  const handleLogout = () => {
    localStorage.removeItem("admin");
    localStorage.removeItem("access_token");
    window.location.href = "/admin-login";
  };

  if (!admin) {
    window.location.href = "/admin-login";
    return null;
  }

  return (
    <div className="admin-dashboard-page">

      {/* Background Decorations */}
      <div className="admin-bg-circle admin-bg-circle-one"></div>
      <div className="admin-bg-circle admin-bg-circle-two"></div>

      {/* Navbar */}
      <nav className="admin-dashboard-navbar">

        <div className="admin-dashboard-brand">

          <div className="admin-brand-icon">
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

        <div className="admin-navbar-right">

          <div className="admin-user-info">
            <span>Administrator</span>
            <strong>{admin.full_name}</strong>
          </div>

          <button
            onClick={handleLogout}
            className="admin-logout-button"
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M10 17l5-5-5-5" />
              <path d="M15 12H3" />
              <path d="M21 3v18" />
            </svg>

            Logout
          </button>

        </div>

      </nav>

      {/* Main Content */}
      <main className="admin-dashboard-main">

        {/* Hero Section */}
        <section className="admin-dashboard-hero">

          {/* Left Content */}
          <div className="admin-dashboard-hero-content">

            <span className="admin-system-label">
              SYSTEM ADMINISTRATION
            </span>

            <h1>
              Manage
              <br />
              Healthcare.
            </h1>

            <h2>
              Empower Better
              <br />
              Care.
            </h2>

            <p>
              Securely manage patients, doctors, appointments,
              and healthcare services from one central platform.
            </p>

          </div>

          {/* Right Healthcare Image */}
          <div className="admin-dashboard-image-container">

            <div className="admin-dashboard-image-glow"></div>

            <img
              src={adminDashboardImage}
              alt="SmartCare healthcare management"
              className="admin-dashboard-image"
            />

            <div className="admin-image-overlay"></div>

          </div>

        </section>

        {/* Control Center */}
        <section className="admin-services-section">

          <div className="admin-services-header">

            <div>
              <span>SMARTCARE ADMIN</span>

              <h2>
                Control Center
              </h2>
            </div>

            <p>
              Manage and monitor the healthcare platform.
            </p>

          </div>

          {/* Service Cards */}
          <div className="admin-services-grid">

            {/* Manage Patients */}
            <Link
              to="/admin-patients"
              className="admin-service-card"
            >

              <div className="admin-service-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="9" cy="8" r="3" />
                  <circle cx="17" cy="9" r="2.5" />

                  <path
                    d="M3 20c0-4 2.5-6 6-6s6 2 6 6"
                  />

                  <path
                    d="M14 15c3 0 5 1.7 5 5"
                  />
                </svg>

              </div>

              <div className="admin-service-text">

                <h3>
                  Manage Patients
                </h3>

                <p>
                  View and manage registered patients.
                </p>

              </div>

              <div className="admin-service-arrow">
                →
              </div>

            </Link>


            {/* Manage Doctors */}
            <Link
              to="/admin-doctors"
              className="admin-service-card"
            >

              <div className="admin-service-icon">

                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M8 3v5" />
                  <path d="M5 5.5h6" />

                  <path
                    d="M17 13a5 5 0 1 1-10 0"
                  />

                  <path d="M12 18v3" />
                  <path d="M9 21h6" />
                </svg>

              </div>

              <div className="admin-service-text">

                <h3>
                  Manage Doctors
                </h3>

                <p>
                  View and manage registered doctors.
                </p>

              </div>

              <div className="admin-service-arrow">
                →
              </div>

            </Link>


            {/* Appointment Control */}
            <Link
              to="/admin-appointments"
              className="admin-service-card"
            >

              <div className="admin-service-icon">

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

                  <path d="M16 2v4" />
                  <path d="M8 2v4" />
                  <path d="M3 10h18" />

                  <path d="M8 14h2" />
                  <path d="M14 14h2" />
                  <path d="M8 18h2" />
                </svg>

              </div>

              <div className="admin-service-text">

                <h3>
                  Appointment Control
                </h3>

                <p>
                  Monitor patient and doctor appointments.
                </p>

              </div>

              <div className="admin-service-arrow">
                →
              </div>

            </Link>


            {/* System Overview */}
            <Link
              to="/admin-overview"
              className="admin-service-card"
            >

              <div className="admin-service-icon">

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

              <div className="admin-service-text">

                <h3>
                  System Overview
                </h3>

                <p>
                  View platform activity and statistics.
                </p>

              </div>

              <div className="admin-service-arrow">
                →
              </div>

            </Link>


            {/* Manage Medicines */}
            <Link
              to="/admin-medicines"
              className="admin-service-card"
            >

              <div className="admin-service-icon">

                <span className="admin-medicine-card-emoji">
                  💊
                </span>

              </div>

              <div className="admin-service-text">

                <h3>
                  Manage Medicines
                </h3>

                <p>
                  Add, update and manage medicines available
                  in the SmartCare medical store.
                </p>

              </div>

              <div className="admin-service-arrow">
                →
              </div>

            </Link>

          </div>

        </section>

      </main>

    </div>
  );
}

export default AdminDashboard;