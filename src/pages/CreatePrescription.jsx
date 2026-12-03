import { useEffect, useState } from "react";
import "../App.css";
import { useNavigate, useParams } from "react-router-dom";

function CreatePrescription() {
  const { patientId } = useParams();
  const navigate = useNavigate();

  const [medicines, setMedicines] = useState([]);
  const [medicalRecords, setMedicalRecords] = useState([]);

  const [selectedRecord, setSelectedRecord] = useState("");
  const [selectedMedicines, setSelectedMedicines] = useState([]);

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    if (!token) {
      setMessage("Please login again.");
      return;
    }

    fetch("http://127.0.0.1:5000/medicines", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then((response) => response.json())
      .then((data) => {
        setMedicines(data.medicines || []);
      })
      .catch((error) => {
        console.error(error);
        setMessage("Unable to load medicines.");
      });

    fetch(
      `http://127.0.0.1:5000/doctor-patient-records/${patientId}`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    )
      .then((response) => response.json())
      .then((data) => {
        setMedicalRecords(data.records || []);
      })
      .catch((error) => {
        console.error(error);
      });
  }, [patientId, token]);

  const addMedicine = () => {
    setSelectedMedicines([
      ...selectedMedicines,
      {
        medicine_id: "",
        dosage: "",
        frequency: "",
        duration: "",
        quantity: 1,
      },
    ]);
  };

  const updateMedicine = (index, field, value) => {
    const updated = [...selectedMedicines];

    updated[index][field] = value;

    setSelectedMedicines(updated);
  };

  const removeMedicine = (index) => {
    const updated = selectedMedicines.filter(
      (_, medicineIndex) => medicineIndex !== index
    );

    setSelectedMedicines(updated);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedRecord) {
      setMessage("Please select a medical record.");
      return;
    }

    if (selectedMedicines.length === 0) {
      setMessage("Please add at least one medicine.");
      return;
    }

    for (const medicine of selectedMedicines) {
      if (
        !medicine.medicine_id ||
        !medicine.dosage ||
        !medicine.frequency ||
        !medicine.duration ||
        !medicine.quantity
      ) {
        setMessage("Please complete all medicine details.");
        return;
      }
    }

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/create-prescription",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            patient_id: Number(patientId),
            medical_record_id: Number(selectedRecord),
            medicines: selectedMedicines.map((medicine) => ({
              medicine_id: Number(medicine.medicine_id),
              dosage: medicine.dosage,
              frequency: medicine.frequency,
              duration: medicine.duration,
              quantity: Number(medicine.quantity),
            })),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.msg ||
            data.message ||
            "Unable to create prescription."
        );
      }

      setMessage(
        `Prescription created successfully. Prescription ID: ${data.prescription_id}`
      );

      setTimeout(() => {
        navigate(`/doctor-patient/${patientId}`);
      }, 1500);
    } catch (error) {
      console.error("Prescription error:", error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-prescription-page">
      <div className="create-prescription-container">

        {/* Back */}
        <button
          className="prescription-back-btn"
          onClick={() => navigate(`/doctor-patient/${patientId}`)}
        >
          ← Back to Patient
        </button>

        {/* Header */}
        <div className="create-prescription-header">
          <div className="prescription-header-icon">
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
              <line x1="8" y1="17" x2="16" y2="17" />
              <line x1="8" y1="9" x2="10" y2="9" />
            </svg>
          </div>

          <div>
            <h1>Create Prescription</h1>
            <p>
              Create a medicine prescription for this patient.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit}>

          {/* Medical Record */}
          <div className="prescription-section">
            <h2>Medical Record</h2>

            <label>Select Medical Record</label>

            <select
              value={selectedRecord}
              onChange={(e) => setSelectedRecord(e.target.value)}
            >
              <option value="">
                Select a medical record
              </option>

              {medicalRecords.map((record) => (
                <option key={record.id} value={record.id}>
                  {record.diagnosis || "Medical Record"} -{" "}
                  {new Date(record.created_at).toLocaleDateString()}
                </option>
              ))}
            </select>
          </div>

          {/* Medicines */}
          <div className="prescription-section">

            <div className="prescription-section-title">
              <div>
                <h2>Prescribed Medicines</h2>
                <p>Add medicines and dosage instructions.</p>
              </div>

              <button
                type="button"
                className="add-medicine-btn"
                onClick={addMedicine}
              >
                + Add Medicine
              </button>
            </div>

            {selectedMedicines.length === 0 && (
              <div className="no-medicines-box">
                No medicines added yet.
                Click <strong>+ Add Medicine</strong> to begin.
              </div>
            )}

            {selectedMedicines.map((medicine, index) => (
              <div
                className="prescription-medicine-row"
                key={index}
              >

                <div className="medicine-row-header">
                  <h3>Medicine {index + 1}</h3>

                  <button
                    type="button"
                    className="remove-medicine-btn"
                    onClick={() => removeMedicine(index)}
                  >
                    Remove
                  </button>
                </div>

                <div className="prescription-form-grid">

                  <div className="prescription-field full-width">
                    <label>Medicine</label>

                    <select
                      value={medicine.medicine_id}
                      onChange={(e) =>
                        updateMedicine(
                          index,
                          "medicine_id",
                          e.target.value
                        )
                      }
                    >
                      <option value="">
                        Select medicine
                      </option>

                      {medicines.map((item) => (
                        <option
                          key={item.id}
                          value={item.id}
                        >
                          {item.medicine_name} - ₹
                          {item.price}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="prescription-field">
                    <label>Dosage</label>

                    <input
                      type="text"
                      placeholder="e.g. 1 tablet"
                      value={medicine.dosage}
                      onChange={(e) =>
                        updateMedicine(
                          index,
                          "dosage",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="prescription-field">
                    <label>Frequency</label>

                    <input
                      type="text"
                      placeholder="e.g. Twice a day"
                      value={medicine.frequency}
                      onChange={(e) =>
                        updateMedicine(
                          index,
                          "frequency",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="prescription-field">
                    <label>Duration</label>

                    <input
                      type="text"
                      placeholder="e.g. 5 days"
                      value={medicine.duration}
                      onChange={(e) =>
                        updateMedicine(
                          index,
                          "duration",
                          e.target.value
                        )
                      }
                    />
                  </div>

                  <div className="prescription-field">
                    <label>Quantity</label>

                    <input
                      type="number"
                      min="1"
                      placeholder="Quantity"
                      value={medicine.quantity}
                      onChange={(e) =>
                        updateMedicine(
                          index,
                          "quantity",
                          e.target.value
                        )
                      }
                    />
                  </div>

                </div>
              </div>
            ))}
          </div>

          {/* Message */}
          {message && (
            <div className="prescription-message">
              {message}
            </div>
          )}

          {/* Submit */}
          <div className="prescription-submit-area">

            <button
              type="submit"
              className="create-prescription-btn"
              disabled={loading}
            >
              {loading
                ? "Creating Prescription..."
                : "Create Prescription"}
            </button>

          </div>

        </form>
      </div>
    </div>
  );
}

export default CreatePrescription;