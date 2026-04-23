import { create } from 'zustand';
import API from '../lib/api';

export const useProductStore = create((set) => ({
  products: [],
  trendingProducts: [],
  loading: false,
  error: null,

  fetchProducts: async (params = {}) => {
    set({ loading: true });
    try {
      const response = await API.get('/products', { params });
      set({ products: response.data.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchTrendingProducts: async () => {
    set({ loading: true });
    try {
      // For now, we search for 'all' to get some products as trending
      const response = await API.get('/search', {
        params: { q: 'all' }
      });
      set({ trendingProducts: response.data.data.products, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));
