import { useEffect, useState } from "react";
import "../App.css";
import { Link, useNavigate } from "react-router-dom";

function PatientPrescriptions() {
  const [prescriptions, setPrescriptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const patient = JSON.parse(localStorage.getItem("patient"));
    const token = localStorage.getItem("access_token");

    if (!patient || !token) {
      setMessage("Please login to view your prescriptions.");
      setLoading(false);
      return;
    }

    fetch(`http://127.0.0.1:5000/patient-prescriptions/${patient.id}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    })
      .then(async (response) => {
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.msg || data.message || "Unable to load prescriptions."
          );
        }

        return data;
      })
      .then((data) => {
        setPrescriptions(data.prescriptions || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Prescription API error:", error);
        setMessage(error.message || "Unable to load prescriptions.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="patient-prescriptions-page">
      <div className="patient-prescriptions-container">

        <div className="patient-prescriptions-header">
          <h1>My Prescriptions 💊</h1>
          <p>View medicines prescribed by your doctor.</p>
        </div>

        <Link to="/patient-dashboard" className="prescription-back-btn">
          ← Back to Dashboard
        </Link>

        {loading && (
          <p className="prescription-message">
            Loading prescriptions...
          </p>
        )}

        {!loading && message && (
          <p className="prescription-message error">
            {message}
          </p>
        )}

        {!loading && !message && prescriptions.length === 0 && (
          <div className="no-prescriptions">
            <div className="no-prescriptions-icon">📋</div>
            <h2>No Prescriptions Found</h2>
            <p>
              Your doctor has not created any prescriptions yet.
            </p>
          </div>
        )}

        {!loading && prescriptions.length > 0 && (
          <div className="prescriptions-list">
            {prescriptions.map((prescription) => (
              <div
                className="prescription-card"
                key={prescription.id}
              >
                <div className="prescription-card-header">
                  <div>
                    <h2>Prescription #{prescription.id}</h2>

                    <p>
                      <strong>Doctor:</strong>{" "}
                      {prescription.doctor_name || "Doctor"}
                    </p>
                  </div>

                  <span className="prescription-status">
                    {prescription.status}
                  </span>
                </div>

                <div className="prescription-date">
                  📅{" "}
                  {prescription.prescription_date
                    ? new Date(
                        prescription.prescription_date
                      ).toLocaleDateString()
                    : "Date not available"}
                </div>

                <h3>Prescribed Medicines</h3>

                <div className="prescription-medicines">
                  {prescription.medicines &&
                  prescription.medicines.length > 0 ? (
                    prescription.medicines.map((medicine) => (
                      <div
                        className="prescription-medicine"
                        key={medicine.id}
                      >
                        <div className="medicine-name">
                          💊 {medicine.medicine_name}
                        </div>

                        <p>
                          <strong>Dosage:</strong>{" "}
                          {medicine.dosage || "Not specified"}
                        </p>

                        <p>
                          <strong>Frequency:</strong>{" "}
                          {medicine.frequency || "Not specified"}
                        </p>

                        <p>
                          <strong>Duration:</strong>{" "}
                          {medicine.duration || "Not specified"}
                        </p>

                        <p>
                          <strong>Quantity:</strong>{" "}
                          {medicine.quantity}
                        </p>
                      </div>
                    ))
                  ) : (
                    <p>No medicines listed in this prescription.</p>
                  )}
                </div>

                <button
  className="prescription-order-btn"
  onClick={() =>
    navigate("/order-medicines", {
      state: { prescription },
    })
  }
>
  Order Medicines →
</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default PatientPrescriptions;