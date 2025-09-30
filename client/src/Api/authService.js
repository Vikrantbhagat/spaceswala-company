// src/api/authService.js
import API from "./axiosConfig";

// Register new user
export const registerUser = (formData) => API.post("/auth/register", formData);

// Login user
export const loginUser = (formData) => API.post("/auth/login", formData);

// Google Auth (redirect flow handled in backend)
export const googleAuth = () => {
  // For Vite projects, use import.meta.env; for CRA, ensure process.env is available and variable is prefixed with REACT_APP_
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/google`;
};

// Get user profile
export const getProfile = () => API.get("/auth/profile");