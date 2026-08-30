import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

import API from "../services/api";
import { useAuth } from "../context/AuthContext";

const AdminProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const { token } = useAuth();

  const [name, setName] = useState("");
  const [description, setDescription] =
    useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [stock, setStock] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isEditMode = Boolean(id);

  useEffect(() => {
    if (!isEditMode) {
      return;
    }

    const fetchProduct = async () => {
      try {
        setLoading(true);

        const response = await API.get(
          `/products/${id}`
        );

        const product = response.data;

        setName(product.name);
        setDescription(product.description);
        setPrice(product.price);
        setImage(product.image);
        setCategory(product.category);
        setStock(product.stock);
      } catch (error) {
        console.error(error);

        setError(
          "Failed to load product"
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, isEditMode]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    try {
      const productData = {
        name,
        description,
        price: Number(price),
        image,
        category,
        stock: Number(stock),
      };

      if (isEditMode) {
        await API.put(
          `/products/${id}`,
          productData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      } else {
        await API.post(
          "/products",
          productData,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
      }

      navigate("/admin/products");
    } catch (error) {
      console.error(error);

      setError(
        error.response?.data?.message ||
          "Failed to save product"
      );
    }
  };

  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div>
      <h1>
        {isEditMode
          ? "Edit Product"
          : "Add Product"}
      </h1>

      {error && <p>{error}</p>}

      <form onSubmit={handleSubmit}>
        <div>
          <label>
            Product Name
          </label>

          <br />

          <input
            type="text"
            value={name}
            onChange={(e) =>
              setName(e.target.value)
            }
            required
          />
        </div>

        <br />

        <div>
          <label>
            Description
          </label>

          <br />

          <textarea
            value={description}
            onChange={(e) =>
              setDescription(e.target.value)
            }
            required
          />
        </div>

        <br />

        <div>
          <label>
            Price
          </label>

          <br />

          <input
            type="number"
            min="0"
            value={price}
            onChange={(e) =>
              setPrice(e.target.value)
            }
            required
          />
        </div>

        <br />

        <div>
          <label>
            Image URL
          </label>

          <br />

          <input
            type="text"
            value={image}
            onChange={(e) =>
              setImage(e.target.value)
            }
            required
          />
        </div>

        <br />

        <div>
          <label>
            Category
          </label>

          <br />

          <input
            type="text"
            value={category}
            onChange={(e) =>
              setCategory(e.target.value)
            }
            required
          />
        </div>

        <br />

        <div>
          <label>
            Stock
          </label>

          <br />

          <input
            type="number"
            min="0"
            value={stock}
            onChange={(e) =>
              setStock(e.target.value)
            }
            required
          />
        </div>

        <br />

        <button type="submit">
          {isEditMode
            ? "Update Product"
            : "Create Product"}
        </button>
      </form>
    </div>
  );
};

export default AdminProductForm;