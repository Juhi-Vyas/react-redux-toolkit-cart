import React from "react";
import Cart from "./Cart";

function Header() {
  return (
    <header className="header">
      <div className="logo">MyStore</div>

      <nav className="nav-links">
        <a href="/">Home</a>
        <a href="/">Products</a>
      </nav>

      <Cart/>
    </header>
  );
}

export default Header;