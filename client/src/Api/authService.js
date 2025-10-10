// src/Api/authService.js
import API from "./axiosConfig";

// Normal registration
export const registerUser = (formData) => API.post("/auth/v1/signup", formData);

// Normal login
export const loginUser = (formData) => API.post("/auth/v1/login", formData);

// Google login redirect
export const googleAuth = () => {
  window.location.href = `${import.meta.env.VITE_API_URL}/auth/v1/google-login`;
};

// Login with Google token
export const loginWithGoogleToken = (tokenId) =>
  API.post("/auth/v1/google-login", { token: tokenId });

// Get profile
export const getProfile = () => API.get("/auth/profile");
