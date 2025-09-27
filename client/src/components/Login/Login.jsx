import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Login failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-96 space-y-4">
        <h2 className="text-2xl font-bold">Login</h2>
        <input name="email" placeholder="Email" type="email" className="border p-2 w-full" onChange={handleChange} required />
        <input name="password" placeholder="Password" type="password" className="border p-2 w-full" onChange={handleChange} required />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded w-full">
          Login
        </button>
        <a href="http://localhost:5000/api/auth/google">
          <button type="button" className="bg-red-500 text-white px-4 py-2 rounded w-full mt-2">
            Sign in with Google
          </button>
        </a>
      </form>
    </div>
  );
}
