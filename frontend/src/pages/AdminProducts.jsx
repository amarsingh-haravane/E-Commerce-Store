import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const AdminProducts = () => {
  const { token } = useAuth();

  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");

  const fetchProducts = async () => {
    try {
      const response = await API.get("/products");

      setProducts(response.data);
    } catch (error) {
      console.error(error);
      setError("Failed to load products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmed) {
      return;
    }

    try {
      await API.delete(`/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts((previousProducts) =>
        previousProducts.filter(
          (product) => product._id !== id
        )
      );
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
          "Failed to delete product"
      );
    }
  };

  return (
    <div>
      <h1>Manage Products</h1>

      <Link to="/admin/products/new">
        <button>
          Add Product
        </button>
      </Link>

      <hr />

      {error && <p>{error}</p>}

      {products.length === 0 ? (
        <p>No products found.</p>
      ) : (
        products.map((product) => (
          <div key={product._id}>
            <img
              src={product.image}
              alt={product.name}
              width="100"
              height="100"
              style={{
                objectFit: "cover",
              }}
            />

            <h2>{product.name}</h2>

            <p>
              Price: ₹{product.price}
            </p>

            <p>
              Stock: {product.stock}
            </p>

            <Link
              to={`/admin/products/edit/${product._id}`}
            >
              <button>
                Edit
              </button>
            </Link>

            {" "}

            <button
              onClick={() =>
                deleteProduct(product._id)
              }
            >
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
};

export default AdminProducts;