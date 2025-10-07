import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  Home,
  Building2,
  Globe2,
  UserCircle,
} from "lucide-react";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

function Navbar() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Detect scroll for navbar background change
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  // Menu Item Component
  const MenuItem = ({ to, icon: Icon, label }) => (
    <button
      onClick={() => navigate(to)}
      className={`relative flex items-center gap-2 px-2 py-1 font-sans font-medium text-base xl:text-lg transition-all duration-200 group ${
        isScrolled ? "text-gray-900" : "text-white"
      }`}
    >
      <Icon
        size={18}
        className={`${isScrolled ? "text-gray-900" : "text-white"}`}
      />
      <span
        className={`after:content-[''] after:absolute after:left-0 after:-bottom-1 
                   after:w-0 after:h-[2px] after:bg-blue-600 
                   after:transition-all after:duration-300 group-hover:after:w-full 
                   group-hover:text-blue-400 ${
                     isScrolled
                       ? "group-hover:text-blue-600"
                       : "group-hover:text-blue-300"
                   }`}
      >
        {label}
      </span>
    </button>
  );

  return (
    <>
      <nav
        className={`flex items-center justify-between px-6 sm:px-8 py-3 fixed top-0 w-full z-50 
          transition-all duration-300 font-sans ${
            isScrolled
              ? "bg-white/40 backdrop-blur-md border-b border-white/20 shadow-lg"
              : "bg-transparent"
          }`}
      >
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <img
            src={spaceswalalogo}
            alt="SpacesWala Logo"
            className="h-15 sm:h-16 md:h-30 cursor-pointer"
            onClick={() => navigate("/")}
          />
        </div>

        {/* Desktop Menu */}
        <div
          className={`hidden lg:flex items-center space-x-12 font-semibold ${
            isScrolled ? "text-gray-900" : "text-white"
          }`}
        >
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />
          <MenuItem to="/aboutus" icon={UserCircle} label="About" />
        </div>

        {/* Sidebar Toggle + Avatar */}
        <div className="flex items-center">
          <button
            className={`hidden lg:flex items-center p-2 rounded-lg transition mr-3 font-sans ${
              isScrolled ? "text-gray-700" : "text-white hover:text-blue-400"
            }`}
            onClick={toggleSidebar}
          >
            <Menu size={22} />
          </button>

          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            alt="Profile"
            className={`w-9 h-9 rounded-full border-2 cursor-pointer lg:hidden shadow-sm ${
              isScrolled ? "border-gray-900" : "border-white"
            }`}
            onClick={toggleSidebar}
          />
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
    </>
  );
}

export default Navbar;
