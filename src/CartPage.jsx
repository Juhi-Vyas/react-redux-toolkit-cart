import { useDispatch, useSelector } from "react-redux";
import "./App.css";
import { addItem, removeItem } from "./redux/slice";

function CartPage() {
  const dispatch = useDispatch();
  const cartSelector = useSelector((state) => state.cart.items);

  return (
    <div className="cart-page">
      <h2 className="cart-title">Shopping Cart</h2>

      <div className="cart-container">
        {cartSelector &&
          cartSelector.map((product) => (
            <div className="cart-item" key={product.id}>
              <img
                src={product.thumbnail}
                alt="product"
                className="cart-image"
              />

              <div className="cart-info">
                <h3 className="cart-name">
                  {product.description}
                </h3>

                <p className="stock">In stock</p>

                <div className="quantity-box">
                  <button onClick={()=>dispatch(removeItem(product))}>
                    -
                  </button>

                  <span>{product.quantity}</span>

                  <button onClick={()=>dispatch(addItem(product))}>+</button>
                </div>
              </div>

              <div className="cart-price">₹{(product.price * product.quantity).toFixed(2)}</div>
            </div>
          ))}
      </div>

      <div className="cart-summary">
        Subtotal ({cartSelector.reduce((count,curr) => count += curr.quantity,0)} items) :  
        <strong>
          {
            (cartSelector.reduce((sum, curr) => 
              sum += curr.price * curr.quantity,0)).toFixed(2)
          }
        </strong>
      </div>
    </div>
  );
}

export default CartPage;
