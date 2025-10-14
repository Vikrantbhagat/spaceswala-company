import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api", // backend API
});

// ✅ Attach JWT token from sessionStorage
API.interceptors.request.use(
  (config) => {
    const token = sessionStorage.getItem("token"); // use sessionStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default API;
