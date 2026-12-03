import { useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function PatientRegister() {
  const [formData, setFormData] = useState({
    full_name: "",
    mobile: "",
    email: "",
    date_of_birth: "",
    gender: "",
    address: "",
    password: "",
    confirm_password: "",
  });

  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirm_password) {
      setMessage("❌ Passwords do not match.");
      return;
    }

    try {
      const response = await fetch("http://127.0.0.1:5000/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          full_name: formData.full_name,
          mobile: formData.mobile,
          email: formData.email,
          date_of_birth: formData.date_of_birth,
          gender: formData.gender,
          address: formData.address,
          password: formData.password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage("✅ Patient registered successfully!");

        setFormData({
          full_name: "",
          mobile: "",
          email: "",
          date_of_birth: "",
          gender: "",
          address: "",
          password: "",
          confirm_password: "",
        });
      } else {
        setMessage("❌ " + data.message);
      }
    } catch (error) {
      console.error(error);
      setMessage("❌ Unable to connect to the backend.");
    }
  };

  return (
    <div className="patient-register-page">

      {/* LEFT VISUAL SECTION */}
      <div className="patient-register-visual">

        <Link to="/" className="patient-register-brand">
          <div className="patient-register-brand-icon">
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

        <div className="patient-register-visual-content">

          <div className="patient-register-badge">
            <span></span>
            Join SmartCare
          </div>

          <h2>
            Start Your
            <br />
            <span>Health Journey.</span>
          </h2>

          <p>
            Create your SmartCare account and get convenient
            access to healthcare services, appointments,
            medical records and intelligent health assistance.
          </p>

          <div className="patient-register-features">

            <div className="patient-register-feature">
              <div className="patient-register-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" />
                </svg>
              </div>

              <div>
                <strong>Personal Profile</strong>
                <span>Keep your healthcare information organized</span>
              </div>
            </div>

            <div className="patient-register-feature">
              <div className="patient-register-feature-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M3 21h18" />
                  <path d="M5 21V10l7-5 7 5v11" />
                  <path d="M9 21v-6h6v6" />
                </svg>
              </div>

              <div>
                <strong>Healthcare Access</strong>
                <span>Connect with doctors and healthcare services</span>
              </div>
            </div>

            <div className="patient-register-feature">
              <div className="patient-register-feature-icon">
                <svg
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
              </div>

              <div>
                <strong>Private & Secure</strong>
                <span>Your account information is protected</span>
              </div>
            </div>

          </div>
        </div>

        <div className="patient-register-footer">
          © 2026 SmartCare. All rights reserved.
        </div>

      </div>


      {/* RIGHT REGISTRATION SECTION */}
      <div className="patient-register-form-section">

        <div className="patient-register-card">

          <div className="patient-register-mobile-logo">
            <div className="patient-register-mobile-icon">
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


          <div className="patient-register-heading">
            <h1>Create Account</h1>

            <p>
              Register with SmartCare to access healthcare services
            </p>
          </div>


          <form onSubmit={handleSubmit}>

            {/* FULL NAME */}
            <div className="patient-register-form-group">

              <label>Full Name</label>

              <div className="patient-register-input-wrapper">

                <svg
                  className="patient-register-input-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M4 21a8 8 0 0 1 16 0" />
                </svg>

                <input
                  type="text"
                  name="full_name"
                  value={formData.full_name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  required
                />

              </div>
            </div>


            {/* MOBILE + EMAIL */}
            <div className="patient-register-form-row">

              <div className="patient-register-form-group">

                <label>Mobile Number</label>

                <div className="patient-register-input-wrapper">

                  <svg
                    className="patient-register-input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <rect x="6" y="2" width="12" height="20" rx="2" />
                    <line x1="10" y1="18" x2="14" y2="18" />
                  </svg>

                  <input
                    type="tel"
                    name="mobile"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="Mobile number"
                    required
                  />

                </div>
              </div>


              <div className="patient-register-form-group">

                <label>Email</label>

                <div className="patient-register-input-wrapper">

                  <svg
                    className="patient-register-input-icon"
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
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Email address"
                  />

                </div>
              </div>

            </div>


            {/* DOB + GENDER */}
            <div className="patient-register-form-row">

              <div className="patient-register-form-group">

                <label>Date of Birth</label>

                <div className="patient-register-input-wrapper">

                  <svg
                    className="patient-register-input-icon"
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

                  <input
                    type="date"
                    name="date_of_birth"
                    value={formData.date_of_birth}
                    onChange={handleChange}
                  />

                </div>
              </div>


              <div className="patient-register-form-group">

                <label>Gender</label>

                <div className="patient-register-input-wrapper">

                  <svg
                    className="patient-register-input-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="9" cy="9" r="4" />
                    <path d="M9 13v8" />
                    <path d="M5 17h8" />
                    <path d="M15 5l4-4" />
                    <path d="M17 1h2v2" />
                  </svg>

                  <select
                    name="gender"
                    value={formData.gender}
                    onChange={handleChange}
                  >
                    <option value="">Select gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>

                </div>
              </div>

            </div>


            {/* ADDRESS */}
            <div className="patient-register-form-group">

              <label>Address</label>

              <div className="patient-register-textarea-wrapper">

                <svg
                  className="patient-register-textarea-icon"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>

                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your village / town and address"
                  rows="3"
                ></textarea>

              </div>
            </div>


            {/* PASSWORD */}
            <div className="patient-register-form-group">

              <label>Password</label>

              <div className="patient-register-input-wrapper">

                <svg
                  className="patient-register-input-icon"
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
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Create a password"
                  required
                />

              </div>
            </div>


            {/* CONFIRM PASSWORD */}
            <div className="patient-register-form-group">

              <label>Confirm Password</label>

              <div className="patient-register-input-wrapper">

                <svg
                  className="patient-register-input-icon"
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
                  name="confirm_password"
                  value={formData.confirm_password}
                  onChange={handleChange}
                  placeholder="Confirm your password"
                  required
                />

              </div>
            </div>


            <button
              type="submit"
              className="patient-register-button"
            >
              <span>Create Account</span>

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
            <div
              className={
                message.includes("successfully")
                  ? "patient-register-message success"
                  : "patient-register-message"
              }
            >
              {message}
            </div>
          )}


          <div className="patient-register-login-section">

            <span>Already have an account?</span>

            <Link to="/patient-login">
              Sign In
            </Link>

          </div>


          <Link to="/" className="patient-register-back-home">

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

export default PatientRegister;