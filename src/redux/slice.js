import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  items: localStorage.getItem("cart")
    ? JSON.parse(localStorage.getItem("cart"))
    : []
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {

    addItem: (state, action) => {
      const cartData = state.items.find(
        ele => ele.id === action.payload.id
      );

      if (cartData) {
        cartData.quantity += 1;
      } else {
        state.items.push({
          ...action.payload,
          quantity: 1
        });
      }

      localStorage.setItem("cart", JSON.stringify(state.items));
    },

    removeItem: (state, action) => {
      const cartData = state.items.find(
        ele => ele.id === action.payload.id
      );

      if (!cartData) return;

      if (cartData.quantity > 1) {
        cartData.quantity -= 1;
      } else {
        state.items = state.items.filter(
          item => item.id !== action.payload.id
        );
      }

      localStorage.setItem("cart", JSON.stringify(state.items));
    }

  }
})

export const { addItem, removeItem } = cartSlice.actions
export default cartSlice.reducer