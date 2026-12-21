/**
 * services/api.js - one Axios instance used by every service.
 *  - Adds the JWT token to every request.
 *  - If the server says 401 (expired / invalid token) it tells the app to log out.
 */
import axios from 'axios';
import { TOKEN_KEY, UNAUTHORIZED_EVENT } from '../utils/constants';

const baseURL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

const api = axios.create({ baseURL, timeout: 15000 });

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCall = error.config?.url?.startsWith('/auth/login') || error.config?.url?.startsWith('/auth/register');
    if (error.response?.status === 401 && !isAuthCall) {
      window.dispatchEvent(new CustomEvent(UNAUTHORIZED_EVENT, { detail: error.response.data?.message }));
    }
    return Promise.reject(error);
  }
);

export default api;
