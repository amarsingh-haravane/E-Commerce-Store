import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const MyOrders = () => {
  const { token } = useAuth();

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await API.get(
          "/orders/myorders",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setOrders(response.data);
      } catch (error) {
        setError(
          error.response?.data?.message ||
          "Failed to load orders"
        );
      } finally {
        setLoading(false);
      }
    };

    if (token) {
      fetchOrders();
    }
  }, [token]);

  if (!token) {
    return (
      <main className="page-container">
        <div className="orders-empty">
          <h2>Please login to see your orders.</h2>

          <Link
            to="/login"
            className="primary-button"
          >
            Login
          </Link>
        </div>
      </main>
    );
  }

  if (loading) {
    return (
      <main className="page-container">
        <h2>Loading orders...</h2>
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

  return (
    <main className="page-container">

      <div className="orders-header">
        <div>
          <p className="order-label">
            Account
          </p>

          <h1>My Orders</h1>

          <p className="orders-subtitle">
            View and track all your orders.
          </p>
        </div>

        <Link
          to="/products"
          className="secondary-button"
        >
          Continue Shopping
        </Link>
      </div>


      {orders.length === 0 ? (

        <div className="orders-empty">

          <div className="empty-icon">
            🛍️
          </div>

          <h2>
            No orders yet
          </h2>

          <p>
            You haven't placed any orders yet.
          </p>

          <Link
            to="/products"
            className="primary-button"
          >
            Start Shopping
          </Link>

        </div>

      ) : (

        <div className="orders-list">

          {orders.map((order) => (

            <div
              className="order-card"
              key={order._id}
            >

              <div className="order-card-top">

                <div>

                  <span className="order-card-label">
                    Order
                  </span>

                  <h2>
                    #{order._id}
                  </h2>

                </div>

                <span className="order-date-badge">
                  {new Date(
                    order.createdAt
                  ).toLocaleDateString()}
                </span>

              </div>


              <div className="order-card-info">

                <div>
                  <span>
                    Total
                  </span>

                  <strong>
                    ₹{order.totalPrice}
                  </strong>
                </div>


                <div>
                  <span>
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


                <div>
                  <span>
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

              </div>


              <div className="order-card-bottom">

                <div className="order-products-preview">

                  <div className="order-product-images">

                    {order.orderItems?.slice(0, 4).map((item) => (
                      <img
                        key={item.product}
                        src={item.image}
                        alt={item.name}
                        className="order-product-thumbnail"
                        title={item.name}
                      />
                    ))}

                  </div>

                  <span>
                    {order.orderItems?.length || 0}{" "}
                    {order.orderItems?.length === 1
                      ? "item"
                      : "items"}
                  </span>

                </div>

                <Link
                  to={`/orders/${order._id}`}
                  className="view-order-button"
                >
                  View Order →
                </Link>

              </div>

            </div>

          ))}

        </div>

      )}

    </main>
  );
};

export default MyOrders;