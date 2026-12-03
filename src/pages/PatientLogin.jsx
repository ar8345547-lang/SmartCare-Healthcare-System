import { useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function PatientLogin() {
  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:5000/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          login_value: loginValue,
          password: password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        localStorage.setItem("patient", JSON.stringify(data.patient));
        localStorage.setItem("access_token", data.access_token);

        window.location.href = "/patient-dashboard";
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Unable to connect to the backend.");
    }
  };

  return (
    <div className="patient-login-page">

      {/* LEFT HEALTHCARE SECTION */}
      <div className="patient-login-visual">

        <Link to="/" className="patient-login-brand">
          <div className="patient-brand-icon">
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
              <path d="M5 5l14 14" />
              <path d="M19 5L5 19" />
            </svg>
          </div>

          <span>SmartCare</span>
        </Link>

        <div className="patient-visual-content">

          <div className="patient-visual-badge">
            <span className="patient-badge-dot"></span>
            Smart Healthcare
          </div>

          <h2>
            Your Health.
            <br />
            <span>Our Priority.</span>
          </h2>

          <p>
            Access your healthcare services, appointments,
            medical records and AI-powered health assistance
            from one secure place.
          </p>

          <div className="patient-visual-features">

            <div className="patient-visual-feature">
              <div className="visual-feature-icon">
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
              <div>
                <strong>Personal Health</strong>
                <span>Your health information in one place</span>
              </div>
            </div>

            <div className="patient-visual-feature">
              <div className="visual-feature-icon">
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
                <strong>Easy Appointments</strong>
                <span>Connect with doctors easily</span>
              </div>
            </div>

            <div className="patient-visual-feature">
              <div className="visual-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <path d="M9 12l2 2 4-4" />
                </svg>
              </div>
              <div>
                <strong>Secure & Private</strong>
                <span>Your information stays protected</span>
              </div>
            </div>

          </div>
        </div>

        <div className="patient-login-footer">
          © 2026 SmartCare. All rights reserved.
        </div>

      </div>

      {/* RIGHT LOGIN SECTION */}
      <div className="patient-login-form-section">

        <div className="patient-login-card">

          <div className="patient-login-mobile-logo">
            <div className="patient-mobile-logo-icon">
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
                <path d="M5 5l14 14" />
                <path d="M19 5L5 19" />
              </svg>
            </div>
            <span>SmartCare</span>
          </div>

          <div className="patient-login-heading">
            <h1>Welcome Back</h1>

            <p>
              Sign in to access your SmartCare account
            </p>
          </div>

          <form onSubmit={handleLogin}>

            {/* EMAIL / MOBILE */}
            <div className="patient-form-group">

              <label>Email or Mobile Number</label>

              <div className="patient-input-wrapper">

                <svg
                  className="patient-input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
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
            <div className="patient-form-group">

              <label>Password</label>

              <div className="patient-input-wrapper">

                <svg
                  className="patient-input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <rect x="4" y="10" width="16" height="11" rx="2" />
                  <path d="M8 10V7a4 4 0 0 1 8 0v3" />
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

            <div className="patient-forgot-password">
              <a href="#forgot">
                Forgot Password?
              </a>
            </div>

            <button
              type="submit"
              className="patient-login-button"
            >
              <span>Sign In</span>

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
            <div className="patient-login-message">
              {message}
            </div>
          )}

          <div className="patient-register-section">

            <span>Don't have an account?</span>

            <Link to="/patient-register">
              Create Account
            </Link>

          </div>

          <Link to="/" className="patient-back-home">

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

export default PatientLogin;