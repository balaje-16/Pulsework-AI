
import axios from "axios";

const TOKEN_KEY = "pulsework-auth-token";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registerUser = async (user) => {
  const response = await api.post("/auth/register", user);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const saveAuthToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token);
};

export const hasAuthToken = () => Boolean(localStorage.getItem(TOKEN_KEY));

export const fetchTasks = async () => {
  const response = await api.get("/tasks", {
    params: {
      limit: 6,
    },
  });

  return response.data;
};

export const createTask = async (task) => {
  const response = await api.post("/tasks", task);
  return response.data;
};

export default api;
