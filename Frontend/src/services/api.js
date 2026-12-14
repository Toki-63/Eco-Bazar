import axios from 'axios';
import { tokenStorage } from './tokenStorage.js';

// Centralised Axios instance. Base URL comes from Vite env (see .env.example).
export const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL, timeout: 15000 });

api.interceptors.request.use((cfg) => {
  const t = tokenStorage.get();
  if (t) cfg.headers.Authorization = `Bearer ${t}`; // ASSUMPTION: Bearer token scheme
  return cfg;
});
// Normalise errors so UI code only deals with { message }.
api.interceptors.response.use((r) => r, (e) => Promise.reject({ message: e.response?.data?.message || e.message, status: e.response?.status }));
