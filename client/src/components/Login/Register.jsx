// src/pages/Register.jsx  (replace your existing file with this)
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { IoHomeOutline, IoBriefcaseOutline, IoLockClosedOutline } from "react-icons/io5";
import { registerUser, googleAuth,loginWithGoogleToken  } from "../../Api/authService.js";
import spaceswalalogo from "../../assets/home/spaceswalalogo.png";
import img2 from "../../assets/login/img2.png";
import { GoogleLogin } from "@react-oauth/google";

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

      const { data } = await registerUser(form); // <-- uses new authService
      // save token to sessionStorage (axiosConfig reads sessionStorage)
      if (data?.token) {
        sessionStorage.setItem("token", data.token);
      }
      alert("Registration successful!");
      navigate("/"); // or navigate("/login") if you prefer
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
            // Send the Google JWT to your backend
            const { credential } = credentialResponse;
            
            // Your backend /auth/v1/google-login endpoint expects the token
            const { data } = await loginWithGoogleToken(credential);

            // Assuming your backend returns user data and a session token
            sessionStorage.setItem("token", data.token); 
            // Save user data if needed, e.g., localStorage.setItem("user", JSON.stringify(data.user));
            
            alert("Google Sign-In Successful!");
            navigate("/dashboard"); // Redirect user after successful login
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

      <style jsx>{`
        @keyframes bg-pan {
          0% {
            background-position: 0% 0%;
          }
          50% {
            background-position: 100% 100%;
          }
          100% {
            background-position: 0% 0%;
          }
        }
        .animate-bg-pan {
          animation: bg-pan 30s linear infinite;
        }
        @keyframes fade-in-up {
          0% {
            opacity: 0;
            transform: translateY(20px);
          }
          100% {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fade-in-up {
          animation: fade-in-up 0.7s ease-out forwards;
        }
      `}</style>

      <div
        className="bg-white rounded-xl shadow-2xl p-4 md:p-8 w-full max-w-xl relative z-10 
                   transform opacity-0 animate-fade-in-up"
      >
        <div className="text-center mb-4">
          <img
            src={spaceswalalogo}
            alt="Spaceswala Logo"
            className="h-10 md:h-12 mx-auto mb-1 transform hover:scale-105 transition-transform duration-300"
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
              <span className="font-semibold mt-0.5 hidden sm:inline">
                Customer
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("broker")}
              className={roleButtonClass("broker")}
            >
              <IoBriefcaseOutline className="text-xl" />
              <span className="font-semibold mt-0.5 hidden sm:inline">
                Broker / Agent
              </span>
            </button>
            <button
              type="button"
              onClick={() => handleRoleChange("admin")}
              className={roleButtonClass("admin")}
            >
              <IoLockClosedOutline className="text-xl" />
              <span className="font-semibold mt-0.5 hidden sm:inline">
                Admin
              </span>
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
            className="w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold py-2.5 rounded-lg shadow-md 
                       hover:shadow-lg hover:from-blue-600 hover:to-teal-600 transition-all duration-300 text-base mt-3
                       transform hover:-translate-y-0.5 hover:scale-[1.01]"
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

        {/* Google Signup - using @react-oauth/google's GoogleLogin component */}
        <div className="flex items-center justify-center">
    <div className="flex items-center justify-center">
                <GoogleLogin
                    onSuccess={handleGoogleSuccess}
                    onError={handleGoogleError}
                    // Use 'signup' if you prefer, but 'signin' is common for authentication
                    useOneTap
                    // This uses your VITE_GOOGLE_CLIENT_ID from the <GoogleOAuthProvider> wrapper
                />
            </div>
        </div>

        {/* Footer */}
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
