import React from "react";
import Cart from "./Cart";

function Header() {
  return (
    <header className="header">
      <div className="logo">MyStore</div>

      <nav className="nav-links">
<<<<<<< HEAD
        <a href="/">Home</a>
        <a href="/">Products</a>
=======
        <Link to='/'>Home</Link>
        <Link to="/products">Products</Link>
>>>>>>> a20c2f4 (Added item's quantity, Subtotal feature, created home page)
      </nav>

      <Cart/>
    </header>
  );
}

export default Header;