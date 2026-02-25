import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

export const fetchProducts = createAsyncThunk("product", async () => {
  const res = await fetch("https://dummyjson.com/products");
  const data = await res.json();
  // console.log(data)
  return data.products;
});

const initialState = {
  items: [],
  status: undefined,
  error: null,
};

const productSlice = createSlice({
  name: "products",
  initialState,
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        ((state.status = "succeeded"), (state.items = action.payload));
      });
  },
});

export default productSlice.reducer;
