
import axios from "axios";

const TOKEN_KEY = "pulsework-auth-token";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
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

export const fetchTask = async (taskId) => {
  const response = await api.get(`/tasks/${taskId}`);
  return response.data;
};

export const createTask = async (task, attachment) => {
  const formData = new FormData();
  Object.entries(task).forEach(([key, value]) => {
    formData.append(key, value);
  });
  if (attachment) {
    formData.append("attachment", attachment);
  }

  const response = await api.post("/tasks", formData);
  return response.data;
};

export const updateTask = async (taskId, task) => {
  const response = await api.patch(`/tasks/${taskId}`, task);
  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await api.delete(`/tasks/${taskId}`);
  return response.data;
};

export default api;
