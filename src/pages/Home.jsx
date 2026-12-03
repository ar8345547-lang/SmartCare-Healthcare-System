import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function Home() {
  const [backendMessage, setBackendMessage] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/")
      .then((response) => response.json())
      .then((data) => {
        setBackendMessage(data.message);
      })
      .catch((error) => {
        console.error("Backend connection failed:", error);
      });
  }, []);

  return (
    <div className="home-page">

      {/* ================= NAVBAR ================= */}

      <nav className="home-navbar">

        <Link to="/" className="home-logo">
          <span className="logo-icon">
            <svg viewBox="0 0 24 24">
              <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 4 7 4c2.1 0 3.8 1.2 5 3 1.2-1.8 2.9-3 5-3 4 0 6.5 4.5 4.5 8.5C19 16.65 12 21 12 21Z" />
              <path d="M12 8v6M9 11h6" />
            </svg>
          </span>

          <span>SmartCare</span>
        </Link>

        <div className="home-nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="home-nav-buttons">

          <Link to="/patient-login">
            <button className="home-login-btn">
              Patient Login
            </button>
          </Link>

          <Link to="/doctor-login">
            <button className="home-doctor-btn">
              Doctor Login
            </button>
          </Link>

           <Link to="/admin-login">
    <button className="home-admin-btn">
      Admin Login
    </button>
  </Link>
           <Link to="/medicine-store">
  <button className="home-medicine-btn">
    Medicine Store
  </button>
</Link>

        </div>

      </nav>


      {/* ================= HERO ================= */}

      <section className="home-hero" id="home">

        <div className="hero-overlay"></div>

        <div className="hero-glass-card">

          <div className="hero-badge">
            <span className="badge-dot"></span>
            SMART DIGITAL HEALTHCARE
          </div>

          <h1>
            Healthcare that
            <span>reaches every community.</span>
          </h1>

          <p>
            SmartCare connects rural and underserved communities
            with accessible healthcare support, intelligent
            symptom assistance and digital health services.
          </p>

          <div className="home-hero-buttons">

            <Link to="/patient-login">
              <button className="hero-primary-btn">
                Get Started
                <span>→</span>
              </button>
            </Link>

            <a href="#services">
              <button className="hero-secondary-btn">
                Explore Services
              </button>
            </a>

          </div>

          <div className="hero-trust">

            <div className="trust-item">
              <strong>24/7</strong>
              <span>Digital Access</span>
            </div>

            <div className="trust-divider"></div>

            <div className="trust-item">
              <strong>AI</strong>
              <span>Health Assistance</span>
            </div>

            <div className="trust-divider"></div>

            <div className="trust-item">
              <strong>Secure</strong>
              <span>Health Records</span>
            </div>

          </div>

        </div>

      </section>


      {/* ================= BACKEND STATUS ================= */}

      {backendMessage && (
        <div className="home-backend-status">
          <span>●</span>
          {backendMessage}
        </div>
      )}


      {/* ================= ABOUT ================= */}

      <section className="home-about" id="about">

        <div className="about-content">

          <div className="section-label">
            ABOUT SMARTCARE
          </div>

          <h2>
            Making healthcare more
            <span>accessible for everyone.</span>
          </h2>

          <p>
            SmartCare is a digital healthcare management system
            designed to support rural and underserved communities.
          </p>

          <p>
            Our platform brings together patients, doctors and
            intelligent healthcare assistance in one simple system.
          </p>

          <div className="about-features">

            <div className="about-feature">
              <span className="feature-check">✓</span>
              <span>Easy digital healthcare access</span>
            </div>

            <div className="about-feature">
              <span className="feature-check">✓</span>
              <span>AI-powered preliminary assistance</span>
            </div>

            <div className="about-feature">
              <span className="feature-check">✓</span>
              <span>Secure digital health records</span>
            </div>

          </div>

          <Link to="/patient-login">
            <button className="about-btn">
              Start Your Healthcare Journey →
            </button>
          </Link>

        </div>

        <div className="about-visual">

          <div className="about-image-wrapper">
            <img
              src="/healthcare-hero.jpg"
              alt="Healthcare professionals"
            />

            <div className="about-floating-card">

              <div className="floating-icon">
                <svg viewBox="0 0 24 24">
                  <path d="M20 11a8.1 8.1 0 0 0-15.4-3M4 4v4h4" />
                  <path d="M4 13a8.1 8.1 0 0 0 15.4 3M20 20v-4h-4" />
                </svg>
              </div>

              <div>
                <strong>Smart Healthcare</strong>
                <span>Connected care for communities</span>
              </div>

            </div>

          </div>

        </div>

      </section>


      {/* ================= SERVICES ================= */}

      <section className="home-services" id="services">

        <div className="services-heading">

          <div className="section-label">
            OUR SERVICES
          </div>

          <h2>
            Healthcare designed
            <span>around you.</span>
          </h2>

          <p>
            Simple digital tools that make healthcare easier
            to access and manage.
          </p>

        </div>


        <div className="home-service-grid">


          {/* Doctor */}

          <div className="home-service-card">

            <div className="service-svg-icon">
              <svg viewBox="0 0 24 24">
                <circle cx="12" cy="7" r="3" />
                <path d="M6 21v-2a6 6 0 0 1 12 0v2" />
                <path d="M19 8v4M17 10h4" />
              </svg>
            </div>

            <h3>Doctor Consultation</h3>

            <p>
              Connect with healthcare professionals
              for consultation and guidance.
            </p>

            <span className="service-arrow">→</span>

          </div>


          {/* AI */}

          <div className="home-service-card">

            <div className="service-svg-icon">
              <svg viewBox="0 0 24 24">
                <rect x="4" y="5" width="16" height="14" rx="3" />
                <circle cx="9" cy="11" r="1" />
                <circle cx="15" cy="11" r="1" />
                <path d="M8 15c1.2 1 2.8 1 4 0s2.8-1 4 0" />
                <path d="M12 2v3M2 12h2M20 12h2" />
              </svg>
            </div>

            <h3>AI Health Assistance</h3>

            <p>
              Get preliminary health guidance based
              on your entered symptoms.
            </p>

            <span className="service-arrow">→</span>

          </div>


          {/* Appointments */}

          <div className="home-service-card">

            <div className="service-svg-icon">
              <svg viewBox="0 0 24 24">
                <rect x="3" y="5" width="18" height="16" rx="2" />
                <path d="M16 3v4M8 3v4M3 10h18" />
                <path d="M8 14h2M14 14h2M8 18h2" />
              </svg>
            </div>

            <h3>Appointments</h3>

            <p>
              Schedule and manage healthcare appointments
              easily from anywhere.
            </p>

            <span className="service-arrow">→</span>

          </div>


          {/* Records */}

          <div className="home-service-card">

            <div className="service-svg-icon">
              <svg viewBox="0 0 24 24">
                <path d="M6 3h12v18H6z" />
                <path d="M9 7h6M9 11h6M9 15h4" />
              </svg>
            </div>

            <h3>Health Records</h3>

            <p>
              Access and manage your healthcare
              records securely.
            </p>

            <span className="service-arrow">→</span>

          </div>

        </div>

      </section>


      {/* ================= FOOTER ================= */}

      <footer className="home-footer" id="contact">

        <div className="footer-brand">

          <div className="home-logo footer-logo">

            <span className="logo-icon">
              <svg viewBox="0 0 24 24">
                <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 3 4 7 4c2.1 0 3.8 1.2 5 3 1.2-1.8 2.9-3 5-3 4 0 6.5 4.5 4.5 8.5C19 16.65 12 21 12 21Z" />
                <path d="M12 8v6M9 11h6" />
              </svg>
            </span>

            SmartCare

          </div>

          <p>
            Smart Healthcare System for Rural and
            Underserved Communities.
          </p>

        </div>

        <div className="footer-bottom">

          <span>
            © 2026 SmartCare. All rights reserved.
          </span>

          <span>
            Digital healthcare for every community.
          </span>

        </div>

      </footer>

    </div>
  );
}

export default Home;