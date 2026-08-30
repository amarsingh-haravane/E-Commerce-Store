import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const OrderDetails = () => {
  const { id } = useParams();

  const { token } = useAuth();

  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await API.get(
          `/orders/${id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOrder(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
            "Failed to load order"
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrder();
    }
  }, [id, token]);

  if (loading) {
    return (
      <main className="page-container">
        <h2>Loading order...</h2>
      </main>
    );
  }

  if (error) {
    return (
      <main className="page-container">
        <div className="order-error">
          {error}
        </div>
      </main>
    );
  }

  if (!order) {
    return (
      <main className="page-container">
        <h2>Order not found</h2>
      </main>
    );
  }

  return (
    <main className="page-container">

      {/* Header */}

      <div className="order-details-header">

        <div>
          <p className="order-label">
            Order Details
          </p>

          <h1>
            Order #{order._id}
          </h1>

          {order.createdAt && (
            <p className="order-date">
              Placed on{" "}
              {new Date(
                order.createdAt
              ).toLocaleDateString()}
            </p>
          )}
        </div>

        <Link
          to="/my-orders"
          className="back-orders-link"
        >
          ← My Orders
        </Link>

      </div>


      {/* Status */}

      <div className="order-status-grid">

        <div className="status-card">

          <span className="status-card-label">
            Payment
          </span>

          <strong
            className={
              order.isPaid
                ? "status-success"
                : "status-pending"
            }
          >
            {order.isPaid
              ? "✓ Paid"
              : "Not Paid"}
          </strong>

        </div>


        <div className="status-card">

          <span className="status-card-label">
            Delivery
          </span>

          <strong
            className={
              order.isDelivered
                ? "status-success"
                : "status-pending"
            }
          >
            {order.isDelivered
              ? "✓ Delivered"
              : "Not Delivered"}
          </strong>

        </div>


        <div className="status-card">

          <span className="status-card-label">
            Payment Method
          </span>

          <strong>
            {order.paymentMethod}
          </strong>

        </div>

      </div>


      <div className="order-details-layout">

        {/* Left */}

        <div className="order-main-content">

          {/* Shipping */}

          <section className="order-section">

            <h2>
              Shipping Address
            </h2>

            <div className="shipping-address">

              <p>
                {order.shippingAddress.address}
              </p>

              <p>
                {order.shippingAddress.city},{" "}
                {order.shippingAddress.postalCode}
              </p>

              <p>
                {order.shippingAddress.country}
              </p>

            </div>

          </section>


          {/* Items */}

          <section className="order-section">

            <h2>
              Order Items
            </h2>

            <div className="order-items">

              {order.orderItems.map(
                (item) => (

                  <div
                    className="order-item"
                    key={item.product}
                  >

                    <img
                      src={item.image}
                      alt={item.name}
                      className="order-item-image"
                    />

                    <div className="order-item-info">

                      <h3>
                        {item.name}
                      </h3>

                      <p>
                        ₹{item.price} ×{" "}
                        {item.quantity}
                      </p>

                    </div>

                    <strong>
                      ₹
                      {item.price *
                        item.quantity}
                    </strong>

                  </div>

                )
              )}

            </div>

          </section>

        </div>


        {/* Right Summary */}

        <aside className="order-summary">

          <h2>
            Order Summary
          </h2>

          <div className="order-summary-row">

            <span>
              Items Price
            </span>

            <span>
              ₹{order.itemsPrice}
            </span>

          </div>

          <div className="order-summary-row">

            <span>
              Shipping
            </span>

            <span>
              ₹{order.shippingPrice}
            </span>

          </div>

          <div className="order-summary-divider"></div>

          <div className="order-summary-total">

            <span>
              Total
            </span>

            <span>
              ₹{order.totalPrice}
            </span>

          </div>

        </aside>

      </div>

    </main>
  );
};

export default OrderDetails;