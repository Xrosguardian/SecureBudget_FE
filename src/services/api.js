import axios from "axios";

const API_BASE_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      window.location.reload();
    }
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  register: (userData) => api.post("/register", userData),
  login: (credentials) => api.post("/login", credentials),
};

// Transactions API
export const transactionsAPI = {
  getTransactions: () => api.get("/transactions"),
  createTransaction: (transactionData) =>
    api.post("/transactions", transactionData),
};

// Profile API
export const profileAPI = {
  getProfile: () => api.get("/profile"),
};

// Health check API
export const healthAPI = {
  checkHealth: () => api.get("/health"),
  getDBInfo: () => api.get("/api/db-info"),
};

export default api;
