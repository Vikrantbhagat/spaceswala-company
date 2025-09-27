import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Register() {
  const [form, setForm] = useState({ name: "", email: "", password: "", role: "customer" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/auth/register", form);
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-lg shadow-lg w-96 space-y-4">
        <h2 className="text-2xl font-bold">Register</h2>
        <input name="name" placeholder="Full Name" className="border p-2 w-full" onChange={handleChange} required />
        <input name="email" placeholder="Email" type="email" className="border p-2 w-full" onChange={handleChange} required />
        <input name="password" placeholder="Password" type="password" className="border p-2 w-full" onChange={handleChange} required />

        <select name="role" className="border p-2 w-full" onChange={handleChange}>
          <option value="customer">Customer</option>
          <option value="broker">Broker</option>
          <option value="admin">Admin</option>
        </select>

        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded w-full">
          Register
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
