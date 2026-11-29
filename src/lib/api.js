
import axios from "axios";

const api = axios.create({
  baseURL: "https://jsonplaceholder.typicode.com",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch mock tasks
export const fetchTasks = async () => {
  const response = await api.get("/todos", {
    params: {
      _limit: 6,
    },
  });

  return response.data;
};

export default api;
