// src/api/axiosConfig.js
import axios from "axios";

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL, // e.g., http://localhost:5000/api
});

// Attach token automatically (if stored)
API.interceptors.request.use((req) => {
  const token = sessionStorage.getItem("token"); // or localStorage
  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }
  return req;
});

export default API;
