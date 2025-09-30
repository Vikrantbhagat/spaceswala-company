import {
  FaHeart,
  FaBars,
  FaHome,
  FaBuilding,
  FaWarehouse,
  FaCity,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import React, { useState, useRef, useEffect } from "react";
import { MdOutlineAssignment } from "react-icons/md";
import { HiOutlineGlobeAlt } from "react-icons/hi";
import { FaBlog } from "react-icons/fa";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

function Navbar() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const propertiesRef = useRef(null);
  const packagesRef = useRef(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        propertiesRef.current &&
        !propertiesRef.current.contains(event.target) &&
        packagesRef.current &&
        !packagesRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="flex items-center justify-between px-6 sm:px-8 py-3 bg-blue-900 sticky top-0 z-50 shadow-md">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src={spaceswalalogo}
          alt="SpacesWala Logo"
          className="h-12 sm:h-16 md:h-20"
        />
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center space-x-6 text-white font-semibold text-base xl:text-lg">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 hover:text-yellow-300 transition-colors"
        >
          <FaHome size={18} /> Home
        </button>

        {/* Properties Dropdown */}
        <div className="relative" ref={propertiesRef}>
          <button
            onClick={() =>
              setOpenDropdown(
                openDropdown === "properties" ? null : "properties"
              )
            }
            className="flex items-center gap-2 cursor-pointer hover:text-yellow-300 transition-colors"
          >
            <FaBuilding size={18} /> Properties <span className="ml-1">▼</span>
          </button>

          {openDropdown === "properties" && (
            <div className="absolute right-0 mt-3 w-44 bg-white text-gray-800 rounded-xl shadow-xl z-20">
              <ul className="py-2">
                <li
                  className="px-5 py-3 hover:bg-gray-100 cursor-pointer flex items-center gap-3 text-base"
                  onClick={() => {
                    navigate("/properties/plots");
                    setOpenDropdown(null);
                  }}
                >
                  <FaCity className="text-blue-600" /> Plots
                </li>
                <li
                  className="px-5 py-3 hover:bg-gray-100 cursor-pointer flex items-center gap-3 text-base"
                  onClick={() => {
                    navigate("/rowhouse");
                    setOpenDropdown(null);
                  }}
                >
                  <FaWarehouse className="text-green-600" /> Row Houses
                </li>
                <li
                  className="px-5 py-3 hover:bg-gray-100 cursor-pointer flex items-center gap-3 text-base"
                  onClick={() => {
                    navigate("/apartment");
                    setOpenDropdown(null);
                  }}
                >
                  <FaBuilding className="text-purple-600" /> Apartments
                </li>
              </ul>
            </div>
          )}
        </div>

        <button
          onClick={() => navigate("/services")}
          className="flex items-center gap-2 hover:text-yellow-300 transition-colors"
        >
          <HiOutlineGlobeAlt size={18} /> Services
        </button>

        <button
          onClick={() => navigate("/blog")}
          className="flex items-center gap-2 hover:text-yellow-300 transition-colors"
        >
          <FaBlog size={18} /> Blog
        </button>

        {/* Packages Dropdown */}
        <div className="relative" ref={packagesRef}>
          <button
            onClick={() =>
              setOpenDropdown(openDropdown === "packages" ? null : "packages")
            }
            className="flex items-center gap-2 cursor-pointer hover:text-yellow-300 transition-colors"
          >
            <MdOutlineAssignment size={18} /> Packages{" "}
            <span className="ml-1">▼</span>
          </button>

          {openDropdown === "packages" && (
            <div className="absolute right-0 mt-3 w-44 bg-white text-gray-800 rounded-xl shadow-xl z-20">
              <ul className="py-2">
                <li
                  className="px-5 py-3 hover:bg-gray-100 cursor-pointer text-base"
                  onClick={() => {
                    navigate("/developers");
                    setOpenDropdown(null);
                  }}
                >
                  Developers
                </li>
                <li
                  className="px-5 py-3 hover:bg-gray-100 cursor-pointer text-base"
                  onClick={() => {
                    navigate("/brokers");
                    setOpenDropdown(null);
                  }}
                >
                  Brokers
                </li>
              </ul>
            </div>
          )}
        </div>

        {/* Post Property */}
        <div
          className="flex items-center gap-2 hover:text-yellow-300 cursor-pointer"
          onClick={() => navigate("/post-property")}
        >
          <span className="text-base">Post Property</span>
          <span className="bg-pink-600 text-xs text-white font-bold px-2 py-1 rounded-full">
            FREE
          </span>
        </div>

        {/* Saved */}
        <div
          className="flex items-center gap-2 cursor-pointer hover:text-yellow-300 transition-colors"
          onClick={() => navigate("/saved")}
        >
          <FaHeart size={18} /> <span>Saved</span>
        </div>

        {/* Pay Rent */}
        <button
          onClick={() => navigate("/pay-rent")}
          className="inline-flex items-center justify-center gap-2 text-base font-medium h-11 py-2 bg-white/10 hover:bg-white/40 px-6 rounded-xl backdrop-blur-lg transition text-white"
        >
          Pay Rent
        </button>
      </div>

      {/* Sidebar Toggles */}
      <div className="flex items-center">
        {/* Hamburger - visible on large screens */}
        <button
          className="hidden lg:flex items-center p-2 rounded-lg bg-white text-gray-700 hover:shadow-md transition mr-3"
          onClick={toggleSidebar}
        >
          <FaBars size={22} />
        </button>

        {/* User Avatar - visible on mobile */}
        <img
          src="https://randomuser.me/api/portraits/men/1.jpg"
          alt="Profile"
          className="w-9 h-9 rounded-full border-2 border-white cursor-pointer lg:hidden"
          onClick={toggleSidebar}
        />
      </div>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </nav>
  );
}

export default Navbar;
