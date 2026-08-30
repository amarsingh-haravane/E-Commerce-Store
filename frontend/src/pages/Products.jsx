import { useEffect, useState } from "react";

import API from "../services/api";
import ProductCard from "../components/ProductCard";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response =
                    await API.get("/products");

                setProducts(response.data);
            } catch (error) {
                setError(
                    "Failed to load products"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    if (loading) {
        return (
            <main className="page-container">
                <h2>Loading products...</h2>
            </main>
        );
    }

    if (error) {
        return (
            <main className="page-container">
                <h2 className="error-message">
                    {error}
                </h2>
            </main>
        );
    }

    return (
        <main className="page-container">

            <div className="products-header">

                <div>
                    <h1>Our Products</h1>

                    <p>
                        Discover our latest products
                    </p>
                </div>

                <span>
                    {products.length} products
                </span>

            </div>

            {products.length === 0 ? (
                <div className="empty-state">

                    <h2>
                        No products available
                    </h2>

                    <p>
                        Check back later for new
                        products.
                    </p>

                </div>
            ) : (
                <div className="product-grid">

                    {products.map((product) => (
                        <ProductCard
                            key={product._id}
                            product={product}
                        />
                    ))}

                </div>
            )}

        </main>
    );
};

export default Products;