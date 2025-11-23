

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { MOCK_PRODUCTS } from '../data/products'; 

export const fetchProducts = createAsyncThunk(
  'products/fetchProducts', // Action type prefix
  async (_, { rejectWithValue }) => {
    try {
      // Make API call to get products
      const response = await axios.get('https://fakestoreapi.com/products');
      return response.data;
    } catch (error) {
      // If API fails, return mock data as fallback
      console.warn('API fetch failed, using mock data:', error.message);
      return MOCK_PRODUCTS;
    }
  }
);

// ===
// INITIAL STATE

const initialState = {
  items: [],
  loading: false,
  error: null,
};

// ===
// SLICE DEFINITION

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setProducts: (state, action) => {
      state.items = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
        state.error = null;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

// ===
// SELECTORS: Functions to select data from state

export const selectAllProducts = (state) => state.products.items;
export const selectProductsLoading = (state) => state.products.loading;
export const selectProductsError = (state) => state.products.error;
export const selectProductById = (state, productId) => {
  return state.products.items.find(product => product.id === productId);
};
export const selectProductsCount = (state) => state.products.items.length;

// ===
// EXPORTS
// =======
export const { clearError, setProducts } = productsSlice.actions;
export default productsSlice.reducer;