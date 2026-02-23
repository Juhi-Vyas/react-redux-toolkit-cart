import React, { useEffect } from "react";
import "./App.css";
import { useDispatch, useSelector } from "react-redux";
import { addItem, removeItem } from "./redux/slice";
import { fetchProducts } from "./redux/apiSlice"
import { MdDelete } from "react-icons/md";

// const productList = [
//   { id: 1, name: "Laptop", price: 50000 },
//   { id: 2, name: "Phone", price: 20000 },
//   { id: 3, name: "Headphones", price: 2000 },
// ];

function Products() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchProducts());
  }, []);

  const productSelector = useSelector((state) => state.products.items);
  // console.log(productSelector)
  const cartSelector = useSelector((state)=>state.cart.items)
  return (
    <div className="products">
      <div className="grid">
        {productSelector.length &&
          productSelector.map((product) => (
            <div key={product.id} className="product-card">
              <img src={product.thumbnail} alt="" />
              <div className="title">{product.title}</div>
              <div className="brand">{product.brand}</div>
              <div className="price">₹{product.price}</div>
              <div className="rating">⭐{product.rating}</div>

              <div className="btn-group">
                
                {
                  cartSelector.find(cartItem => cartItem.id == product.id) ? <button
                  className="add-item disabled"
                >
                  Added in Cart
                </button>
                :
                <button
                  className="add-item"
                  onClick={() => dispatch(addItem(product))}
                >
                  Add to Cart
                </button>
                }

                <button
                  className="remove-item"
                  onClick={() => dispatch(removeItem(product))}
                >
                  <MdDelete />
                </button>
              </div>
            </div>
          ))}
      </div>

      {/* <div className="product-card">
        <h4>Laptop</h4>
        <p>₹40000</p>
        <button onClick={()=>dispatch(addItem(1))}>Add to Cart</button>
      </div> */}
    </div>
  );
}

export default Products;
