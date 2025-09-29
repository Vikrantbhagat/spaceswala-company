import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FcGoogle } from "react-icons/fc";
import img1 from "../../assets/login/img1.png" 
import spaceswalalogo from "../../assets/home/spaceswalalogo.png"; 

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", form);
      localStorage.setItem("token", res.data.token);
      alert("Login successful!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert("Login failed. Please verify your credentials.");
    }
  };

  // Input Class - Consistent size (p-3)
  const inputClass = "w-full border border-gray-200 p-2.5 text-base rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 shadow-sm placeholder-gray-500 text-gray-700 hover:border-blue-300";
  
  // Primary Button Class - Reduced vertical padding (py-2.5)
  const primaryButtonClass = "w-full bg-gradient-to-r from-blue-500 to-teal-500 text-white font-bold py-2.5 rounded-lg shadow-lg hover:shadow-xl hover:from-blue-600 hover:to-teal-600 transition-all duration-300 text-lg transform hover:-translate-y-0.5 hover:scale-[1.01] mt-3";

  return (
    <div className="min-h-screen flex items-center justify-center relative p-3 overflow-hidden bg-gradient-to-br from-blue-50 to-blue-300">
      
      {/* Animation Styles */}
      <style jsx>{`
        @keyframes slide-in-bottom {
            0% { opacity: 0; transform: translateY(30px); } /* Reduced slide distance */
            100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in-scale {
            0% { opacity: 0; transform: scale(0.98); } /* Less scaling */
            100% { opacity: 1; transform: scale(1); }
        }
        .animate-slide-in-bottom {
            animation: slide-in-bottom 0.7s ease-out forwards;
        }
        .animate-fade-in-scale {
            animation: fade-in-scale 0.7s ease-out forwards;
        }
      `}</style>
      
      {/* Form Container: Reduced max-width (max-w-4xl -> max-w-3xl) and overall padding (p-3) */}
      <div className="flex flex-col md:flex-row bg-white rounded-2xl shadow-2xl overflow-hidden max-w-3xl w-full z-10 animate-fade-in-scale opacity-0"> 
        
        {/* Left Side Image / Illustration - Height Reduction */}
        <div 
            className="w-full md:w-1/2 h-48 md:h-auto relative flex items-center justify-center bg-gray-900 animate-slide-in-bottom opacity-0"
            style={{ minHeight: '400px' }} // Reduced from 500px to 400px
        >
            {/* Image container: Adjusted grayscale and brightness for better visibility at smaller size */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                    backgroundImage: `url(${img1})`,
                    filter: 'grayscale(50%) brightness(60%)', // Fine-tuned filter
                }}
            ></div>
            
            {/* Text Overlay: Reduced text size and margin */}
            <div className="relative z-10 text-center w-full px-6 py-8">
                <h3 className="text-white text-2xl font-extrabold mb-1 leading-tight drop-shadow-lg">
                    Find Your Next Perfect Space
                </h3>
                <p className="text-gray-100 text-sm drop-shadow-md">
                    Log in quickly to view saved properties and manage your profile.
                </p>
            </div>
        </div>

        {/* Right Side Form - Vertical Spacing Reduction */}
        <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-center animate-slide-in-bottom opacity-0 animation-delay-200">
          
          <div className="flex justify-center mb-3"> {/* Reduced margin */}
              <img src={spaceswalalogo} alt="Spaceswala Logo" className="h-10 transform hover:scale-105 transition-transform duration-300" /> {/* Reduced logo height */}
          </div>

          <h2 className="text-2xl md:text-3xl font-extrabold text-gray-900 mb-1 text-center"> {/* Reduced text size */}
            Welcome Back!
          </h2>
          <p className="text-center text-gray-600 mb-5 text-base"> {/* Reduced text size and margin */}
            Seamlessly connect to your Spaceswala profile.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3"> {/* Reduced space-y */}
            <input
              name="email"
              type="email"
              placeholder="Email Address"
              className={inputClass}
              onChange={handleChange}
              required
            />
            <input
              name="password"
              type="password"
              placeholder="Password"
              className={inputClass}
              onChange={handleChange}
              required
            />
            
            <div className="text-right pt-0.5">
                <a href="#" className="text-xs text-blue-600 hover:text-blue-700 hover:underline transition-colors"> 
                    Forgot Password?
                </a>
            </div>

            {/* Login Button (Blue/Teal) */}
            <button
              type="submit"
              className={primaryButtonClass} 
            >
              Secure Login
            </button>
          </form>

          {/* Divider: Reduced vertical margin */}
          <div className="flex items-center my-4">
            <hr className="flex-grow border-gray-200" />
            <span className="px-3 text-gray-500 font-medium text-xs">OR</span> {/* Reduced text size */}
            <hr className="flex-grow border-gray-200" />
          </div>

          {/* Google Login: Reduced padding and text size */}
          <a
            href="http://localhost:5000/api/auth/google"
            className="flex items-center justify-center gap-2 border border-gray-300 rounded-lg py-2.5 w-full hover:bg-gray-50 
                       transition-all duration-300 shadow-sm text-sm transform hover:-translate-y-0.5 hover:shadow-md"
          >
            <FcGoogle className="text-xl" />
            <span className="text-gray-700 font-semibold">Sign in with Google</span>
          </a>

          {/* Register Redirect: Reduced vertical margin */}
          <p className="text-xs text-gray-600 text-center mt-3">
            New to Spaceswala?{" "}
            <span
              onClick={() => navigate("/register")}
              className="text-blue-600 font-bold cursor-pointer hover:text-blue-700 hover:underline transition-colors" 
            >
              Create an account
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}