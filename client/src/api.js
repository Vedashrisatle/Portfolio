import axios from 'axios';

// When deployed together on Vercel, API requests default to '/api' on the same domain.
// In local development, it can be overridden with VITE_API_URL or proxied by Vite.
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  withCredentials: true,
});

export default api;
