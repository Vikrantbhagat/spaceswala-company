import API from "./axiosConfig";

// ✅ Register user
export const registerUser = (userData) => API.post("/auth/signup", userData);

// ✅ Manual login
export const loginUser = (credentials) => API.post("/auth/login", credentials);

// ✅ Google login
export const loginWithGoogleToken = (tokenId) =>
  API.post("/auth/google-login", { token: tokenId });

// ✅ Get user profile
export const getProfile = () => API.get("/auth/profile");


// ✅ Auth utilities
export const isAuthenticated = () => !!sessionStorage.getItem("token");

export const getUserInfo = () => {
  try {
    const token = sessionStorage.getItem("token");
    const role = sessionStorage.getItem("role");
    const user = JSON.parse(sessionStorage.getItem("user") || "{}");
    return { token, role, user };
  } catch {
    return { token: null, role: null, user: null };
  }
};
