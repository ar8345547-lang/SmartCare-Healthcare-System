import { useEffect, useState } from "react";
import "../App.css";
import { Link } from "react-router-dom";

function PatientMedicineOrders() {
  const patient = JSON.parse(localStorage.getItem("patient"));
  const token = localStorage.getItem("access_token");

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (!patient || !token) {
      window.location.href = "/patient-login";
      return;
    }

    fetch(
      `http://127.0.0.1:5000/patient-medicine-orders/${patient.id}`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      }
    )
      .then(async (response) => {
        const data = await response.json();

        console.log("Medicine Orders API:", data);

        if (!response.ok) {
          throw new Error(
            data.message ||
              data.msg ||
              "Unable to load medicine orders."
          );
        }

        return data;
      })
      .then((data) => {
        setOrders(data.orders || []);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Medicine orders error:", error);
        setMessage(
          error.message || "Unable to connect to the backend."
        );
        setLoading(false);
      });
  }, []);

  if (!patient || !token) {
    return null;
  }

  return (
    <div className="patient-orders-page">

      {/* Navbar */}
      <nav className="patient-orders-navbar">
        <div className="patient-orders-logo">
          <div className="patient-orders-logo-icon">
            💊
          </div>
          <span>SmartCare</span>
        </div>

        <Link
          to="/patient-dashboard"
          className="patient-orders-back"
        >
          ← Dashboard
        </Link>
      </nav>

      {/* Main Content */}
      <main className="patient-orders-container">

        <div className="patient-orders-header">
          <div>
            <span className="patient-orders-badge">
              MEDICINE ORDERS
            </span>

            <h1>My Medicine Orders</h1>

            <p>
              View your medicine orders and track their status.
            </p>
          </div>

          <div className="patient-orders-count">
            <strong>{orders.length}</strong>
            <span>Orders</span>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="patient-orders-message">
            Loading medicine orders...
          </div>
        )}

        {/* Error */}
        {!loading && message && (
          <div className="patient-orders-error">
            {message}
          </div>
        )}

        {/* Empty */}
        {!loading && !message && orders.length === 0 && (
          <div className="patient-orders-empty">

            <div className="patient-orders-empty-icon">
              📦
            </div>

            <h2>No medicine orders yet</h2>

            <p>
              Your medicine orders will appear here after you
              place an order from your prescription.
            </p>

            <Link
              to="/patient-prescriptions"
              className="patient-orders-action"
            >
              View My Prescriptions →
            </Link>

          </div>
        )}

        {/* Orders */}
        {!loading && !message && orders.length > 0 && (
          <div className="patient-orders-list">

            {orders.map((order) => (
              <article
                className="patient-order-card"
                key={order.id}
              >

                <div className="patient-order-top">

                  <div>
                    <span className="patient-order-label">
                      ORDER
                    </span>

                    <h2>
                      Order #{order.id}
                    </h2>

                    <p>
                      {new Date(
                        order.created_at
                      ).toLocaleDateString()}
                    </p>
                  </div>

                  <span
                    className={`patient-order-status ${
                      order.order_status
                        ?.toLowerCase()
                        .replace(/\s+/g, "-")
                    }`}
                  >
                    {order.order_status}
                  </span>

                </div>

                <div className="patient-order-items">

                  {order.items &&
                    order.items.map((item) => (
                      <div
                        className="patient-order-item"
                        key={item.id}
                      >

                        <div className="patient-order-item-icon">
                          💊
                        </div>

                        <div className="patient-order-item-info">
                          <h3>
                            {item.medicine_name}
                          </h3>

                          <p>
                            Quantity: {item.quantity}
                          </p>
                        </div>

                        <div className="patient-order-item-price">
                          ₹
                          {Number(
                            item.price
                          ).toFixed(2)}
                        </div>

                      </div>
                    ))}

                </div>

                <div className="patient-order-bottom">

                  <span>Total Amount</span>

                  <strong>
                    ₹
                    {Number(
                      order.total_amount
                    ).toFixed(2)}
                  </strong>

                </div>

              </article>
            ))}

          </div>
        )}

      </main>
    </div>
  );
}

export default PatientMedicineOrders;