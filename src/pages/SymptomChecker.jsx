import { useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function SymptomChecker() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const token = localStorage.getItem("access_token");

  const [symptoms, setSymptoms] = useState("");
  const [duration, setDuration] = useState("");
  const [severity, setSeverity] = useState("");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!patient || !token) {
      window.location.href = "/patient-login";
      return;
    }

    setLoading(true);
    setResult(null);
    setErrorMessage("");

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/check-symptoms",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            symptoms: symptoms,
            duration: duration,
            severity: severity,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setResult({
          possible_condition: data.possible_condition,
          advice: data.advice,
          note: data.note,
        });
      } else {
        setErrorMessage(data.message || "Unable to check symptoms.");
      }
    } catch (error) {
      console.error(error);
      setErrorMessage("Unable to connect to the backend.");
    } finally {
      setLoading(false);
    }
  };

  if (!patient || !token) {
    return null;
  }

  return (
    <div className="symptom-checker-page">

      {/* Navbar */}
      <nav className="symptom-checker-navbar">

        <div className="symptom-checker-brand">

          <div className="symptom-checker-brand-icon">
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

        <Link
          to="/patient-dashboard"
          className="symptom-checker-back"
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M19 12H5" />
            <path d="M12 19l-7-7 7-7" />
          </svg>

          Dashboard
        </Link>

      </nav>

      {/* Main */}
      <main className="symptom-checker-main">

        {/* Page Header */}
        <section className="symptom-checker-header">

          <div className="symptom-checker-header-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
            >
              <path d="M12 3v18" />
              <path d="M3 12h18" />
              <circle cx="12" cy="12" r="9" />
            </svg>
          </div>

          <div>
            <span className="symptom-checker-label">
              SMARTCARE HEALTH TOOL
            </span>

            <h1>
              Check Your Symptoms
            </h1>

            <p>
              Describe how you are feeling and receive preliminary
              health guidance based on your symptoms.
            </p>
          </div>

        </section>

        {/* Important Notice */}
        <div className="symptom-checker-notice">

          <div className="symptom-notice-icon">
            !
          </div>

          <div>
            <strong>Important health information</strong>

            <p>
              This tool provides preliminary health guidance only.
              It is not a medical diagnosis. Please consult a qualified
              healthcare professional for proper medical evaluation.
            </p>
          </div>

        </div>

        {/* Main Grid */}
        <section className="symptom-checker-layout">

          {/* Form Card */}
          <div className="symptom-checker-form-card">

            <div className="symptom-form-heading">

              <div>
                <span>STEP 01</span>

                <h2>
                  Tell us about your symptoms
                </h2>
              </div>

              <div className="symptom-form-medical-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.7"
                >
                  <path d="M9 3h6" />
                  <path d="M10 3v4" />
                  <path d="M14 3v4" />
                  <path d="M7 7h10" />
                  <path d="M6 7v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V7" />
                  <path d="M9 12h6" />
                  <path d="M12 9v6" />
                </svg>
              </div>

            </div>

            <form onSubmit={handleSubmit}>

              {/* Symptoms */}
              <div className="symptom-checker-field">

                <label>
                  What symptoms are you experiencing?
                </label>

                <textarea
                  value={symptoms}
                  onChange={(e) => setSymptoms(e.target.value)}
                  placeholder="Example: fever, headache, cough, body pain..."
                  rows="6"
                  required
                />

                <small>
                  Describe your symptoms as clearly as possible.
                </small>

              </div>

              {/* Duration */}
              <div className="symptom-checker-field">

                <label>
                  How long have you had these symptoms?
                </label>

                <select
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                >
                  <option value="">
                    Select duration
                  </option>

                  <option value="Less than 1 day">
                    Less than 1 day
                  </option>

                  <option value="1-3 days">
                    1–3 days
                  </option>

                  <option value="4-7 days">
                    4–7 days
                  </option>

                  <option value="More than 1 week">
                    More than 1 week
                  </option>
                </select>

              </div>

              {/* Severity */}
              <div className="symptom-checker-field">

                <label>
                  How severe are your symptoms?
                </label>

                <select
                  value={severity}
                  onChange={(e) => setSeverity(e.target.value)}
                  required
                >
                  <option value="">
                    Select severity
                  </option>

                  <option value="Mild">
                    Mild
                  </option>

                  <option value="Moderate">
                    Moderate
                  </option>

                  <option value="Severe">
                    Severe
                  </option>
                </select>

              </div>

              {/* Submit */}
              <button
                type="submit"
                className="symptom-checker-submit"
                disabled={loading}
              >

                {loading ? (
                  <>
                    <span className="symptom-loading-spinner"></span>
                    Checking Symptoms...
                  </>
                ) : (
                  <>
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                    >
                      <path d="M21 3L10 14" />
                      <path d="M21 3l-7 18-4-7-7-4 18-7z" />
                    </svg>

                    Check Symptoms
                  </>
                )}

              </button>

            </form>

          </div>

          {/* Information Card */}
          <div className="symptom-checker-side-card">

            <div className="symptom-side-icon">

              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
              >
                <path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6l8-4z" />
                <path d="M12 8v5" />
                <circle cx="12" cy="16.5" r=".7" />
              </svg>

            </div>

            <h2>
              How it works
            </h2>

            <div className="symptom-side-step">
              <span>01</span>
              <p>
                Enter the symptoms you are currently experiencing.
              </p>
            </div>

            <div className="symptom-side-step">
              <span>02</span>
              <p>
                Tell us how long the symptoms have been present.
              </p>
            </div>

            <div className="symptom-side-step">
              <span>03</span>
              <p>
                Select the severity of your symptoms.
              </p>
            </div>

            <div className="symptom-side-step">
              <span>04</span>
              <p>
                Our ML model provides a preliminary possible condition.
              </p>
            </div>

          </div>

        </section>

        {/* Error */}
        {errorMessage && (
          <div className="symptom-checker-error">
            <strong>Unable to complete the check</strong>
            <p>{errorMessage}</p>
          </div>
        )}

        {/* Result */}
        {result && (
          <section className="symptom-checker-result">

            <div className="symptom-result-header">

              <div className="symptom-result-ai-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <path d="M12 3v18" />
                  <path d="M3 12h18" />
                  <circle cx="12" cy="12" r="9" />
                </svg>
              </div>

              <div>
                <span>
                  PRELIMINARY ASSESSMENT
                </span>

                <h2>
                  Health Guidance Result
                </h2>
              </div>

            </div>

            <div className="symptom-result-condition">

              <span>
                POSSIBLE CONDITION
              </span>

              <h3>
                {result.possible_condition}
              </h3>

            </div>

            <div className="symptom-result-advice">

              <div className="symptom-result-small-icon">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 10v6" />
                  <circle cx="12" cy="7" r=".7" />
                </svg>
              </div>

              <div>
                <strong>Advice</strong>
                <p>{result.advice}</p>
              </div>

            </div>

            <div className="symptom-result-disclaimer">

              <strong>
                Medical Disclaimer
              </strong>

              <p>
                {result.note}
              </p>

            </div>

          </section>
        )}

      </main>

    </div>
  );
}

export default SymptomChecker;