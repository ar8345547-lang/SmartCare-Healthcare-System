import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function MedicineStore() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      setMessage("Please login first.");
      setLoading(false);
      return;
    }

    fetch("http://127.0.0.1:5000/medicines", {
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
            data.msg ||
              data.message ||
              `Server error: ${response.status}`
          );
        }

        return data;
      })
      .then((data) => {
        setMedicines(data.medicines || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Medicine API error:", error);
        setMessage(error.message || "Unable to load medicines.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="medicine-store-page">
      <div className="medicine-store-container">

        {/* Back Button */}
        <div className="medicine-store-back">
          <Link to="/patient-dashboard" className="medicine-back-button">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5" />
              <path d="M12 19l-7-7 7-7" />
            </svg>

            Back to Dashboard
          </Link>
        </div>

        {/* Header */}
        <div className="medicine-store-header">

          <div className="medicine-header-icon">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.5 3.5a4.95 4.95 0 0 1 7 7L10 18a4.95 4.95 0 0 1-7-7l7.5-7.5z" />
              <path d="M8 8l8 8" />
            </svg>
          </div>

          <div>
            <h1>Medicine Store</h1>
            <p>
              View available medicines and manage your prescribed medicines.
            </p>
          </div>

        </div>

        {/* Loading */}
        {loading && (
          <p className="medicine-message">
            Loading medicines...
          </p>
        )}

        {/* Error / Message */}
        {!loading && message && (
          <p className="medicine-message">
            {message}
          </p>
        )}

        {/* Medicine Cards */}
        {!loading && medicines.length > 0 && (
          <div className="medicine-grid">

            {medicines.map((medicine) => (
              <div className="medicine-card" key={medicine.id}>

                {/* Medicine Icon */}
                <div className="medicine-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M10.5 3.5a4.95 4.95 0 0 1 7 7L10 18a4.95 4.95 0 0 1-7-7l7.5-7.5z" />
                    <path d="M8 8l8 8" />
                  </svg>
                </div>

                <h2>{medicine.medicine_name}</h2>

                <p>
                  <strong>Generic Name</strong>
                  <span>
                    {medicine.generic_name || "Not available"}
                  </span>
                </p>

                <p>
                  <strong>Category</strong>
                  <span>
                    {medicine.category || "General"}
                  </span>
                </p>

                <p>
                  <strong>Price</strong>
                  <span>₹{medicine.price}</span>
                </p>

                <p>
                  <strong>Available Stock</strong>
                  <span>{medicine.stock}</span>
                </p>

                <span
                  className={
                    medicine.prescription_required
                      ? "prescription-required"
                      : "prescription-not-required"
                  }
                >
                  {medicine.prescription_required
                    ? "Prescription Required"
                    : "No Prescription Required"}
                </span>

              </div>
            ))}

          </div>
        )}

        {/* No Medicines */}
        {!loading && !message && medicines.length === 0 && (
          <div className="medicine-message">
            No medicines are currently available.
          </div>
        )}

      </div>
    </div>
  );
}

export default MedicineStore;