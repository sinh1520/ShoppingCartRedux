

import { configureStore } from '@reduxjs/toolkit';
import productsReducer from './productsSlice'; 
import cartReducer from './cartSlice';

// ===
// STORE CONFIGURATION
export const store = configureStore({
  reducer: {
    // Each slice gets its own section in the state tree
    products: productsReducer, 
    cart: cartReducer,       
  },
  
  middleware: (getDefaultMiddleware) => 
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});