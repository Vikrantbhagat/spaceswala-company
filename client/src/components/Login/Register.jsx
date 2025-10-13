// src/pages/Register.jsx
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  IoHomeOutline,
  IoBriefcaseOutline,
  IoLockClosedOutline,
} from "react-icons/io5";
import { registerUser, loginWithGoogleToken } from "../../Api/authService.js";
import spaceswalalogo from "../../assets/home/spaceswalalogo.png";
import img2 from "../../assets/login/img2.png";
import { GoogleLogin } from "@react-oauth/google";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    phoneNumber: "",
    password: "",
    role: "customer",
    location: "",
    company: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleRoleChange = (role) => {
    setForm({ ...form, role });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (form.role === "broker" && !form.company) {
        alert("Please enter your Company / Agency Name.");
        return;
      }

      const { data } = await registerUser(form);

      if (data?.token) {
        sessionStorage.setItem("token", data.token);
      }

      // ✅ Alert without refreshing
      alert("Registration successful!");

      // ✅ Smooth redirect to login page (no page reload)
      navigate("/login", { replace: true });
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message ||
          "Registration failed. Please check your details and try again."
      );
    }
  };

  const handleGoogleSuccess = async (credentialResponse) => {
    try {
      const { credential } = credentialResponse;
      const { data } = await loginWithGoogleToken(credential);

      sessionStorage.setItem("token", data.token);
      alert("Google Sign-In Successful!");
      navigate("/login");
    } catch (err) {
      console.error("Google login failed:", err);
      alert("Google login failed. Please try again.");
    }
  };

  const handleGoogleError = () => {
    console.log("Google Login Failed");
    alert("Google Login failed.");
  };

  const inputClass =
    "w-full border border-gray-200 p-2.5 text-sm rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm placeholder-gray-400 text-gray-700 hover:border-blue-300";

  const roleButtonClass = (role) =>
    `flex-1 flex flex-col items-center py-2 px-1 rounded-lg border-2 text-xs transition-all duration-300 cursor-pointer ${
      form.role === role
        ? "bg-blue-50 text-blue-700 border-blue-500 shadow-sm transform scale-[1.02]"
        : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:border-blue-200"
    }`;

  return (
    <div className="min-h-screen flex items-center justify-center relative p-3 md:p-6 overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center animate-bg-pan"
        style={{
          backgroundImage: `url(${img2})`,
          filter: "brightness(30%)",
          zIndex: -1,
        }}
      ></div>

      <div className="bg-white rounded-xl shadow-2xl p-4 md:p-8 w-full max-w-xl relative z-10 animate-fade-in-up">
        <div className="text-center mb-4">
          <img
            src={spaceswalalogo}
            alt="Spaceswala Logo"
            className="h-10 md:h-12 mx-auto mb-1"
          />
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Create Your Spaceswala Account
          </h2>
          <p className="text-sm text-gray-500">
            Find, list, and manage properties with ease.
          </p>
        </div>

        {/* Role Selection */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            I am registering as:
          </label>
          <div className="flex gap-2 md:gap-4">
            <button
              type="button"
              onClick={() => handleRoleChange("customer")}
              className={roleButtonClass("customer")}
            >
              <IoHomeOutline className="text-xl" />
              <span className="hidden sm:inline">Customer</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("broker")}
              className={roleButtonClass("broker")}
            >
              <IoBriefcaseOutline className="text-xl" />
              <span className="hidden sm:inline">Broker / Agent</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("admin")}
              className={roleButtonClass("admin")}
            >
              <IoLockClosedOutline className="text-xl" />
              <span className="hidden sm:inline">Admin</span>
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <input
              name="name"
              placeholder="Full Name"
              className={inputClass}
              onChange={handleChange}
              required
            />
            <input
              name="email"
              placeholder="Email Address"
              type="email"
              className={inputClass}
              onChange={handleChange}
              required
            />
            <input
              name="phoneNumber"
              placeholder="Mobile Number"
              type="tel"
              className={inputClass}
              onChange={handleChange}
              required
            />
            <input
              name="password"
              placeholder="Password"
              type="password"
              className={inputClass}
              onChange={handleChange}
              required
              minLength="6"
            />
            <input
              name="location"
              placeholder="City / Locality"
              className={inputClass}
              onChange={handleChange}
            />
          </div>

          {form.role === "broker" && (
            <input
              name="company"
              placeholder="Company / Agency Name (Required)"
              className={inputClass}
              onChange={handleChange}
              required
            />
          )}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold py-2.5 rounded-lg mt-3"
          >
            Register Account
          </button>
        </form>

        {/* Divider */}
        <div className="flex items-center my-3">
          <hr className="flex-grow border-gray-200" />
          <span className="px-2 text-gray-500 text-sm font-medium">OR</span>
          <hr className="flex-grow border-gray-200" />
        </div>

        {/* Google Login */}
        <div className="flex justify-center">
          <GoogleLogin
            onSuccess={handleGoogleSuccess}
            onError={handleGoogleError}
            useOneTap
          />
        </div>

        <p className="text-sm text-gray-600 text-center mt-3">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 font-bold cursor-pointer"
          >
            Log in here
          </span>
        </p>
      </div>
    </div>
  );
}
