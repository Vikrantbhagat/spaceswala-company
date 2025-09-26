import React from 'react';
import { FaRegUserCircle, FaTimes, FaUser } from 'react-icons/fa';
import { BsCheckCircle } from 'react-icons/bs';
import { MdOutlineDownload, MdOutlineCreditCard, MdOutlineHome, MdOutlineFolderOpen } from 'react-icons/md';
import { useNavigate } from 'react-router-dom';

export default function Sidebar({ isOpen, onClose }) 

{
    const navigate = useNavigate();
  return (
    <>
      {/* Backdrop for click outside to close */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={onClose}
        ></div>
      )}

      {/* Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-gray-800 text-white z-50 transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-4">
          {/* Profile Header */}
          <div className="flex items-center justify-between border-b border-gray-700 pb-4 mb-4">
            <div className="flex items-center space-x-3">
              <FaRegUserCircle className="text-4xl text-blue-500" />
              <div>
                <h2 className="text-xl font-bold">Hello 👋</h2>
                <div className="flex items-center text-sm font-light mt-1 text-gray-400">
                  <BsCheckCircle className="text-green-500 mr-1" />
                  <span>Easy Contact with sellers</span>
                </div>
                <div className="flex items-center text-sm font-light text-gray-400">
                  <BsCheckCircle className="text-green-500 mr-1" />
                  <span>Personalized experience</span>
                </div>
              </div>
            </div>
            <button onClick={onClose} className="text-2xl text-gray-400 hover:text-white">
              <FaTimes />
            </button>
          </div>

          {/* Login Button */}
          <div className="flex items-center justify-between p-4 bg-gray-800 rounded-lg">
            <div className="flex items-center">
              <FaUser className="text-white mr-3" />
              <p className="text-sm">Login to view your <br /> <span className="font-bold">Recent Activity</span></p>
            </div>
            <button onClick={() => navigate("/login")} className="flex items-center justify-center p-2 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
              <span className="text-white text-lg font-bold">»</span>
            </button>
          </div>

          {/* My Activity Section */}
          <div className="mt-4">
            <h3 className="text-lg font-semibold text-gray-300 mb-4">My Activity</h3>
            <div className="grid grid-cols-4 gap-2 text-center">
              <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
                <MdOutlineHome className="text-2xl mb-1 text-blue-500" />
                <span className="text-sm font-medium">Contacted Properties</span>
                <span className="text-lg font-bold mt-1 text-blue-500">00</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
                <MdOutlineHome className="text-2xl mb-1 text-blue-500" />
                <span className="text-sm font-medium">Seen Properties</span>
                <span className="text-lg font-bold mt-1 text-blue-500">00</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
                <MdOutlineHome className="text-2xl mb-1 text-blue-500" />
                <span className="text-sm font-medium">Saved Properties</span>
                <span className="text-lg font-bold mt-1 text-blue-500">00</span>
              </div>
              <div className="bg-gray-800 p-4 rounded-lg flex flex-col items-center">
                <MdOutlineHome className="text-2xl mb-1 text-blue-500" />
                <span className="text-sm font-medium">Recent Searches</span>
                <span className="text-lg font-bold mt-1 text-blue-500">02</span>
              </div>
            </div>
          </div>
          
{/* Action Items (scrollable) */}
<div className="mt-8 max-h-48 overflow-y-auto pr-2 space-y-4">
  <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineFolderOpen className="text-2xl text-blue-500" />
    <span className="font-semibold">Zero Brokerage Properties</span>
  </a>
  <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">My Transactions</span>
  </a>
  <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">My Reviews</span>
  </a>

  {/* Add more items below, this section will scroll */}
  <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Quick Links</span>
  </a>
  <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">saved </span>
  </a>
   <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Pay Rent</span>
  </a>
   <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Residential Packages </span>
  </a>
   <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Housing Edge </span>
  </a>
   <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Services </span>
  </a>
   <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Housing Advice </span>
  </a>
   <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Unsubsribe Alerts</span>
  </a>
   <a
    href="#"
    className="flex items-center space-x-4 p-3 rounded-lg hover:bg-gray-800 transition-colors"
  >
    <MdOutlineCreditCard className="text-2xl text-blue-500" />
    <span className="font-semibold">Report a Fraud </span>
  </a>
</div>

          
          {/* Download App */}
          <div className="mt-8">
            <a href="#" className="w-full flex items-center justify-center space-x-2 bg-blue-600 hover:bg-blue-700 p-4 rounded-lg transition-colors">
              <MdOutlineDownload className="text-2xl" />
              <span className="font-bold">Download App</span>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}