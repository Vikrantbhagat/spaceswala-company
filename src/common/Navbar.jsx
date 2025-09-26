import { FaHeart, FaBars } from "react-icons/fa";
import { Link, useNavigate } from "react-router-dom";
import React, { useState } from "react";
import { MdOutlineAssignment } from "react-icons/md";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import spaceswalalogo from "./../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

function Navbar() {
      const navigate = useNavigate();

      const [open, setOpen] = useState(false);
      const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };


  return (
    <nav className="flex items-center justify-between px-6 py-1 bg-gradient-to-r from-blue-900 to-gray-500 sticky top-0 z-50">
      <div className="flex items-center space-x-2">
        <img
          src={spaceswalalogo}
          alt="SpacesWala Logo"
          className="sm:h-24 h-20"
        />
       
      </div>

      <div className="flex items-center space-x-6 text-white">
        <button onClick={() => navigate("/PayRent")}
 className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 hover:text-accent-foreground h-10 py-2 bg-white/10 hover:bg-white/40 px-5 rounded-xl backdrop-blur-lg transition text-white">
          Pay Rent
  
        </button>

        <div className="flex items-center gap-1 cursor-pointer hover:text-white/80" onClick={() => navigate("/NotFound")}>
          <FaHeart />
          <span>Saved </span>
        </div>

          <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1 cursor-pointer hover:text-yellow-300"
      >
        <MdOutlineAssignment />
        <span>Packages</span>
        <span className="ml-1">▼</span>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-40 bg-white text-gray-800 rounded-md shadow-lg z-20">
          <ul className="py-2">
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => navigate("/NotFound")}>
              Developers
            </li>
            <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer" onClick={() => navigate("/NotFound")}>
              Brokers
            </li>
          </ul>
        </div>
      )}
    </div>

        <div className="flex items-center gap-1"  onClick={() => navigate("/NotFound")}>
          <span className="font-medium cursor-pointer">Post Property</span>
          <span className="bg-pink-500 text-xs text-white font-bold px-2 py-1 rounded-full">
            FREE
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="p-1 px-2 cursor-pointer rounded-l-2xl rounded-r-2xl gap-1 bg-white flex justify-center items-center" onClick={toggleSidebar}>
            <FaBars className="text-gray-700" />
            <img
              src="https://randomuser.me/api/portraits/men/1.jpg"
              alt="Profile"
              className="w-8 h-8 rounded-full"
            />
          </div>
        </div>
        <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />
      </div>
    </nav>
  );
}

export default Navbar;
