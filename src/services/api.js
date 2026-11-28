import axios from "axios";

// Single place to configure the backend API URL
export const BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3002";

const api = axios.create({
  baseURL: BASE_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      (error.code === "ERR_NETWORK"
        ? `Cannot reach the server at ${BASE_URL}. Is JSON Server running?`
        : error.response?.status === 404
        ? "Resource not found (404)."
        : error.message || "An unexpected network error occurred.");
    return Promise.reject(new Error(message));
  }
);

export default api;
