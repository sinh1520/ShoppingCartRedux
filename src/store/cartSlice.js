
import { createSlice } from '@reduxjs/toolkit';

// ===
// INITIAL STATE
// ===
const initialState = {
  // Array of cart items: { id, title, price, image, quantity }
  items: [],
  totalQuantity: 0,
  totalAmount: 0,
};


const calculateTotals = (items) => {
  return items.reduce(
    (totals, cartItem) => {
      totals.totalQuantity += cartItem.quantity;
      totals.totalAmount += cartItem.price * cartItem.quantity;
      return totals;
    },
    { totalQuantity: 0, totalAmount: 0 }
  );
};

// ===
// SLICE DEFINITION
const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // ADD ITEM TO CART
    addToCart: (state, action) => {
      const newItem = action.payload;
      const existingItem = state.items.find(item => item.id === newItem.id);

      if (existingItem) {
        existingItem.quantity++;
      } else {
        state.items.push({
          id: newItem.id,
          title: newItem.title,
          price: newItem.price,
          image: newItem.image,
          quantity: 1, 
        });
      }

      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQuantity;
      state.totalAmount = totals.totalAmount;
    },

    // REMOVE ITEM FROM CART
    removeFromCart: (state, action) => {
      const id = action.payload;
      state.items = state.items.filter(item => item.id !== id);

      const totals = calculateTotals(state.items);
      state.totalQuantity = totals.totalQuantity;
      state.totalAmount = totals.totalAmount;
    },

    // INCREASE ITEM QUANTITY
    increaseQuantity: (state, action) => {
      const id = action.payload;
      // This 'item' is now safe from shadowing the 'item' in calculateTotals.
      const item = state.items.find(i => i.id === id); 

      if (item) {
        item.quantity++;

        const totals = calculateTotals(state.items);
        state.totalQuantity = totals.totalQuantity;
        state.totalAmount = totals.totalAmount;
      }
    },

    // DECREASE ITEM QUANTITY
    decreaseQuantity: (state, action) => {
      const id = action.payload;
      // This 'item' is now safe from shadowing the 'item' in calculateTotals.
      const item = state.items.find(i => i.id === id); 

      if (item) {
        if (item.quantity === 1) {
          state.items = state.items.filter(i => i.id !== id);
        } else {
          item.quantity--;
        }

        const totals = calculateTotals(state.items);
        state.totalQuantity = totals.totalQuantity;
        state.totalAmount = totals.totalAmount;
      }
    },

    // CLEAR ENTIRE CART
    clearCart: (state) => {
      state.items = [];
      state.totalQuantity = 0;
      state.totalAmount = 0;
    },
  },
});

// ===
// SELECTORS

export const selectCartItems = (state) => state.cart.items;
export const selectCartTotalQuantity = (state) => state.cart.totalQuantity;
export const selectCartTotalAmount = (state) => state.cart.totalAmount;
export const selectIsCartEmpty = (state) => state.cart.items.length === 0;
export const selectItemQuantity = (state, productId) => {
  // Inner lambda parameter uses 'pItem' to avoid shadow conflict
  const cartItem = state.cart.items.find(pItem => pItem.id === productId); 
  return cartItem ? cartItem.quantity : 0;
};
export const selectIsInCart = (state, productId) => {
  // Inner lambda parameter uses 'pItem' to avoid shadow conflict
  return state.cart.items.some(pItem => pItem.id === productId);
};

// ===
// EXPORTS

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions;

export default cartSlice.reducer;