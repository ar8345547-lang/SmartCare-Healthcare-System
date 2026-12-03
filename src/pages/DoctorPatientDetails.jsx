import { useEffect, useState } from "react";
import "../App.css";
import { Link, useParams } from "react-router-dom";

function DoctorPatientDetails() {
  const doctor = JSON.parse(localStorage.getItem("doctor"));
  const token = localStorage.getItem("access_token");
  const { patientId } = useParams();

  const [patient, setPatient] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [message, setMessage] = useState("");

  const [diagnosis, setDiagnosis] = useState("");
  const [prescription, setPrescription] = useState("");
  const [doctorNotes, setDoctorNotes] = useState("");

  useEffect(() => {
    if (!doctor || !token) {
      window.location.href = "/doctor-login";
      return;
    }

    fetch(`http://127.0.0.1:5000/doctor-patient/${patientId}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.patient) {
          setPatient(data.patient);
          setSymptoms(data.symptoms || []);
        } else {
          setMessage(data.message || "Unable to load patient details.");
        }
      })
      .catch(() => {
        setMessage("Unable to connect to the backend.");
      });
  }, [patientId]);

  const handleSaveMedicalRecord = async (e) => {
    e.preventDefault();

    if (!token) {
      window.location.href = "/doctor-login";
      return;
    }

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/add-medical-record",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            patient_id: patientId,
            doctor_id: doctor.id,
            diagnosis: diagnosis,
            prescription: prescription,
            doctor_notes: doctorNotes,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message);

        setDiagnosis("");
        setPrescription("");
        setDoctorNotes("");
      } else {
        setMessage(data.message || "Unable to save medical record.");
      }
    } catch (error) {
      console.error(error);
      setMessage("Unable to connect to the backend.");
    }
  };

  if (!doctor || !token) {
    return null;
  }

  return (
    <div className="doctor-patient-details-page">

      {/* Navbar */}
      <nav className="doctor-details-navbar">

        <div className="doctor-details-logo">

          <div className="doctor-details-logo-icon">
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
          to="/doctor-patients"
          className="doctor-details-back"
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

          Patients
        </Link>

      </nav>

      <main className="doctor-details-container">

        {message && (
          <div className="doctor-details-message">
            {message}
          </div>
        )}

        {patient && (
          <>

            {/* Patient Header */}
            <section className="doctor-patient-profile-header">

              <div className="doctor-patient-profile-avatar">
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

              <div>
                <span className="doctor-details-badge">
                  PATIENT PROFILE
                </span>

                <h1>{patient.full_name}</h1>

                <p>
                  Patient ID #{patient.id} · Healthcare information and
                  consultation history
                </p>
              </div>

            </section>

            {/* Patient Information */}
            <section className="doctor-details-section">

              <div className="doctor-section-heading">

                <div className="doctor-section-heading-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21c0-4 3-7 8-7s8 3 8 7" />
                  </svg>
                </div>

                <div>
                  <h2>Patient Information</h2>
                  <p>Basic information about the patient.</p>
                </div>

              </div>

              <div className="doctor-patient-information-grid">

                <div>
                  <span>Full Name</span>
                  <strong>{patient.full_name}</strong>
                </div>

                <div>
                  <span>Mobile</span>
                  <strong>{patient.mobile}</strong>
                </div>

                <div>
                  <span>Email</span>
                  <strong>
                    {patient.email || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Date of Birth</span>
                  <strong>
                    {patient.date_of_birth || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Gender</span>
                  <strong>
                    {patient.gender || "Not provided"}
                  </strong>
                </div>

                <div>
                  <span>Address</span>
                  <strong>
                    {patient.address || "Not provided"}
                  </strong>
                </div>

              </div>

            </section>

            {/* Symptoms */}
            <section className="doctor-details-section">

              <div className="doctor-section-heading">

                <div className="doctor-section-heading-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 2v4" />
                    <path d="M4.93 4.93l2.83 2.83" />
                    <path d="M19.07 4.93l-2.83 2.83" />
                    <path d="M5 14a7 7 0 1 1 14 0" />
                    <path d="M8 18h8" />
                    <path d="M9 22h6" />
                  </svg>
                </div>

                <div>
                  <h2>Symptom History</h2>
                  <p>Previously submitted patient symptoms.</p>
                </div>

              </div>

              {symptoms.length === 0 ? (

                <div className="doctor-no-records">
                  No symptom history available.
                </div>

              ) : (

                <div className="doctor-symptoms-list">

                  {symptoms.map((record) => (

                    <div
                      className="doctor-symptom-card"
                      key={record.id}
                    >

                      <div className="doctor-symptom-top">

                        <h3>Symptom Record</h3>

                        <span>
                          {new Date(
                            record.created_at
                          ).toLocaleDateString()}
                        </span>

                      </div>

                      <div className="doctor-symptom-grid">

                        <div>
                          <span>Symptoms</span>
                          <strong>{record.symptoms}</strong>
                        </div>

                        <div>
                          <span>Duration</span>
                          <strong>{record.duration}</strong>
                        </div>

                        <div>
                          <span>Severity</span>
                          <strong>{record.severity}</strong>
                        </div>

                        <div>
                          <span>Possible Condition</span>
                          <strong>
                            {record.possible_condition ||
                              "Not available"}
                          </strong>
                        </div>

                      </div>

                      <div className="doctor-ai-advice">

                        <span>AI Preliminary Advice</span>

                        <p>
                          {record.advice || "Not available"}
                        </p>

                      </div>

                    </div>

                  ))}

                </div>

              )}

            </section>

            {/* Consultation */}
            <section className="doctor-details-section">

              <div className="doctor-section-heading">

                <div className="doctor-section-heading-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                    <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                  </svg>
                </div>

                <div>
                  <h2>Doctor Consultation</h2>
                  <p>
                    Add diagnosis, prescription and consultation notes.
                  </p>
                </div>

              </div>

              <form
                className="doctor-consultation-form"
                onSubmit={handleSaveMedicalRecord}
              >

                <div className="doctor-form-group">

                  <label>Diagnosis / Observation</label>

                  <input
                    type="text"
                    value={diagnosis}
                    onChange={(e) =>
                      setDiagnosis(e.target.value)
                    }
                    placeholder="Enter diagnosis or observation"
                    required
                  />

                </div>

                <div className="doctor-form-group">

                  <label>Prescription</label>

                  <textarea
                    value={prescription}
                    onChange={(e) =>
                      setPrescription(e.target.value)
                    }
                    placeholder="Enter prescribed medicines or instructions"
                    rows="5"
                  />

                </div>

                <div className="doctor-form-group">

                  <label>Doctor Notes</label>

                  <textarea
                    value={doctorNotes}
                    onChange={(e) =>
                      setDoctorNotes(e.target.value)
                    }
                    placeholder="Enter additional consultation notes"
                    rows="5"
                  />

                </div>

               <div className="doctor-consultation-actions">

  <button
    type="submit"
    className="doctor-save-record-button"
  >
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
      <polyline points="17 21 17 13 7 13 7 21" />
      <polyline points="7 3 7 8 15 8" />
    </svg>

    Save Medical Record
  </button>

  <Link
    to={`/create-prescription/${patientId}`}
    className="create-prescription-action-button"
  >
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
      <line x1="8" y1="17" x2="13" y2="17" />
    </svg>

    Create Prescription
  </Link>

</div>

              </form>

            </section>

          </>
        )}

      </main>

    </div>
  );
}

export default DoctorPatientDetails;