import axios from 'axios';

// Backend-ready Axios instance configured for future Node/Express + MongoDB REST API
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach JWT token automatically when backend authentication is active
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('tgs_auth_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Global response interceptor for 401 token expiration handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error?.response?.status === 401) {
      localStorage.removeItem('tgs_auth_token');
    }
    return Promise.reject(error);
  }
);

export const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';
export const IS_MOCK_MODE = import.meta.env.VITE_USE_MOCK !== 'false';

export default api;
