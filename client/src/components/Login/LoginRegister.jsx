import React, { useState } from "react";

// Icons
const ArrowRight = (props) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M5 12h14" strokeWidth="2" strokeLinecap="round" />
    <path d="M13 6l6 6-6 6" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const ArrowLeft = (props) => (
  <svg {...props} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path d="M19 12H5" strokeWidth="2" strokeLinecap="round" />
    <path d="M11 6l-6 6 6 6" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export default function FlipForm() {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <>
      {/* Custom Flip Animations */}
      <style>
        {`
          .flip-container {
            perspective: 1500px;
          }
          .flip-card {
            transform-style: preserve-3d;
            transition: transform 0.8s ease;
          }
          .flip-card.flipped {
            transform: rotateY(180deg);
          }
          .flip-face {
            backface-visibility: hidden;
          }
          .flip-back {
            transform: rotateY(180deg);
          }
        `}
      </style>

      <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
        <div className="flip-container w-full max-w-4xl">
          <div
            className={`flip-card relative w-full h-[550px] rounded-2xl shadow-2xl ${
              isFlipped ? "flipped" : ""
            }`}
          >
            {/* ---------------- FRONT = LOGIN ---------------- */}
            <div className="flip-face absolute inset-0 bg-white flex rounded-2xl">
              {/* LEFT LOGIN FORM */}
              <div className="w-1/2 p-10 flex flex-col justify-center">
                <h1 className="text-4xl font-bold mb-6 text-gray-800">
                  Log In
                </h1>
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-gray-200 rounded-lg p-3 mb-4 w-full focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="bg-gray-200 rounded-lg p-3 mb-4 w-full focus:ring-2 focus:ring-orange-500"
                />

                <button className="w-full bg-orange-500 text-white py-3 rounded-full mt-4 font-semibold hover:bg-orange-600 transition">
                  Log In
                </button>
              </div>

              {/* RIGHT PROMO */}
              <div className="w-1/2 bg-gradient-to-br from-orange-400 to-red-500 text-white rounded-r-2xl flex flex-col items-center justify-center p-10 text-center">
                <h1 className="text-4xl font-bold mb-4">Hello, Friend!</h1>
                <p className="text-lg mb-6">
                  Enter your personal details and start your journey with us
                </p>

                <button
                  onClick={() => setIsFlipped(true)}
                  className="border-2 border-white py-2 px-8 rounded-full text-white font-semibold hover:bg-white hover:text-orange-500 transition flex items-center"
                >
                  Register
                  <ArrowRight className="w-6 h-6 ml-2" />
                </button>
              </div>
            </div>

            {/* ---------------- BACK = REGISTER ---------------- */}
            <div className="flip-face flip-back absolute inset-0 bg-white flex rounded-2xl">
              {/* LEFT PROMO */}
              <div className="w-1/2 bg-gradient-to-br from-red-500 to-orange-400 text-white rounded-l-2xl flex flex-col items-center justify-center p-10 text-center">
                <h1 className="text-4xl font-bold mb-4">Welcome Back!</h1>
                <p className="text-lg mb-6">
                  To keep connected with us please login with your personal
                  info
                </p>

                <button
                  onClick={() => setIsFlipped(false)}
                  className="border-2 border-white py-2 px-8 rounded-full text-white font-semibold hover:bg-white hover:text-red-500 transition flex items-center"
                >
                  <ArrowLeft className="w-6 h-6 mr-2" />
                  Login
                </button>
              </div>

              {/* RIGHT REGISTER FORM */}
              <div className="w-1/2 p-10 flex flex-col justify-center">
                <h1 className="text-4xl font-bold mb-6 text-gray-800">
                  Sign Up
                </h1>

                <input
                  type="text"
                  placeholder="Name"
                  className="bg-gray-200 rounded-lg p-3 mb-4 w-full focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="email"
                  placeholder="Email"
                  className="bg-gray-200 rounded-lg p-3 mb-4 w-full focus:ring-2 focus:ring-orange-500"
                />
                <input
                  type="password"
                  placeholder="Password"
                  className="bg-gray-200 rounded-lg p-3 mb-4 w-full focus:ring-2 focus:ring-orange-500"
                />

                <button className="w-full bg-orange-500 text-white py-3 rounded-full mt-4 font-semibold hover:bg-orange-600 transition">
                  Register
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
