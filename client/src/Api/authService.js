import API from "./axiosConfig";

// Manual registration
export const registerUser = (formData) => API.post("/auth/v1/signup", formData);

// Manual login
export const loginUser = (formData) => API.post("/auth/v1/login", formData);

// Google login
export const loginWithGoogleToken = (tokenId) =>
  API.post("/auth/v1/google-login", { token: tokenId });

// Get user profile (protected route)
export const getProfile = () => API.get("/auth/v1/profile");
