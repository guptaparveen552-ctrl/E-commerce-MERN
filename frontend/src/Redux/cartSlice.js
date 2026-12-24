import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  cartItems: localStorage.getItem("cartItems")
    ? JSON.parse(localStorage.getItem("cartItems"))
    : [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {
      const item = action.payload;
      const existItem = state.cartItems.find(
        (cartItem) => cartItem.productId === item.productId
      );

      if (existItem) {
        state.cartItems = state.cartItems.map((cartItem) =>
          cartItem.productId === existItem.productId
            ? {
                ...cartItem,
                quantity: Math.min(
                  Number(cartItem.stock ?? item.stock ?? 1),
                  Number(cartItem.quantity ?? 0) + Number(item.quantity ?? 1)
                )
              }
            : cartItem
        );
      } else {
        state.cartItems.push(item);
      }

      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

    removeItems: (state, action) => {
      state.cartItems = state.cartItems.filter(
        (cartItem) => cartItem.productId !== action.payload
      );
      localStorage.setItem("cartItems", JSON.stringify(state.cartItems));
    },

     clearCart: (state) => {
      state.cartItems = [];
      localStorage.removeItem("cartItems");
    },
  },
});

export const { addToCart, removeItems, clearCart } = cartSlice.actions;
export default cartSlice.reducer;