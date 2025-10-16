import axios from "axios";

const API_URL = "http://localhost:8085/auth";

export const login = async (username, password, role) => {
  const response = await axios.post(`${API_URL}/login`, { username, password, role });
  localStorage.setItem("token", response.data.token);
  localStorage.setItem("userRole", response.data.role);
  localStorage.setItem("userId", response.data.userId);
  return response.data;
};

export const signup = async (username, email, password, role) => {
  return axios.post(`${API_URL}/signup`, { username, email, password, role });
};

export const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("userRole");
  localStorage.removeItem("userId");
};

export const getCurrentUser = () => {
  return {
    token: localStorage.getItem("token"),
    role: localStorage.getItem("userRole"),
    userId: localStorage.getItem("userId")
  };
};
