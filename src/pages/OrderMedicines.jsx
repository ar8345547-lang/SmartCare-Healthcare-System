import { useEffect, useState } from "react";
import "../App.css";
import { useLocation, useNavigate } from "react-router-dom";

function OrderMedicines() {
  const location = useLocation();
  const navigate = useNavigate();

  const prescription = location.state?.prescription;

 const [selectedMedicines, setSelectedMedicines] = useState({});
const [message, setMessage] = useState("");
const [loading, setLoading] = useState(false);

const [address, setAddress] = useState({
  addressLine: "",
  area: "",
  city: "",
  state: "",
  pincode: "",
});

const handleAddressChange = (e) => {
  const { name, value } = e.target;

  setAddress((previous) => ({
    ...previous,
    [name]: value,
  }));
};

  useEffect(() => {
    if (!prescription) {
      setMessage("Prescription information is not available.");
    }
  }, [prescription]);

  const handleQuantityChange = (
    medicineId,
    value,
    maxQuantity
  ) => {
    let quantity = parseInt(value, 10);

    if (isNaN(quantity) || quantity < 0) {
      quantity = 0;
    }

    if (quantity > maxQuantity) {
      quantity = maxQuantity;
    }

    setSelectedMedicines((previous) => ({
      ...previous,
      [medicineId]: quantity,
    }));
  };

  const calculateTotal = () => {
    if (!prescription?.medicines) {
      return 0;
    }

    return prescription.medicines.reduce(
      (total, medicine) => {
        const quantity =
          selectedMedicines[medicine.medicine_id] || 0;

        return (
          total +
          Number(medicine.price || 0) * quantity
        );
      },
      0
    );
  };

  const handlePlaceOrder = async () => {
    const token = localStorage.getItem("access_token");

    if (!token) {
      setMessage("Please login again.");
      return;
    }

    if (!prescription) {
      setMessage("Prescription information is not available.");
      return;
    }

    // Get prescription ID safely
    const prescriptionId =
      prescription.prescription_id || prescription.id;

    if (!prescriptionId) {
      setMessage(
        "Prescription ID is missing. Please open the prescription again."
      );
      return;
    }

    // Prepare selected medicines
    const medicines = prescription.medicines
      .filter(
        (medicine) =>
          (selectedMedicines[medicine.medicine_id] || 0) > 0
      )
      .map((medicine) => ({
        medicine_id: Number(medicine.medicine_id),
        quantity: Number(
          selectedMedicines[medicine.medicine_id]
        ),
      }));

    if (medicines.length === 0) {
      setMessage("Please select at least one medicine.");
      return;
    }
    const {
  addressLine,
  area,
  city,
  state,
  pincode,
} = address;

if (
  !addressLine.trim() ||
  !area.trim() ||
  !city.trim() ||
  !state.trim() ||
  !pincode.trim()
) {
  setMessage("Please complete all delivery address fields.");
  return;
}

if (!/^\d{6}$/.test(pincode.trim())) {
  setMessage("Please enter a valid 6-digit PIN code.");
  return;
}

const deliveryAddress = [
  addressLine.trim(),
  area.trim(),
  city.trim(),
  state.trim(),
  `PIN: ${pincode.trim()}`,
].join(", ");

    setLoading(true);
    setMessage("");

    try {
      const response = await fetch(
        "http://127.0.0.1:5000/create-medicine-order",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
         body: JSON.stringify({
  prescription_id: Number(prescriptionId),
  medicines: medicines,
  delivery_address: deliveryAddress,
}),
        }
      );

      const data = await response.json();

      console.log("Create Medicine Order API:", data);

      if (!response.ok) {
        throw new Error(
          data.msg ||
            data.message ||
            "Unable to place medicine order."
        );
      }

      setMessage(
        `Order placed successfully! Order ID: ${data.order_id}`
      );

      setTimeout(() => {
        navigate("/patient-medicine-orders");
      }, 1500);
    } catch (error) {
      console.error("Medicine order error:", error);
      setMessage(
        error.message || "Unable to place medicine order."
      );
    } finally {
      setLoading(false);
    }
  };

  // If prescription information is missing
  if (!prescription) {
    return (
      <div className="order-medicines-page">
        <div className="order-medicines-container">

          <div className="order-header">
            <h1>Order Medicines 💊</h1>
            <p>
              Order medicines from your active prescription.
            </p>
          </div>

          <div className="medicine-message">
            Prescription information is not available.
          </div>

          <button
            className="medicine-back-btn"
            onClick={() =>
              navigate("/patient-prescriptions")
            }
          >
            ← Back to Prescriptions
          </button>

        </div>
      </div>
    );
  }

  const prescriptionId =
    prescription.prescription_id || prescription.id;

  return (
    <div className="order-medicines-page">

      <div className="order-medicines-container">

        {/* Header */}
        <div className="order-header">

          <div>
            <span className="order-page-badge">
              MEDICINE ORDER
            </span>

            <h1>Order Medicines</h1>

            <p>
              Select the medicines and quantities you want
              to order from your prescription.
            </p>
          </div>

          <div className="order-header-icon">
            💊
          </div>

        </div>

        {/* Prescription Information */}
        <div className="order-prescription-info">

          <div className="order-prescription-main">

            <div className="order-prescription-icon">
              📋
            </div>

            <div>
              <span className="order-small-label">
                PRESCRIPTION
              </span>

              <h2>
                Prescription #{prescriptionId}
              </h2>

              <p>
                Doctor:{" "}
                <strong>
                  {prescription.doctor_name || "Doctor"}
                </strong>
              </p>
            </div>

          </div>

          <span className="order-status">
            {prescription.status || "Active"}
          </span>

        </div>

        {/* Medicine List */}
        <div className="order-section-heading">
          <div>
            <h2>Prescribed Medicines</h2>
            <p>
              Choose the quantity you want to order.
            </p>
          </div>
        </div>

        <div className="order-medicine-list">

          {prescription.medicines.map((medicine) => {

            const selectedQuantity =
              selectedMedicines[medicine.medicine_id] || 0;

            return (
              <div
                className="order-medicine-card"
                key={medicine.id}
              >

                <div className="order-medicine-details">

                  <div className="order-medicine-icon">
                    💊
                  </div>

                  <div>

                    <h3>
                      {medicine.medicine_name}
                    </h3>

                    <div className="order-medicine-price">
                      ₹{Number(medicine.price || 0).toFixed(2)}
                    </div>

                    <div className="order-medicine-info">

                      <span>
                        <strong>Dosage:</strong>{" "}
                        {medicine.dosage}
                      </span>

                      <span>
                        <strong>Frequency:</strong>{" "}
                        {medicine.frequency}
                      </span>

                      <span>
                        <strong>Duration:</strong>{" "}
                        {medicine.duration}
                      </span>

                      <span>
                        <strong>Prescribed:</strong>{" "}
                        {medicine.quantity}
                      </span>

                    </div>

                  </div>

                </div>

                <div className="order-quantity">

                  <label>
                    Order Quantity
                  </label>

                  <input
                    type="number"
                    min="0"
                    max={medicine.quantity}
                    value={selectedQuantity}
                    onChange={(e) =>
                      handleQuantityChange(
                        medicine.medicine_id,
                        e.target.value,
                        medicine.quantity
                      )
                    }
                  />

                  <small>
                    Max: {medicine.quantity}
                  </small>

                </div>

              </div>
            );
          })}

        </div>

        {/* Delivery Address */}
<div className="delivery-address-section">
  <div className="order-section-heading">
    <div>
      <h2>Delivery Address</h2>
      <p>Enter where you want your medicines delivered.</p>
    </div>
  </div>

  <div className="delivery-address-grid">
    <div className="delivery-address-field">
      <label htmlFor="addressLine">
        House / Building / Door No. *
      </label>
      <input
        id="addressLine"
        name="addressLine"
        type="text"
        placeholder="Enter house or building details"
        value={address.addressLine}
        onChange={handleAddressChange}
        autoComplete="street-address"
        required
      />
    </div>

    <div className="delivery-address-field">
      <label htmlFor="area">Street / Area / Locality *</label>
      <input
        id="area"
        name="area"
        type="text"
        placeholder="Enter street or locality"
        value={address.area}
        onChange={handleAddressChange}
        required
      />
    </div>

    <div className="delivery-address-field">
      <label htmlFor="city">City *</label>
      <input
        id="city"
        name="city"
        type="text"
        placeholder="Enter city"
        value={address.city}
        onChange={handleAddressChange}
        required
      />
    </div>

    <div className="delivery-address-field">
      <label htmlFor="state">State *</label>
      <input
        id="state"
        name="state"
        type="text"
        placeholder="Enter state"
        value={address.state}
        onChange={handleAddressChange}
        required
      />
    </div>

    <div className="delivery-address-field">
      <label htmlFor="pincode">PIN Code *</label>
      <input
        id="pincode"
        name="pincode"
        type="text"
        inputMode="numeric"
        maxLength={6}
        placeholder="6-digit PIN code"
        value={address.pincode}
        onChange={(e) => {
          const value = e.target.value
            .replace(/\D/g, "")
            .slice(0, 6);

          setAddress((previous) => ({
            ...previous,
            pincode: value,
          }));
        }}
        autoComplete="postal-code"
        required
      />
    </div>
  </div>
</div>

        {/* Order Summary */}
        <div className="order-summary">

          <div className="order-summary-header">
            <div>
              <span className="order-small-label">
                ORDER SUMMARY
              </span>

              <h2>
                Review Your Order
              </h2>
            </div>

            <div className="order-summary-icon">
              🛒
            </div>
          </div>

          <div className="order-total">

            <span>Total Amount</span>

            <strong>
              ₹{calculateTotal().toFixed(2)}
            </strong>

          </div>

          {message && (
            <div
              className={
                message.includes("successfully")
                  ? "order-success-message"
                  : "order-error-message"
              }
            >
              {message}
            </div>
          )}

          <button
            className="place-order-btn"
            onClick={handlePlaceOrder}
            disabled={loading}
          >
            {loading
              ? "Placing Order..."
              : "Place Medicine Order"}
          </button>

          <button
            className="medicine-back-btn"
            onClick={() =>
              navigate("/patient-prescriptions")
            }
          >
            ← Back to Prescriptions
          </button>

        </div>

      </div>
    </div>
  );
}

export default OrderMedicines;