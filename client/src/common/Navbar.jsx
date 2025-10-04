import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu, // Using the standard, professional Lucide Menu (hamburger) icon
  Heart,
  Home,
  Building2,
  Landmark,
  House,
  Building,
  Globe2,
  BookOpen,
  Package,
  ChevronDown, // Added for cleaner dropdown indicator (from my previous suggestion)
  MapPin, // Added for Post Property (from my previous suggestion)
  Wallet, // Added for Pay Rent (from my previous suggestion)
} from "lucide-react"; 
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
// You might need a spaceswalalogoWhite.png for the transparent state, 
// assuming the original logo is dark. If not, remove the import/variable.
// import spaceswalalogoWhite from "../assets/home/spaceswalalogoWhite.png"; 
import Sidebar from "./Sidebar";

function Navbar() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  // State to track scroll position
  const [isScrolled, setIsScrolled] = useState(false); 

  const propertiesRef = useRef(null);
  const packagesRef = useRef(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // --- Scroll Effect Logic ---
  useEffect(() => {
    const handleScroll = () => {
      // Set to true if scrolled more than 50 pixels
      const scrolled = window.scrollY > 50; 
      setIsScrolled(scrolled);
    };

    document.addEventListener("scroll", handleScroll);
    return () => {
      document.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        (propertiesRef.current && !propertiesRef.current.contains(event.target)) &&
        (packagesRef.current && !packagesRef.current.contains(event.target))
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Reusable Menu Button
  const MenuItem = ({ to, icon: Icon, label }) => (
    <button
      onClick={() => navigate(to)}
      // Keep original styling for non-CTA links
      className="flex items-center gap-2 transition-colors hover:text-blue-600" 
    >
      <Icon size={18} /> {label}
    </button>
  );

  // Determine the current text color
  const textColor = isScrolled ? "text-gray-900" : "text-black";
  // Determine the logo source (Use the original for this fix, but consider swapping for visibility)
  // const logoSource = isScrolled ? spaceswalalogo : spaceswalalogoWhite;

  return (
    <>
      <nav
        className={`
          flex items-center justify-between px-6 sm:px-8 py-3 fixed top-0 w-full z-50 
          transition-all duration-300 ${textColor}
          ${isScrolled 
            ? "bg-white/30 backdrop-blur-lg border-b border-white/20 shadow-lg"           // Solid white when scrolled
            : "bg-transparent shadow-none"   // Explicitly use bg-transparent
          }
        `}
      >
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            // src={logoSource} // Uncomment and set logoSource if you have a white logo variant
            src={spaceswalalogo}
            alt="SpacesWala Logo"
            className="h-12 sm:h-16 md:h-20 cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>

        {/* Desktop Menu */}
        <div className={`hidden lg:flex items-center space-x-6 font-semibold text-base xl:text-lg ${textColor}`}>
          <MenuItem to="/" icon={Home} label="Home" />

          {/* Properties Dropdown - Replaced '▼' with ChevronDown for consistency */}
          <div className="relative" ref={propertiesRef}>
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === "properties" ? null : "properties")
              }
              className="flex items-center gap-2 cursor-pointer transition-colors hover:text-blue-600 group"
            >
              <Building2 size={18} className="group-hover:scale-110 transition"/> Properties <ChevronDown size={16} className="ml-1 transition-transform duration-200" />
            </button>

            {/* Dropdown Menu - Added hover color to list items */}
            {openDropdown === "properties" && (
              <div className="absolute right-0 mt-3 w-48 bg-white text-gray-800 rounded-xl shadow-lg z-50">
                <ul className="py-2">
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer flex items-center gap-3 text-base transition-colors"
                    onClick={() => { navigate("/properties/plots"); setOpenDropdown(null); }}
                  >
                    <Landmark className="text-blue-600" /> Plots
                  </li>
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer flex items-center gap-3 text-base transition-colors"
                    onClick={() => { navigate("/rowhouse"); setOpenDropdown(null); }}
                  >
                    <House className="text-green-600" /> Row Houses
                  </li>
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer flex items-center gap-3 text-base transition-colors"
                    onClick={() => { navigate("/apartment"); setOpenDropdown(null); }}
                  >
                    <Building className="text-purple-600" /> Apartments
                  </li>
                </ul>
              </div>
            )}
          </div>

          <MenuItem to="/services" icon={Globe2} label="Services" />
          <MenuItem to="/blog" icon={BookOpen} label="Blog" />

          {/* Packages Dropdown - Replaced '▼' with ChevronDown for consistency */}
          <div className="relative" ref={packagesRef}>
            <button
              onClick={() =>
                setOpenDropdown(openDropdown === "packages" ? null : "packages")
              }
              className="flex items-center gap-2 cursor-pointer transition-colors hover:text-blue-600 group"
            >
              <Package size={18} className="group-hover:scale-110 transition"/> Packages <ChevronDown size={16} className="ml-1 transition-transform duration-200" />
            </button>

            {/* Dropdown Menu - Added hover color to list items */}
            {openDropdown === "packages" && (
              <div className="absolute right-0 mt-3 w-44 bg-white text-gray-800 rounded-xl shadow-lg z-50">
                <ul className="py-2">
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer text-base transition-colors"
                    onClick={() => { navigate("/developers"); setOpenDropdown(null); }}
                  >
                    Developers
                  </li>
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer text-base transition-colors"
                    onClick={() => { navigate("/brokers"); setOpenDropdown(null); }}
                  >
                    Brokers
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Post Property - Enhanced with attractive pink/red icon and stronger badge */}
          <div
            className="flex items-center gap-2 cursor-pointer hover:text-pink-600 transition-colors group"
            onClick={() => navigate("/post-property")}
          >
                {/* Using MapPin for better visualization */}
                <MapPin size={18} className="text-pink-600 group-hover:scale-110 transition" /> 
            <span className="text-base">Post Property</span>
            <span className="bg-red-500 text-xs text-white font-extrabold px-2 py-1 rounded-full shadow-lg hover:bg-red-600 transition-colors">
              FREE
            </span>
          </div>

          {/* Saved - Enhanced heart icon styling for a pop effect */}
          <div
            className="flex items-center gap-2 cursor-pointer transition-colors hover:text-red-600 group"
            onClick={() => navigate("/saved")}
          >
            <Heart 
                size={20} 
                className="text-red-500 group-hover:scale-125 transition" 
                fill="currentColor" // Always fill the heart for attractiveness
            /> 
            <span>Saved</span>
          </div>

          {/* Pay Rent - Primary CTA button with polished style and icon */}
          <button
            onClick={() => navigate("/pay-rent")}
            className="inline-flex items-center justify-center gap-2 text-base font-bold h-11 py-2 px-6 rounded-full transition bg-blue-600 hover:bg-blue-700 text-white shadow-xl hover:shadow-2xl"
          >
                <Wallet size={18} /> Pay Rent
          </button>
        </div>

        {/* Sidebar + Avatar */}
        <div className="flex items-center">
          {/* Hamburger - Conditionally change background */}
          <button
            className={`hidden lg:flex items-center p-2 rounded-lg hover:shadow-lg transition mr-3 
              ${isScrolled ? "bg-white text-gray-700 shadow" : "bg-white/50 text-black  hover:bg-gray-100"}`}
            onClick={toggleSidebar}
          >
            {/* Using the standard, professional Menu icon from lucide-react */}
            <Menu size={22} /> 
          </button>

          {/* User Avatar - Mobile */}
          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            alt="Profile"
            className={`w-9 h-9 rounded-full border-2 cursor-pointer lg:hidden shadow-sm 
              ${isScrolled ? "border-gray-900" : "border-white"}`}
            onClick={toggleSidebar}
          />
        </div>
      </nav>

      {/* Sidebar - Still needs z-index > 50 in its own component for proper overlay */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}

export default Navbar;