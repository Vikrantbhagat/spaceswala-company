import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import { IoHomeOutline, IoBriefcaseOutline, IoLockClosedOutline } from "react-icons/io5"; // Changed Admin icon to Lock for a smaller set
import spaceswalalogo from "../../assets/home/spaceswalalogo.png";
import img2 from "../../assets/login/img2.png";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    password: "",
    role: "customer",
    address: "",
    city: "",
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
      
      await axios.post("http://localhost:5000/api/auth/register", form);
      alert("Registration Successful! Please log in.");
      navigate("/login");
    } catch (err) {
      console.error(err);
      alert("Registration failed. Please check your details and try again.");
    }
  };

  // 1. Reduced Padding (p-2.5 instead of p-3)
  const inputClass = "w-full border border-gray-200 p-2.5 text-sm rounded-md focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm placeholder-gray-400 text-gray-700 hover:border-blue-300";
  
  // 2. Simplified Role Button Class (smaller vertical padding)
  const roleButtonClass = (role) => 
    `flex-1 flex flex-col items-center py-2 px-1 rounded-lg border-2 text-xs transition-all duration-300 cursor-pointer ${
      form.role === role
        ? "bg-blue-50 text-blue-700 border-blue-500 shadow-sm transform scale-[1.02]"
        : "bg-white text-gray-500 border-gray-200 hover:bg-gray-50 hover:border-blue-200"
    }`;

  return (
    <div className="min-h-screen flex items-center justify-center relative p-3 md:p-6 overflow-hidden">
      {/* Background and Animation (Kept from last version) */}
      <div
        className="absolute inset-0 bg-cover bg-center animate-bg-pan"
        style={{
          backgroundImage: `url(${img2})`,
          filter: "brightness(30%)",
          zIndex: -1,
        }}
      ></div>

      <style jsx>{`
        @keyframes bg-pan {
          0% { background-position: 0% 0%; }
          50% { background-position: 100% 100%; }
          100% { background-position: 0% 0%; }
        }
        .animate-bg-pan {
          animation: bg-pan 30s linear infinite;
        }
        @keyframes fade-in-up {
            0% { opacity: 0; transform: translateY(20px); }
            100% { opacity: 1; transform: translateY(0); }
          }
          .animate-fade-in-up {
            animation: fade-in-up 0.7s ease-out forwards;
          }
      `}</style>

      {/* Form Container: Max-width set to force two-column layout, padding reduced (p-8 instead of p-10) */}
      <div 
        className="bg-white rounded-xl shadow-2xl p-4 md:p-8 w-full max-w-xl relative z-10 
                   transform opacity-0 animate-fade-in-up"
      >
        
        {/* Logo and Header Section: Reduced size (text-2xl/3xl, h-12) and margin (mb-4) */}
        <div className="text-center mb-4">
          <img src={spaceswalalogo} alt="Spaceswala Logo" className="h-10 md:h-12 mx-auto mb-1 transform hover:scale-105 transition-transform duration-300" />
          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            Create Your Spaceswala Account
          </h2>
          <p className="text-sm text-gray-500">
            Find, list, and manage properties with ease.
          </p>
        </div>
        
        {/* Role Selection: Margin reduced (mb-4) */}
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
              <span className="font-semibold mt-0.5 hidden sm:inline">Customer</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("broker")}
              className={roleButtonClass("broker")}
            >
              <IoBriefcaseOutline className="text-xl" />
              <span className="font-semibold mt-0.5 hidden sm:inline">Broker / Agent</span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("admin")}
              className={roleButtonClass("admin")}
            >
              <IoLockClosedOutline className="text-xl" />
              <span className="font-semibold mt-0.5 hidden sm:inline">Admin</span>
            </button>
          </div>
        </div>

        {/* Form Grid: Restored two-column grid on medium screens and up, reduced vertical spacing (space-y-3) */}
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
              name="mobile"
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
              minLength="8"
            />
            <input
              name="address"
              placeholder="Street Address"
              className={inputClass}
              onChange={handleChange}
            />
            <input
              name="city"
              placeholder="City / Locality"
              className={inputClass}
              onChange={handleChange}
            />
          </div>

          {/* Conditional Broker Field */}
          {form.role === "broker" && (
            <input
              name="company"
              placeholder="Company / Agency Name (Required)"
              className={inputClass}
              onChange={handleChange}
              required
            />
          )}

          {/* Submit Button: Reduced vertical padding (py-2.5) */}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold py-2.5 rounded-lg shadow-md 
                       hover:shadow-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-300 text-base mt-3
                       transform hover:-translate-y-0.5 hover:scale-[1.01]"
          >
            Register Account
          </button>
        </form>
        
        {/* Divider and Google Signup: Reduced margin (my-3) and padding (py-2) */}
        <div className="flex items-center my-3">
          <hr className="flex-grow border-gray-200" />
          <span className="px-2 text-gray-500 text-sm font-medium">OR</span>
          <hr className="flex-grow border-gray-200" />
        </div>

        <a
          href="http://localhost:5000/api/auth/google"
          className="flex items-center justify-center gap-2 border border-gray-300 py-2 w-full rounded-lg hover:bg-gray-50 
                     transition-all duration-300 shadow-sm text-sm transform hover:-translate-y-0.5 hover:shadow-lg"
        >
          <FcGoogle className="text-xl" />
          <span className="text-gray-700 font-semibold">Sign up with Google</span>
        </a>
        
        {/* Footer Text: Reduced margin and size (text-xs) */}
        <p className="text-sm text-gray-600 text-center mt-3">
          Already have an account?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-blue-600 font-bold cursor-pointer hover:text-blue-700 hover:underline transition-all duration-300"
          >
            Log in here
          </span>
        </p>

        <p className="text-xs text-gray-400 text-center mt-1">
          By registering, you agree to our Terms & Conditions and Privacy Policy.
        </p>
      </div>
    </div>
  );
}