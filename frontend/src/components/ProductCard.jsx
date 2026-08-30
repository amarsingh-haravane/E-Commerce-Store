import { Link } from "react-router-dom";

const ProductCard = ({ product }) => {
    return (
        <div className="product-card">

            <Link
                to={`/products/${product._id}`}
            >
                <div className="product-image-container">

                    <img
                        src={product.image}
                        alt={product.name}
                        className="product-image"
                    />

                </div>
            </Link>

            <div className="product-info">

                <p className="product-category">
                    {product.category}
                </p>

                <Link
                    to={`/products/${product._id}`}
                >
                    <h2 className="product-name">
                        {product.name}
                    </h2>
                </Link>

                <p className="product-description">
                    {product.description}
                </p>

                <div className="product-bottom">

                    <span className="product-price">
                        ₹{product.price}
                    </span>

                    <Link
                        to={`/products/${product._id}`}
                        className="view-product-button"
                    >
                        View
                    </Link>

                </div>

            </div>

        </div>
    );
};

export default ProductCard;