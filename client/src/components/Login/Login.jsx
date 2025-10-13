import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import spaceswalalogo from "../../assets/home/spaceswalalogo.png";
import img1 from "../../assets/login/img1.png";
import { loginUser, loginWithGoogleToken } from "../../Api/authService";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const redirectByRole = (role) => {
    if (role === "broker") navigate("/brokerpanel");
    else if (role === "customer") navigate("/customerdashboard");
    else if (role === "admin") navigate("/admin");
    else navigate("/");
  };

  // ✅ Manual login
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await loginUser(form);
      if (response?.data?.token && response.data.user) {
        const { token, user } = response.data;
        sessionStorage.setItem("token", token); // store token
        sessionStorage.setItem("role", user.role);
        redirectByRole(user.role);
      } else {
        alert("Login failed: Invalid server response");
      }
    } catch (err) {
      alert(err.response?.data?.message || "Login failed. Try again.");
    }
  };

  // ✅ Google login
  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const { credential } = credentialResponse;
      const response = await loginWithGoogleToken(credential);
      if (response?.data?.token && response.data.user) {
        const { token, user } = response.data;
        sessionStorage.setItem("token", token);
        sessionStorage.setItem("role", user.role);
        redirectByRole(user.role);
      } else {
        alert("Google login failed: Invalid response");
      }
    } catch (err) {
      alert("Google login failed. Try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-3 bg-gradient-to-br from-blue-50 to-blue-300">
      <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl max-w-3xl w-full overflow-hidden">
        {/* Left Image */}
        <div
          className="w-full md:w-1/2 h-48 md:h-auto relative flex items-center justify-center bg-gray-900"
          style={{ minHeight: "400px" }}
        >
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(${img1})`,
              filter: "grayscale(50%) brightness(60%)",
            }}
          />
          <div className="relative z-10 text-center w-full px-6 py-8">
            <h3 className="text-white text-2xl font-extrabold mb-1 drop-shadow-lg">
              Find Your Next Perfect Space
            </h3>
            <p className="text-gray-100 text-sm drop-shadow-md">
              Log in quickly to view saved properties and manage your profile.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center">
          <div className="flex justify-center mb-3">
            <img src={spaceswalalogo} alt="Logo" className="h-10" />
          </div>
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1 text-center">
            Welcome Back!
          </h2>

          {/* Manual Login */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={form.email}
              onChange={handleChange}
              required
              className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
              className="w-full border p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
            <button
              type="submit"
              className="w-full bg-teal-600 text-white py-2.5 rounded-lg hover:bg-teal-700 transition"
            >
              Login
            </button>
          </form>

          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-200" />
            <span className="px-3 text-gray-500 text-xs">OR</span>
            <hr className="flex-grow border-gray-200" />
          </div>

          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={() => alert("Google login failed.")}
            useOneTap
          />
        </div>
      </div>
    </div>
  );
}
