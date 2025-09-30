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
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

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
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (

    <nav className="flex items-center justify-between px-6 sm:px-8 py-3 bg-gradient-to-r from-blue-900 to-gray-600 sticky top-0 z-50 shadow-md">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src={spaceswalalogo}
          alt="SpacesWala Logo"
          className="sm:h-16 h-12"
        />
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center space-x-8 text-white font-semibold text-lg">
        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-2 hover:text-yellow-300 transition-colors"
        >
          <FaHome size={20} /> Home

    <nav className="flex items-center justify-between px-4 sm:px-8 py-3 bg-gradient-to-r from-blue-900 to-gray-600 sticky top-0 z-50 shadow-md">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img src={spaceswalalogo} alt="SpacesWala Logo" className="h-12 sm:h-16 md:h-20" />
      </div>

      {/* Desktop Menu */}
      <div className="hidden lg:flex items-center space-x-6 text-white font-semibold text-base xl:text-lg">
        <button onClick={() => navigate("/homepage")} className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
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

                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 text-sm" onClick={() => { navigate("/properties/plots"); setOpenDropdown(null); }}>
                  <FaCity className="text-blue-600" /> Plots
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 text-sm" onClick={() => { navigate("/rowhouse"); setOpenDropdown(null); }}>
                  <FaWarehouse className="text-green-600" /> Row Houses
                </li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2 text-sm" onClick={() => { navigate("/apartment"); setOpenDropdown(null); }}>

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
          <HiOutlineGlobeAlt size={20} /> Services

        <button onClick={() => navigate("/services")} className="flex items-center gap-2 hover:text-yellow-300 transition-colors">
          <HiOutlineGlobeAlt size={18} /> Services

        </button>

        <button
          onClick={() => navigate("/blog")}
          className="flex items-center gap-2 hover:text-yellow-300 transition-colors"
        >
          <FaBlog size={20} /> Blog
        </button>

        {/* Packages Dropdown */}
        <div className="relative" ref={packagesRef}>
          <button
            onClick={() =>
              setOpenDropdown(openDropdown === "packages" ? null : "packages")
            }
            className="flex items-center gap-2 cursor-pointer hover:text-yellow-300 transition-colors"
          >

            <MdOutlineAssignment size={20} /> Packages{" "}
            <span className="ml-1">▼</span>

            <MdOutlineAssignment size={18} /> Packages <span className="ml-1">▼</span>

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

                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => { navigate("/developers"); setOpenDropdown(null); }}>Developers</li>
                <li className="px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm" onClick={() => { navigate("/brokers"); setOpenDropdown(null); }}>Brokers</li>

              </ul>
            </div>
          )}
        </div>

        {/* Post Property */}

        <div
          className="flex items-center gap-2 hover:text-yellow-300 cursor-pointer"
          onClick={() => navigate("/post-property")}
        >
          <span className="text-lg">Post Property</span>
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
=======
        <div className="flex items-center gap-2 hover:text-yellow-300 cursor-pointer" onClick={() => navigate("/post-property")}>
          <span className="text-sm xl:text-base">Post Property</span>
          <span className="bg-pink-600 text-xs text-white font-bold px-2 py-1 rounded-full">FREE</span>
        </div>

        {/* Saved */}
        <div className="flex items-center gap-2 cursor-pointer hover:text-yellow-300 transition-colors" onClick={() => navigate("/saved")}>
          <FaHeart size={16} /> <span>Saved</span>
        </div>

        {/* Pay Rent */}
        <button onClick={() => navigate("/pay-rent")} className="inline-flex items-center justify-center gap-2 text-sm xl:text-base font-medium h-10 xl:h-11 py-2 bg-white/10 hover:bg-white/40 px-4 xl:px-6 rounded-xl backdrop-blur-lg transition text-white">

          Pay Rent
        </button>
      </div>


      {/* Sidebar Toggle (Visible on ALL screens) */}
      <div className="flex items-center gap-3">
        {/* Hamburger */}
        <button
          className="p-2 rounded-lg bg-white text-gray-700 hover:shadow-md transition"
          onClick={toggleSidebar}
        >
          <FaBars size={22} />
        </button>

        {/* Profile/Login Avatar */}
        <img
          src="https://randomuser.me/api/portraits/men/1.jpg"
          alt="Profile"
          className="w-9 h-9 rounded-full border-2 border-white cursor-pointer"
          onClick={toggleSidebar}
        />
      </div>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

        {/* Profile + Sidebar */}
        <div className="flex items-center gap-2">
          <div className="p-1 px-3 cursor-pointer rounded-2xl bg-white flex justify-center items-center gap-2 hover:shadow-lg transition" onClick={toggleSidebar}>
            <FaBars className="text-gray-700" />
            <img src="https://randomuser.me/api/portraits/men/1.jpg" alt="Profile" className="w-8 h-8 rounded-full" />
          </div>
        </div>
        <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      </div>

      {/* Mobile Hamburger */}
      <div className="lg:hidden flex items-center">
        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-white">
          <FaBars size={24} />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="absolute top-16 left-0 w-full bg-white text-gray-900 shadow-lg rounded-b-xl lg:hidden z-40">
          <ul className="flex flex-col gap-3 py-4 px-6">
            <li onClick={() => { navigate("/"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><FaHome /> Home</li>
            <li onClick={() => { navigate("/properties/plots"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><FaCity /> Plots</li>
            <li onClick={() => { navigate("/rowhouse"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><FaWarehouse /> Row Houses</li>
            <li onClick={() => { navigate("/apartment"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><FaBuilding /> Apartments</li>
            <li onClick={() => { navigate("/services"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><HiOutlineGlobeAlt /> Services</li>
            <li onClick={() => { navigate("/developers"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><MdOutlineAssignment /> Developers</li>
            <li onClick={() => { navigate("/brokers"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><MdOutlineAssignment /> Brokers</li>
            <li onClick={() => { navigate("/post-property"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700">Post Property <span className="bg-pink-600 text-xs text-white font-bold px-2 py-1 rounded-full ml-2">FREE</span></li>
            <li onClick={() => { navigate("/saved"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700 flex items-center gap-2"><FaHeart /> Saved</li>
            <li onClick={() => { navigate("/pay-rent"); setIsMobileMenuOpen(false); }} className="cursor-pointer hover:text-blue-700">Pay Rent</li>
          </ul>
        </div>
      )}

    </nav>
  );
}

export default Navbar;
