import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:9099/api',
});

// Add a request interceptor to include the token in headers
API.interceptors.request.use((config) => {
  const authStorage = localStorage.getItem('auth-storage');
  if (authStorage) {
    const { state } = JSON.parse(authStorage);
    if (state.token) {
      config.headers.Authorization = `Bearer ${state.token}`;
    }
  }
  return config;
});

export default API;
