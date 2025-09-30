import API from "./axiosConfig";

export const registerUser = (formData) => API.post("/auth/v1/signup", formData);

export const loginUser = (formData) => API.post("/auth/v1/login", formData);

export const googleAuth = () => {
    window.location.href = `${import.meta.env.VITE_API_URL}/auth/v1/google-login`; 
};

export const loginWithGoogleToken = (tokenId) => 
    API.post("/auth/v1/google-login", { token: tokenId });


export const getProfile = () => API.get("/auth/profile");