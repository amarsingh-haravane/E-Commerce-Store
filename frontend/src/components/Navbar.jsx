import { Link } from "react-router-dom";

import { useAuth } from "../context/AuthContext";
import { useCart } from "../context/CartContext";

const Navbar = () => {
    const { user, logout } = useAuth();
    const { cartCount } = useCart();

    return (
        <nav className="navbar">

            {/* Brand */}
            <Link
                to="/"
                className="navbar-brand"
            >
                UnoMarket
            </Link>

            {/* Main navigation */}
            <div className="navbar-navigation">

                <Link
                    to="/products"
                    className="navbar-link"
                >
                    Products
                </Link>

                <Link
                    to="/cart"
                    className="navbar-link"
                >
                    Cart ({cartCount})
                </Link>

                {user && (
                    <Link
                        to="/my-orders"
                        className="navbar-link"
                    >
                        My Orders
                    </Link>
                )}

                {user?.isAdmin && (
                    <Link
                        to="/admin"
                        className="navbar-link"
                    >
                        Admin
                    </Link>
                )}

            </div>

            {/* Right side */}
            <div className="navbar-user">

                {user ? (
                    <>
                        <span className="welcome-text">
                            Welcome, {user.name}
                        </span>

                        <button
                            className="logout-button"
                            onClick={logout}
                        >
                            Logout
                        </button>
                    </>
                ) : (
                    <>
                        <Link
                            to="/login"
                            className="login-button"
                        >
                            Login
                        </Link>

                        <Link
                            to="/register"
                            className="register-button"
                        >
                            Register
                        </Link>
                    </>
                )}

            </div>

        </nav>
    );
};

export default Navbar;