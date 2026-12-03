import { useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function AdminLogin() {
  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/admin-login",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            login_value: loginValue,
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("admin", JSON.stringify(data.admin));
        localStorage.setItem("access_token", data.access_token);

        window.location.href = "/admin-dashboard";
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Unable to connect to the backend.");
    }
  };

  return (
    <div className="admin-login-page">

      {/* LEFT SIDE */}
      <div className="admin-login-visual">

        <div className="admin-login-brand">
          <div className="admin-brand-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 2l7 4v6c0 5-3 8-7 10-4-2-7-5-7-10V6l7-4z" />
              <path d="M12 8v8" />
              <path d="M8 12h8" />
            </svg>
          </div>

          <span>SmartCare</span>
        </div>

        <div className="admin-visual-content">

          <div className="admin-visual-badge">
            SYSTEM ADMINISTRATION
          </div>

          <h2>
            Manage Healthcare.
            <br />
            <span>Empower Better Care.</span>
          </h2>

          <p>
            Securely manage patients, doctors, appointments,
            and healthcare services from one central platform.
          </p>

          <div className="admin-visual-features">

            <div className="admin-visual-feature">
              <div className="admin-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
              </div>

              <div>
                <strong>User Management</strong>
                <span>Manage patients and doctors</span>
              </div>
            </div>

            <div className="admin-visual-feature">
              <div className="admin-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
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
                <strong>Appointment Control</strong>
                <span>Monitor healthcare appointments</span>
              </div>
            </div>

            <div className="admin-visual-feature">
              <div className="admin-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <line x1="8" y1="16" x2="8" y2="11" />
                  <line x1="12" y1="16" x2="12" y2="7" />
                  <line x1="16" y1="16" x2="16" y2="13" />
                </svg>
              </div>

              <div>
                <strong>System Overview</strong>
                <span>View platform activity and data</span>
              </div>
            </div>

          </div>
        </div>

        <div className="admin-login-footer">
          © 2026 SmartCare Healthcare System
        </div>

      </div>

      {/* RIGHT SIDE */}
      <div className="admin-login-form-section">

        <div className="admin-login-card">

          <div className="admin-mobile-logo">
            <div className="admin-mobile-logo-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2l7 4v6c0 5-3 8-7 10-4-2-7-5-7-10V6l7-4z" />
                <path d="M12 8v8" />
                <path d="M8 12h8" />
              </svg>
            </div>

            <span>SmartCare</span>
          </div>

          <div className="admin-login-heading">

            <div className="admin-login-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2l7 4v6c0 5-3 8-7 10-4-2-7-5-7-10V6l7-4z" />
                <path d="M9 12l2 2 4-4" />
              </svg>
            </div>

            <h1>Admin Login</h1>

            <p>
              Access the SmartCare administration portal
            </p>

          </div>

          <form onSubmit={handleLogin}>

            {/* EMAIL / MOBILE */}
            <div className="admin-login-form-group">

              <label>Email or Mobile Number</label>

              <div className="admin-input-wrapper">

                <svg
                  className="admin-input-icon"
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

                <input
                  type="text"
                  value={loginValue}
                  onChange={(e) => setLoginValue(e.target.value)}
                  placeholder="Enter email or mobile number"
                  required
                />

              </div>

            </div>

            {/* PASSWORD */}
            <div className="admin-login-form-group">

              <label>Password</label>

              <div className="admin-input-wrapper">

                <svg
                  className="admin-input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="11" width="18" height="10" rx="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>

                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                />

              </div>

            </div>

            <div className="admin-login-security">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M12 2l7 4v6c0 5-3 8-7 10-4-2-7-5-7-10V6l7-4z" />
                <path d="M9 12l2 2 4-4" />
              </svg>

              <span>Secure administrator access</span>
            </div>

            <button
              type="submit"
              className="admin-login-button"
            >
              Login to Admin Portal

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
            </button>

          </form>

          {message && (
            <div className="admin-login-message">
              {message}
            </div>
          )}

          <Link
            to="/"
            className="admin-back-home"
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

            Back to Home
          </Link>

        </div>

      </div>

    </div>
  );
}

export default AdminLogin;