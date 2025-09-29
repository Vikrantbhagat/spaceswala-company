// Inside Sidebar component
import React from "react";
import { useNavigate } from "react-router-dom";

export default function Sidebar({ isOpen, onClose }) {
  const navigate = useNavigate();

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        ></div>
      )}

      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-gray-800 text-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="p-4">
          <div className="flex items-center justify-between border-b border-gray-700 pb-4 mb-4">
            <h2 className="text-xl font-bold text-white">Hello 👋</h2>
            <button
              onClick={onClose}
              className="text-2xl text-gray-400 hover:text-white"
            >
              ×
            </button>
          </div>

          {/* Login Box */}
          <div className="flex items-center justify-between p-4 bg-gray-700 rounded-lg">
            <p className="text-sm">
              Login to view your <br />
              <span className="font-bold">Recent Activity</span>
            </p>

            {/* On click, close sidebar and navigate to Register page */}
            <button
              onClick={() => {
                onClose(); // close sidebar
                navigate("/register"); // go to register page
              }}
              className="flex items-center justify-center p-2 bg-blue-600 rounded-full hover:bg-blue-700"
            >
              <span className="text-white text-lg font-bold">»</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
