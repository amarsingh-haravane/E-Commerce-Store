import { Link } from "react-router-dom";

import { useCart } from "../context/CartContext";

const Cart = () => {
    const {
        cartItems,
        increaseQuantity,
        decreaseQuantity,
        removeFromCart,
        clearCart,
        cartTotal,
    } = useCart();

    if (cartItems.length === 0) {
        return (
            <main className="page-container">

                <div className="cart-empty">

                    <div className="empty-cart-icon">
                        🛒
                    </div>

                    <h1>
                        Your Cart is Empty
                    </h1>

                    <p>
                        Looks like you haven't
                        added anything yet.
                    </p>

                    <Link
                        to="/products"
                        className="continue-shopping-button"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </main>
        );
    }

    return (
        <main className="page-container">

            <div className="cart-header">

                <div>
                    <h1>Your Cart</h1>

                    <p>
                        {cartItems.length}{" "}
                        {cartItems.length === 1
                            ? "item"
                            : "items"}{" "}
                        in your cart
                    </p>
                </div>

            </div>

            <div className="cart-layout">

                {/* Cart Items */}

                <div className="cart-items">

                    {cartItems.map((item) => (

                        <div
                            className="cart-item"
                            key={item._id}
                        >

                            <img
                                src={item.image}
                                alt={item.name}
                                className="cart-item-image"
                            />

                            <div className="cart-item-info">

                                <Link
                                    to={`/products/${item._id}`}
                                >
                                    <h2>
                                        {item.name}
                                    </h2>
                                </Link>

                                <p className="cart-item-price">
                                    ₹{item.price}
                                </p>

                                <div className="cart-item-actions">

                                    <div className="quantity-control">

                                        <button
                                            onClick={() =>
                                                decreaseQuantity(
                                                    item._id
                                                )
                                            }
                                        >
                                            −
                                        </button>

                                        <span>
                                            {item.quantity}
                                        </span>

                                        <button
                                            onClick={() =>
                                                increaseQuantity(
                                                    item._id
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>

                                    <button
                                        className="remove-button"
                                        onClick={() =>
                                            removeFromCart(
                                                item._id
                                            )
                                        }
                                    >
                                        Remove
                                    </button>

                                </div>

                            </div>

                            <div className="cart-item-total">

                                ₹
                                {item.price *
                                    item.quantity}

                            </div>

                        </div>

                    ))}

                    <button
                        className="clear-cart-button"
                        onClick={clearCart}
                    >
                        Clear Cart
                    </button>

                </div>


                {/* Cart Summary */}

                <aside className="cart-summary">

                    <h2>
                        Order Summary
                    </h2>

                    <div className="summary-row">

                        <span>
                            Items
                        </span>

                        <span>
                            {cartItems.length}
                        </span>

                    </div>

                    <div className="summary-row">

                        <span>
                            Subtotal
                        </span>

                        <span>
                            ₹{cartTotal}
                        </span>

                    </div>

                    <div className="summary-row">

                        <span>
                            Shipping
                        </span>

                        <span>
                            Free
                        </span>

                    </div>

                    <div className="summary-divider"></div>

                    <div className="summary-total">

                        <span>
                            Total
                        </span>

                        <span>
                            ₹{cartTotal}
                        </span>

                    </div>

                    <Link
                        to="/checkout"
                        className="checkout-button"
                    >
                        Proceed to Checkout
                    </Link>

                    <Link
                        to="/products"
                        className="continue-shopping-link"
                    >
                        ← Continue Shopping
                    </Link>

                </aside>

            </div>

        </main>
    );
};

export default Cart;