import { create } from 'zustand';
import API from '../lib/api';

export const useShopStore = create((set) => ({
  shops: [],
  nearbyShops: [],
  loading: false,
  error: null,

  fetchShops: async (params = {}) => {
    set({ loading: true });
    try {
      const response = await API.get('/shops', { params });
      set({ shops: response.data.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },

  fetchNearbyShops: async (lat, lng, distance = 5) => {
    set({ loading: true });
    try {
      const response = await API.get('/shops', {
        params: { lat, lng, distance }
      });
      set({ nearbyShops: response.data.data, loading: false });
    } catch (error) {
      set({ error: error.message, loading: false });
    }
  },
}));
