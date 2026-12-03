import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function AdminMedicines() {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingMedicine, setEditingMedicine] = useState(null);

  const [form, setForm] = useState({
    medicine_name: "",
    generic_name: "",
    category: "",
    price: "",
    stock: "",
    prescription_required: true,
  });

  const token = localStorage.getItem("access_token");

  const loadMedicines = async () => {
    try {
      const response = await fetch(
        "http://127.0.0.1:5000/admin-medicines",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.msg || "Unable to load medicines."
        );
      }

      setMedicines(data.medicines || []);
    } catch (error) {
      console.error("Medicine API error:", error);
      setMessage(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!token) {
      setMessage("Please login again.");
      setLoading(false);
      return;
    }

    loadMedicines();
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const resetForm = () => {
    setForm({
      medicine_name: "",
      generic_name: "",
      category: "",
      price: "",
      stock: "",
      prescription_required: true,
    });

    setEditingMedicine(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setMessage("");

    if (!form.medicine_name || !form.price || form.stock === "") {
      setMessage("Medicine name, price and stock are required.");
      return;
    }

    const url = editingMedicine
      ? `http://127.0.0.1:5000/admin-medicines/${editingMedicine.id}`
      : "http://127.0.0.1:5000/admin-medicines";

    try {
      const response = await fetch(url, {
        method: editingMedicine ? "PUT" : "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          medicine_name: form.medicine_name,
          generic_name: form.generic_name,
          category: form.category,
          price: Number(form.price),
          stock: Number(form.stock),
          prescription_required: form.prescription_required,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.msg || "Unable to save medicine."
        );
      }

      setMessage(
        editingMedicine
          ? "Medicine updated successfully."
          : "Medicine added successfully."
      );

      resetForm();
      loadMedicines();
    } catch (error) {
      console.error("Save medicine error:", error);
      setMessage(error.message);
    }
  };

  const handleEdit = (medicine) => {
    setEditingMedicine(medicine);

    setForm({
      medicine_name: medicine.medicine_name || "",
      generic_name: medicine.generic_name || "",
      category: medicine.category || "",
      price: medicine.price ?? "",
      stock: medicine.stock ?? "",
      prescription_required:
        medicine.prescription_required === 1 ||
        medicine.prescription_required === true,
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (medicineId) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this medicine?"
    );

    if (!confirmed) {
      return;
    }

    try {
      const response = await fetch(
        `http://127.0.0.1:5000/admin-medicines/${medicineId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || data.msg || "Unable to delete medicine."
        );
      }

      setMessage("Medicine deleted successfully.");
      loadMedicines();
    } catch (error) {
      console.error("Delete medicine error:", error);
      setMessage(error.message);
    }
  };

  if (!token) {
    return (
      <div className="admin-medicines-page">
        <div className="admin-medicine-message">
          Please login again.
        </div>
      </div>
    );
  }

  return (
    <div className="admin-medicines-page">
      <div className="admin-medicines-container">
        <Link
  to="/admin-dashboard"
  className="admin-medicines-back-btn"
>
  ← Back to Dashboard
</Link>

        {/* Header */}

        <div className="admin-medicines-header">
          <div>
            <span className="admin-medicines-badge">
              MEDICINE MANAGEMENT
            </span>

            <h1>Manage Medicines 💊</h1>

            <p>
              Add, update and manage medicines available in SmartCare.
            </p>
          </div>

          <div className="admin-medicine-count">
            <strong>{medicines.length}</strong>
            <span>Medicines</span>
          </div>
        </div>

        {/* Message */}

        {message && (
          <div className="admin-medicine-message">
            {message}
          </div>
        )}

        {/* Add / Edit Form */}

        <div className="admin-medicine-form-card">
          <div className="admin-medicine-form-heading">
            <div className="admin-medicine-form-icon">
              {editingMedicine ? "✏️" : "➕"}
            </div>

            <div>
              <h2>
                {editingMedicine
                  ? "Update Medicine"
                  : "Add New Medicine"}
              </h2>

              <p>
                {editingMedicine
                  ? "Update the medicine information below."
                  : "Enter the details of the new medicine."}
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="admin-medicine-form-grid">

              <div className="admin-medicine-field">
                <label>Medicine Name *</label>
                <input
                  type="text"
                  name="medicine_name"
                  value={form.medicine_name}
                  onChange={handleChange}
                  placeholder="Example: Paracetamol 500mg"
                />
              </div>

              <div className="admin-medicine-field">
                <label>Generic Name</label>
                <input
                  type="text"
                  name="generic_name"
                  value={form.generic_name}
                  onChange={handleChange}
                  placeholder="Example: Paracetamol"
                />
              </div>

              <div className="admin-medicine-field">
                <label>Category</label>
                <input
                  type="text"
                  name="category"
                  value={form.category}
                  onChange={handleChange}
                  placeholder="Example: Pain Relief"
                />
              </div>

              <div className="admin-medicine-field">
                <label>Price (₹) *</label>
                <input
                  type="number"
                  name="price"
                  min="0"
                  step="0.01"
                  value={form.price}
                  onChange={handleChange}
                  placeholder="Example: 25"
                />
              </div>

              <div className="admin-medicine-field">
                <label>Stock *</label>
                <input
                  type="number"
                  name="stock"
                  min="0"
                  value={form.stock}
                  onChange={handleChange}
                  placeholder="Example: 100"
                />
              </div>

              <div className="admin-medicine-checkbox-field">
                <label>
                  <input
                    type="checkbox"
                    name="prescription_required"
                    checked={form.prescription_required}
                    onChange={handleChange}
                  />
                  Prescription Required
                </label>
              </div>

            </div>

            <div className="admin-medicine-form-actions">
              <button
                type="submit"
                className="admin-medicine-save-btn"
              >
                {editingMedicine
                  ? "Update Medicine"
                  : "Add Medicine"}
              </button>

              {editingMedicine && (
                <button
                  type="button"
                  className="admin-medicine-cancel-btn"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Medicine List */}

        <div className="admin-medicine-list-heading">
          <div>
            <h2>Available Medicines</h2>
            <p>Manage medicines currently listed in SmartCare.</p>
          </div>
        </div>

        {loading ? (
          <div className="admin-medicine-message">
            Loading medicines...
          </div>
        ) : medicines.length === 0 ? (
          <div className="admin-medicine-empty">
            <div>💊</div>
            <h3>No medicines found</h3>
            <p>Add a medicine using the form above.</p>
          </div>
        ) : (
          <div className="admin-medicine-table-wrapper">
            <table className="admin-medicine-table">
              <thead>
                <tr>
                  <th>Medicine</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock</th>
                  <th>Prescription</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {medicines.map((medicine) => (
                  <tr key={medicine.id}>
                    <td>
                      <div className="admin-medicine-name">
                        <span>💊</span>

                        <div>
                          <strong>{medicine.medicine_name}</strong>

                          <small>
                            {medicine.generic_name || "Generic name not available"}
                          </small>
                        </div>
                      </div>
                    </td>

                    <td>
                      {medicine.category || "—"}
                    </td>

                    <td>
                      <strong>
                        ₹{Number(medicine.price).toFixed(2)}
                      </strong>
                    </td>

                    <td>
                      <span
                        className={
                          medicine.stock <= 10
                            ? "medicine-stock low"
                            : "medicine-stock"
                        }
                      >
                        {medicine.stock}
                      </span>
                    </td>

                    <td>
                      {medicine.prescription_required ? (
                        <span className="medicine-required">
                          Required
                        </span>
                      ) : (
                        <span className="medicine-not-required">
                          Not Required
                        </span>
                      )}
                    </td>

                    <td>
                      <div className="admin-medicine-actions">
                        <button
                          className="admin-medicine-edit-btn"
                          onClick={() => handleEdit(medicine)}
                        >
                          Edit
                        </button>

                        <button
                          className="admin-medicine-delete-btn"
                          onClick={() =>
                            handleDelete(medicine.id)
                          }
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      </div>
    </div>
  );
}

export default AdminMedicines;