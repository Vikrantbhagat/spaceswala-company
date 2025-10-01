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
  
  // REQUIRED STATE: Tracks if the user has scrolled down
  const [scrolled, setScrolled] = useState(false);

  const propertiesRef = useRef(null);
  const packagesRef = useRef(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // REQUIRED EFFECT: Scroll detection logic for dynamic color/background switching
  useEffect(() => {
    const handleScroll = () => {
      // Sets 'scrolled' to true if window scroll is past 80px
      setScrolled(window.scrollY > 80);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Effect to handle closing dropdowns on outside click (kept existing logic)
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

  // DYNAMIC STYLE VARIABLES (This is your if/else logic)
  // At top (not scrolled) -> White text over dark background
  // Scrolled -> Dark text over light glass background
  const baseTextColor = scrolled ? "text-gray-800" : "text-white";
  const hoverTextColor = scrolled ? "hover:text-blue-600" : "hover:text-blue-400";
  const avatarBorderColor = scrolled ? "border-gray-800" : "border-white";
  
  // Navbar appearance: Transparent at top, glass/shadow when scrolled
  const navbarClasses = scrolled 
    ? "bg-white/80 backdrop-blur-md shadow-xl" 
    : "bg-transparent shadow-none";

  // Helper component for standard menu items
  const MenuItem = ({ to, icon: Icon, label }) => (
    <button
      onClick={() => navigate(to)}
      // DYNAMIC COLORS APPLIED HERE
      className={`flex items-center gap-2 transition-colors ${baseTextColor} ${hoverTextColor}`}
    >
      <Icon size={18} /> {label}
    </button>
  );

  return (
    // Applies dynamic navbar background, blur, and shadow
    <nav className={`flex items-center justify-between px-6 sm:px-8 py-3 sticky top-0 z-50 transition-all duration-300 ${navbarClasses}`}>
      {/* Logo will also need dynamic color if the logo itself is a solid color */}
      <div className="flex items-center space-x-2">
        <img
          src={spaceswalalogo}
          alt="SpacesWala Logo"
          className="h-12 sm:h-16 md:h-20 cursor-pointer"
          onClick={() => navigate("/")}
        />
      </div>

      {/* Desktop Menu - Dynamic text color container */}
      <div
        className={`hidden lg:flex items-center space-x-6 font-semibold text-base xl:text-lg`}
      >
        {/* Home */}
        <MenuItem to="/" icon={FaHome} label="Home" />

        {/* Properties Dropdown */}
        <div className="relative" ref={propertiesRef}>
          <button
            onClick={() =>
              setOpenDropdown(
                openDropdown === "properties" ? null : "properties"
              )
            }
            // DYNAMIC COLORS APPLIED HERE
            className={`flex items-center gap-2 cursor-pointer transition-colors ${baseTextColor} ${hoverTextColor}`}
          >
            <FaBuilding size={18} /> Properties <span className="ml-1">▼</span>
          </button>

          {openDropdown === "properties" && (
            // Dropdown content is always standard white/dark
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

        {/* Services */}
        <MenuItem to="/services" icon={HiOutlineGlobeAlt} label="Services" />

        {/* Blog */}
        <MenuItem to="/blog" icon={FaBlog} label="Blog" />

        {/* Packages Dropdown */}
        <div className="relative" ref={packagesRef}>
          <button
            onClick={() =>
              setOpenDropdown(openDropdown === "packages" ? null : "packages")
            }
            // DYNAMIC COLORS APPLIED HERE
            className={`flex items-center gap-2 cursor-pointer transition-colors ${baseTextColor} ${hoverTextColor}`}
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
          // DYNAMIC COLORS APPLIED HERE
          className={`flex items-center gap-2 cursor-pointer ${baseTextColor} ${hoverTextColor}`}
          onClick={() => navigate("/post-property")}
        >
          <span className="text-base">Post Property</span>
          <span className="bg-pink-600 text-xs text-white font-bold px-2 py-1 rounded-full">
            FREE
          </span>
        </div>

        {/* Saved */}
        <div
          // DYNAMIC COLORS APPLIED HERE
          className={`flex items-center gap-2 cursor-pointer transition-colors ${baseTextColor} ${hoverTextColor}`}
          onClick={() => navigate("/saved")}
        >
          <FaHeart size={18} /> <span>Saved</span>
        </div>

        {/* Pay Rent - Solid blue button (remains consistent) */}
        <button
          onClick={() => navigate("/pay-rent")}
          className="inline-flex items-center justify-center gap-2 text-base font-medium h-11 py-2 px-6 rounded-xl transition bg-blue-600 hover:bg-blue-700 text-white"
        >
          Pay Rent
        </button>
      </div>

      {/* Sidebar Toggles */}
      <div className="flex items-center">
        {/* Hamburger - visible on large screens */}
        <button
          // DYNAMIC ICON COLOR APPLIED HERE
          className={`hidden lg:flex items-center p-2 rounded-lg transition mr-3 bg-transparent ${baseTextColor} hover:bg-black/10`}
          onClick={toggleSidebar}
        >
          <FaBars size={22} />
        </button>

        {/* User Avatar - visible on mobile */}
        <img
          src="https://randomuser.me/api/portraits/men/1.jpg"
          alt="Profile"
          // DYNAMIC BORDER COLOR APPLIED HERE
          className={`w-9 h-9 rounded-full border-2 cursor-pointer lg:hidden ${avatarBorderColor}`}
          onClick={toggleSidebar}
        />
      </div>

      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </nav>
  );
}

export default Navbar;