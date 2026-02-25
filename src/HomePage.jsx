import React from "react";
import { Link } from "react-router";
// import "./HomePage.css";

function HomePage() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Welcome to MyStore</h1>
          <p>
            Discover premium beauty and lifestyle products at the best prices.
          </p>
          <Link to="/products" className="hero-btn">
            Shop Now
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="feature-card">
          <h3>🚚 Fast Delivery</h3>
          <p>Get your products delivered quickly and safely.</p>
        </div>

        <div className="feature-card">
          <h3>💳 Secure Payments</h3>
          <p>100% secure and trusted payment methods.</p>
        </div>

        <div className="feature-card">
          <h3>⭐ Top Quality</h3>
          <p>Only premium and verified products available.</p>
        </div>
      </section>

      <section className="preview">
  <h2>Trending Products</h2>
  <div className="preview-grid">
    <div className="preview-card">Lipstick</div>
    <div className="preview-card">Perfume</div>
    <div className="preview-card">Mascara</div>
  </div>
</section>

    </div>
  );
}

export default HomePage;