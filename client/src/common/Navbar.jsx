import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Home,
  Building2,
  Landmark,
  House,
  Building,
  Globe2,
  ChevronDown,
  UserCircle, // Updated icon for About
} from "lucide-react";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

function Navbar() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);
  const [isScrolled, setIsScrolled] = useState(false);

  const propertiesRef = useRef(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        propertiesRef.current &&
        !propertiesRef.current.contains(event.target)
      ) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const MenuItem = ({ to, icon: Icon, label }) => (
    <button
      onClick={() => navigate(to)}
      className="flex items-center gap-2 px-4 py-2 rounded-lg transition-colors hover:text-blue-600 hover:bg-blue-50"
    >
      <Icon size={18} /> {label}
    </button>
  );

  const textColor = isScrolled ? "text-gray-900" : "text-black";

  return (
    <>
      <nav
        className={`
          flex items-center justify-between px-6 sm:px-8 py-3 fixed top-0 w-full z-50 
          transition-all duration-300 ${textColor}
          ${
            isScrolled
              ? "bg-white/30 backdrop-blur-lg border-b border-white/20 shadow-lg"
              : "bg-transparent shadow-none"
          }
        `}
      >
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src={spaceswalalogo}
            alt="SpacesWala Logo"
            className="h-12 sm:h-16 md:h-20 cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>

        {/* Desktop Menu */}
        <div
          className={`hidden lg:flex items-center space-x-12 font-semibold text-base xl:text-lg ${textColor}`}
        >
          {/* Home */}
          <MenuItem to="/" icon={Home} label="Home" />

          {/* Properties Dropdown */}
          <div className="relative" ref={propertiesRef}>
            <button
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "properties" ? null : "properties"
                )
              }
              className="flex items-center gap-2 px-4 py-2 rounded-lg cursor-pointer transition-colors hover:text-blue-600 hover:bg-blue-50 group"
            >
              <Building2 size={18} className="group-hover:scale-110 transition" />
              Properties
              <ChevronDown
                size={16}
                className="ml-1 transition-transform duration-200"
              />
            </button>

            {openDropdown === "properties" && (
              <div className="absolute right-0 mt-3 w-48 bg-white text-gray-800 rounded-xl shadow-lg z-50">
                <ul className="py-2">
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer flex items-center gap-3 text-base transition-colors"
                    onClick={() => {
                      navigate("/properties/plots");
                      setOpenDropdown(null);
                    }}
                  >
                    <Landmark className="text-blue-600" /> Plots
                  </li>
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer flex items-center gap-3 text-base transition-colors"
                    onClick={() => {
                      navigate("/rowhouse");
                      setOpenDropdown(null);
                    }}
                  >
                    <House className="text-green-600" /> Row Houses
                  </li>
                  <li
                    className="px-5 py-3 hover:bg-blue-50/70 hover:text-blue-600 cursor-pointer flex items-center gap-3 text-base transition-colors"
                    onClick={() => {
                      navigate("/apartment");
                      setOpenDropdown(null);
                    }}
                  >
                    <Building className="text-purple-600" /> Apartments
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Services */}
          <MenuItem to="/services" icon={Globe2} label="Services" />

          {/* About */}
          <MenuItem to="/about" icon={UserCircle} label="About" />
        </div>

        {/* Sidebar Toggle + Avatar */}
        <div className="flex items-center">
          <button
            className={`hidden lg:flex items-center p-2 rounded-lg hover:shadow-lg transition mr-3 
              ${
                isScrolled
                  ? "bg-white text-gray-700 shadow"
                  : "bg-white/50 text-black hover:bg-gray-100"
              }`}
            onClick={toggleSidebar}
          >
            <Menu size={22} />
          </button>

          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            alt="Profile"
            className={`w-9 h-9 rounded-full border-2 cursor-pointer lg:hidden shadow-sm 
              ${isScrolled ? "border-gray-900" : "border-white"}`}
            onClick={toggleSidebar}
          />
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}

export default Navbar;
