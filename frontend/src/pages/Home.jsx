import { Link } from "react-router-dom";

const Home = () => {
  return (
    <main className="home-page">

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">

          <p className="hero-label">
            WELCOME TO UnoMarket
          </p>

          <h1>
            Everything you need,
            <br />
            all in one place.
          </h1>

          <p className="hero-description">
            Discover quality products at great prices.
            Shop easily, securely, and get your favorites
            delivered to your doorstep.
          </p>

          <div className="hero-buttons">
            <Link
              to="/products"
              className="primary-button"
            >
              Shop Now →
            </Link>

            <Link
              to="/products"
              className="secondary-button"
            >
              Explore Products
            </Link>
          </div>

        </div>

        <div className="hero-card">

          <div className="hero-card-icon">
            🛍️
          </div>

          <h2>
            Quality Products
          </h2>

          <p>
            Find products you'll love.
          </p>

        </div>
      </section>


      {/* Features */}
      <section className="features-section">

        <div className="feature-card">
          <div className="feature-icon">
            🚚
          </div>

          <h3>
            Fast Delivery
          </h3>

          <p>
            Get your orders delivered quickly
            and safely.
          </p>
        </div>


        <div className="feature-card">
          <div className="feature-icon">
            🔒
          </div>

          <h3>
            Secure Shopping
          </h3>

          <p>
            Your account and orders are protected.
          </p>
        </div>


        <div className="feature-card">
          <div className="feature-icon">
            ⭐
          </div>

          <h3>
            Quality Products
          </h3>

          <p>
            Carefully selected products for you.
          </p>
        </div>


        <div className="feature-card">
          <div className="feature-icon">
            💬
          </div>

          <h3>
            Easy Support
          </h3>

          <p>
            We're here whenever you need help.
          </p>
        </div>

      </section>


      {/* CTA */}
      <section className="home-cta">

        <div>
          <p className="order-label">
            READY TO SHOP?
          </p>

          <h2>
            Find something you'll love.
          </h2>

          <p>
            Browse our collection and discover
            your next favorite product.
          </p>
        </div>

        <Link
          to="/products"
          className="primary-button"
        >
          Browse Products →
        </Link>

      </section>

    </main>
  );
};

export default Home;