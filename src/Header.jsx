import React from "react";
import Cart from "./Cart";
import { Link } from "react-router";

function Header() {
  return (
    <header className="header">
      <div className="logo">MyStore</div>

      <nav className="nav-links">
        <Link to='/'>Home</Link>
        <Link to="/products">Products</Link>
      </nav>

      <Cart/>
    </header>
  );
}

export default Header;