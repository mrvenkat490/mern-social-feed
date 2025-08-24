// src/api.js
import axios from "axios";

const API_URL = "http://localhost:5000/api/auth";

// Login request
export const login = async (email, password) => {
  return await axios.post(
    `${API_URL}/login`,
    { email, password },
    { withCredentials: true }
  );
};

// Register request
export const register = async (username, email, password) => {
  return await axios.post(
    `${API_URL}/register`,
    { username, email, password },
    { withCredentials: true }
  );
};

// Get profile (protected route)
export const getProfile = async () => {
  return await axios.get(`${API_URL}/profile`, { withCredentials: true });
};

// Logout (optional)
export const logout = async () => {
  return await axios.post(`${API_URL}/logout`, {}, { withCredentials: true });
};
