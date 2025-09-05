// src/api/taskApi.js
import axios from "axios";

const API_URL = "http://localhost:2004/tasks";

const getToken = () => {
  let token = localStorage.getItem("token");
  if (!token) {
    console.warn("💡 Token chưa có trong localStorage!");
  } else {
    console.log("💡 Token lấy ra từ localStorage:", token);
  }
  return token?.startsWith("Bearer ") ? token : `Bearer ${token}`;
};

// Lấy tất cả tasks
export const getAllTasks = async () => {
  try {
    const res = await axios.get(`${API_URL}/getAll`, {
      headers: { Authorization: getToken() },
    });
    return res.data;
  } catch (err) {
    console.error("❌ getAllTasks error:", err.response || err.message);
    throw err;
  }
};

// Lấy task theo ID
export const getTaskById = async (taskId) => {
  try {
    const res = await axios.get(`${API_URL}/getById/${taskId}`, {
      headers: { Authorization: getToken() },
    });
    return res.data;
  } catch (err) {
    console.error("❌ getTaskById error:", err.response || err.message);
    throw err;
  }
};

// Tạo task mới
export const createTask = async (taskData) => {
  try {
    const res = await axios.post(`${API_URL}/create`, taskData, {
      headers: { Authorization: getToken() },
    });
    return res.data;
  } catch (err) {
    console.error("❌ createTask error:", err.response || err.message);
    throw err;
  }
};

// Cập nhật task
export const updateTask = async (taskId, taskData) => {
  try {
    const res = await axios.put(`${API_URL}/update/${taskId}`, taskData, {
      headers: { Authorization: getToken() },
    });
    return res.data;
  } catch (err) {
    console.error("❌ updateTask error:", err.response || err.message);
    throw err;
  }
};

// Xóa task
export const deleteTask = async (taskId) => {
  try {
    const res = await axios.delete(`${API_URL}/delete/${taskId}`, {
      headers: { Authorization: getToken() },
    });
    return res.data;
  } catch (err) {
    console.error("❌ deleteTask error:", err.response || err.message);
    throw err;
  }
};
