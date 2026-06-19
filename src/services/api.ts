import axios, { AxiosError } from 'axios';

const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:4000';

export const api = axios.create({
  baseURL: `${BASE_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Attach a fake bearer token from localStorage (demo auth — json-server does not
// actually validate this, but it mirrors how a real fullstack API call would look)
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('autolux_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('autolux_token');
      localStorage.removeItem('autolux_user');
    }
    return Promise.reject(error);
  }
);

export default api;
