import React from "react";
import "./App.css";
import { useSelector } from "react-redux";
import { FaCartShopping } from "react-icons/fa6";

function Cart() {
  const cartSelector = useSelector((state) => state.cart.items);

  const totalItems = cartSelector.reduce(
    (count, curr) => count + curr.quantity,
    0
  );

  return (
    <div className="cart">
      <div className="cart-container">
        <FaCartShopping className="cart-icon" />
        <span className="cart-badge">{totalItems}</span>
      </div>
    </div>
  );
}

export default Cart;