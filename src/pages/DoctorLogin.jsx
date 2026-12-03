import { useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function DoctorLogin() {
  const [loginValue, setLoginValue] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:5000/doctor-login", {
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
        localStorage.setItem("doctor", JSON.stringify(data.doctor));
        localStorage.setItem("access_token", data.access_token);

        window.location.href = "/doctor-dashboard";
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Unable to connect to the backend.");
    }
  };

  return (
    <div className="doctor-login-page">

      {/* LEFT VISUAL SECTION */}
      <div className="doctor-login-visual">

        <Link to="/" className="doctor-login-brand">

          <div className="doctor-brand-icon">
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


        <div className="doctor-visual-content">

          <div className="doctor-visual-badge">
            <span></span>
            Healthcare Professionals
          </div>

          <h2>
            Empowering
            <br />
            <span>Better Care.</span>
          </h2>

          <p>
            Manage your appointments, access patient information,
            maintain medical records and provide better healthcare
            through one secure platform.
          </p>


          <div className="doctor-visual-features">

            <div className="doctor-visual-feature">

              <div className="doctor-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="7" r="4" />
                  <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
                </svg>
              </div>

              <div>
                <strong>Patient Management</strong>
                <span>Access patient information securely</span>
              </div>

            </div>


            <div className="doctor-visual-feature">

              <div className="doctor-feature-icon">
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
                <strong>Appointments</strong>
                <span>Manage your consultation schedule</span>
              </div>

            </div>


            <div className="doctor-visual-feature">

              <div className="doctor-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M4 4h16v16H4z" />
                  <path d="M8 8h8" />
                  <path d="M8 12h8" />
                  <path d="M8 16h5" />
                </svg>
              </div>

              <div>
                <strong>Medical Records</strong>
                <span>Maintain patient healthcare records</span>
              </div>

            </div>

          </div>

        </div>


        <div className="doctor-login-footer">
          © 2026 SmartCare. All rights reserved.
        </div>

      </div>


      {/* RIGHT LOGIN SECTION */}
      <div className="doctor-login-form-section">

        <div className="doctor-login-card">


          <div className="doctor-mobile-logo">

            <div className="doctor-mobile-logo-icon">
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


          <div className="doctor-login-heading">

            <div className="doctor-login-icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="7" r="4" />
                <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
                <path d="M19 7h3" />
                <path d="M20.5 5.5v3" />
              </svg>

            </div>

            <div>
              <h1>Doctor Login</h1>

              <p>
                Sign in to access your SmartCare doctor account
              </p>
            </div>

          </div>


          <form onSubmit={handleLogin}>


            {/* EMAIL / MOBILE */}

            <div className="doctor-form-group">

              <label>Email or Mobile Number</label>

              <div className="doctor-input-wrapper">

                <svg
                  className="doctor-input-icon"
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

            <div className="doctor-form-group">

              <label>Password</label>

              <div className="doctor-input-wrapper">

                <svg
                  className="doctor-input-icon"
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


            <div className="doctor-forgot-password">
              <a href="#forgot">
                Forgot Password?
              </a>
            </div>


            <button
              type="submit"
              className="doctor-login-button"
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
            <div className="doctor-login-message">
              {message}
            </div>
          )}


          <Link to="/" className="doctor-back-home">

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

export default DoctorLogin;