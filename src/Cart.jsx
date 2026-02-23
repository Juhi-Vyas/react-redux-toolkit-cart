import React from "react";
import "./App.css";
import { useSelector } from "react-redux";
import { FaCartShopping } from "react-icons/fa6";

function Cart() {
    const cartSelector = useSelector((state)=>state.cart.items)
    
    return (
    <div className="cart">
      <div className="cart-container">
        <FaCartShopping className="cart-icon"/>
        <span className="cart-badge">{cartSelector.length}</span>
      </div>
    </div>
  );
}

export default Cart;