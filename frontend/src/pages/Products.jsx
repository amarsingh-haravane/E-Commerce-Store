import { useEffect, useState } from "react";
import API from "../services/api";
import ProductCard from "../components/ProductCard";

const Products = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");
    const [sort, setSort] = useState("default");

    useEffect(() => {
        const fetchProducts = async () => {
            try {
                const response = await API.get("/products");
                setProducts(response.data);
            } catch (error) {
                setError("Failed to load products");
            } finally {
                setLoading(false);
            }
        };

        fetchProducts();
    }, []);

    const categories = [
        "All",
        ...new Set(products.map((product) => product.category)),
    ];

    let filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase())
    );

    if (category !== "All") {
        filteredProducts = filteredProducts.filter(
            (product) => product.category === category
        );
    }

    if (sort === "price-low") {
        filteredProducts = [...filteredProducts].sort(
            (a, b) => a.price - b.price
        );
    }

    if (sort === "price-high") {
        filteredProducts = [...filteredProducts].sort(
            (a, b) => b.price - a.price
        );
    }

    if (sort === "name") {
        filteredProducts = [...filteredProducts].sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }

    if (loading) {
        return <h2>Loading products...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <main className="page-container">

            <div className="products-header">
                <div>
                    <p className="product-label">Shop</p>
                    <h1>Products</h1>
                    <p className="products-subtitle">
                        Find the products you are looking for.
                    </p>
                </div>
            </div>

            {/* Search and filters */}
            <div className="product-filters">

                <input
                    type="text"
                    placeholder="Search products..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="search-input"
                />

                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="filter-select"
                >
                    {categories.map((item) => (
                        <option key={item} value={item}>
                            {item}
                        </option>
                    ))}
                </select>

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="filter-select"
                >
                    <option value="default">Sort: Default</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="name">Name: A to Z</option>
                </select>

            </div>

            {/* Result count */}
            <div className="products-result-count">
                Showing {filteredProducts.length} of {products.length} products
            </div>

            {/* Products */}
            {filteredProducts.length === 0 ? (
                <div className="products-empty">
                    <h2>No products found</h2>
                    <p>
                        Try changing your search or category filter.
                    </p>
                </div>
            ) : (
                <div className="product-grid">
                    {filteredProducts.map((product) => (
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