import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import API from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

const Checkout = () => {
  const navigate = useNavigate();

  const {
    cartItems,
    cartTotal,
    clearCart,
  } = useCart();

  const { token } = useAuth();

  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postalCode, setPostalCode] =
    useState("");
  const [country, setCountry] = useState("");

  const [error, setError] = useState("");

  const shippingPrice = 0;

  const totalPrice =
    cartTotal + shippingPrice;

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!token) {
      navigate("/login");
      return;
    }

    if (cartItems.length === 0) {
      setError("Your cart is empty");
      return;
    }

    try {
      const orderItems =
        cartItems.map((item) => ({
          product: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        }));

      const response = await API.post(
        "/orders",
        {
          orderItems,

          shippingAddress: {
            address,
            city,
            postalCode,
            country,
          },

          paymentMethod: "COD",

          itemsPrice: cartTotal,

          shippingPrice,

          totalPrice,
        },
        {
          headers: {
            Authorization:
              `Bearer ${token}`,
          },
        }
      );

      clearCart();

      navigate(
        `/orders/${response.data._id}`
      );

    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Failed to create order"
      );
    }
  };

  if (cartItems.length === 0) {
    return (
      <main className="page-container">

        <div className="checkout-empty">

          <h1>
            Your Cart is Empty
          </h1>

          <p>
            Add some products before
            proceeding to checkout.
          </p>

          <Link
            to="/products"
            className="checkout-back-button"
          >
            Continue Shopping
          </Link>

        </div>

      </main>
    );
  }

  return (
    <main className="page-container">

      <div className="checkout-header">

        <h1>
          Checkout
        </h1>

        <p>
          Complete your order
        </p>

      </div>

      {error && (
        <div className="checkout-error">
          {error}
        </div>
      )}

      <div className="checkout-layout">

        {/* Shipping Form */}

        <div className="checkout-form-card">

          <h2>
            Shipping Information
          </h2>

          <form
            onSubmit={handleSubmit}
          >

            <div className="form-group">

              <label>
                Address
              </label>

              <input
                type="text"
                value={address}
                onChange={(e) =>
                  setAddress(
                    e.target.value
                  )
                }
                placeholder="Enter your address"
                required
              />

            </div>

            <div className="form-row">

              <div className="form-group">

                <label>
                  City
                </label>

                <input
                  type="text"
                  value={city}
                  onChange={(e) =>
                    setCity(
                      e.target.value
                    )
                  }
                  placeholder="Enter city"
                  required
                />

              </div>

              <div className="form-group">

                <label>
                  Postal Code
                </label>

                <input
                  type="text"
                  value={postalCode}
                  onChange={(e) =>
                    setPostalCode(
                      e.target.value
                    )
                  }
                  placeholder="Postal code"
                  required
                />

              </div>

            </div>

            <div className="form-group">

              <label>
                Country
              </label>

              <input
                type="text"
                value={country}
                onChange={(e) =>
                  setCountry(
                    e.target.value
                  )
                }
                placeholder="Enter country"
                required
              />

            </div>

            <div className="payment-method">

              <h3>
                Payment Method
              </h3>

              <div className="payment-option">

                <input
                  type="radio"
                  checked
                  readOnly
                />

                <span>
                  Cash on Delivery
                </span>

              </div>

            </div>

            <button
              type="submit"
              className="place-order-button"
            >
              Place Order
            </button>

          </form>

        </div>


        {/* Order Summary */}

        <aside className="checkout-summary">

          <h2>
            Order Summary
          </h2>

          <div className="checkout-products">

            {cartItems.map((item) => (

              <div
                className="checkout-product"
                key={item._id}
              >

                <img
                  src={item.image}
                  alt={item.name}
                />

                <div>

                  <h3>
                    {item.name}
                  </h3>

                  <p>
                    Qty: {item.quantity}
                  </p>

                </div>

                <strong>
                  ₹
                  {item.price *
                    item.quantity}
                </strong>

              </div>

            ))}

          </div>

          <div className="checkout-summary-row">

            <span>
              Subtotal
            </span>

            <span>
              ₹{cartTotal}
            </span>

          </div>

          <div className="checkout-summary-row">

            <span>
              Shipping
            </span>

            <span>
              Free
            </span>

          </div>

          <div className="checkout-summary-divider"></div>

          <div className="checkout-total">

            <span>
              Total
            </span>

            <span>
              ₹{totalPrice}
            </span>

          </div>

        </aside>

      </div>

    </main>
  );
};

export default Checkout;