
import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 10000,
  withCredentials: true,
});

export const registerUser = async (user) => {
  const response = await api.post("/auth/register", user);
  return response.data;
};

export const loginUser = async (credentials) => {
  const response = await api.post("/auth/login", credentials);
  return response.data;
};

export const fetchCurrentUser = async () => {
  const response = await api.get("/auth/me");
  return response.data.user;
};

export const logoutUser = async () => {
  const response = await api.post("/auth/logout");
  return response.data;
};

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

export const fetchAdminUsers = async () => {
  const response = await api.get("/admin/users");
  return response.data;
};

export const updateUserRole = async (userId, role) => {
  const response = await api.patch(`/admin/users/${userId}/role`, { role });
  return response.data.user;
};

export const generateTaskDraft = async (prompt) => {
  const response = await api.post(
    "/ai/task-draft",
    { prompt },
    { timeout: 35000 }
  );
  return response.data.draft;
};

export default api;
