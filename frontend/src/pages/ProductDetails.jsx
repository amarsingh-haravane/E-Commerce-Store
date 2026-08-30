import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import API from "../services/api";
import { useCart } from "../context/CartContext";

const ProductDetails = () => {
    const { id } = useParams();

    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const response =
                    await API.get(
                        `/products/${id}`
                    );

                setProduct(response.data);
            } catch (error) {
                setError(
                    "Product not found"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    if (loading) {
        return (
            <main className="page-container">
                <h2>
                    Loading product...
                </h2>
            </main>
        );
    }

    if (error) {
        return (
            <main className="page-container">
                <h2 className="error-message">
                    {error}
                </h2>

                <Link
                    to="/products"
                    className="back-link"
                >
                    ← Back to Products
                </Link>
            </main>
        );
    }

    return (
        <main className="page-container">

            <Link
                to="/products"
                className="back-link"
            >
                ← Back to Products
            </Link>

            <div className="product-details">

                {/* Product Image */}

                <div className="product-details-image-container">

                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-details-image"
                    />

                </div>

                {/* Product Information */}

                <div className="product-details-info">

                    <p className="product-category">
                        {product.category}
                    </p>

                    <h1>
                        {product.name}
                    </h1>

                    <p className="product-details-price">
                        ₹{product.price}
                    </p>

                    <div className="product-divider"></div>

                    <h3>
                        Description
                    </h3>

                    <p className="product-details-description">
                        {product.description}
                    </p>

                    <div className="product-stock">

                        {product.stock > 0 ? (
                            <span className="in-stock">
                                ✓ In Stock
                            </span>
                        ) : (
                            <span className="out-of-stock">
                                Out of Stock
                            </span>
                        )}

                        <span>
                            {product.stock} available
                        </span>

                    </div>

                    <button
                        className="add-to-cart-button"
                        disabled={product.stock === 0}
                        onClick={() => {
                            addToCart(product);

                            alert(
                                "Product added to cart!"
                            );
                        }}
                    >
                        {product.stock > 0
                            ? "Add to Cart"
                            : "Out of Stock"}
                    </button>

                </div>

            </div>

        </main>
    );
};

export default ProductDetails;