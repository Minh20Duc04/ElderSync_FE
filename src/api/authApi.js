import axios from "axios";

const API_URL = "http://localhost:2004/user";

export const register = (data) => axios.post(`${API_URL}/register`, data);
export const login = (data) => axios.post(`${API_URL}/login`, data);
export const forgotPassword = (email) =>
  axios.post(`${API_URL}/forgot-password?email=${email}`);
