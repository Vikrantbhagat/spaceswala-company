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

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  const MenuItem = ({ to, icon: Icon, label }) => (
    <button
      onClick={() => navigate(to)}
      className={`relative flex items-center gap-2 px-3 py-1 font-sans font-medium text-base xl:text-lg transition-all duration-300 group ${
        isScrolled ? "text-gray-900" : "text-white"
      } hover:text-blue-500`}
    >
      <Icon
        size={18}
        className={`transition-colors duration-300 ${
          isScrolled
            ? "text-gray-700 group-hover:text-blue-600"
            : "text-white group-hover:text-blue-300"
        }`}
      />
      <span
        className={`after:content-[''] after:absolute after:left-0 after:-bottom-1 
                    after:w-0 after:h-[2px] after:bg-blue-600 
                    after:transition-all after:duration-300 group-hover:after:w-full`}
      >
        {label}
      </span>
    </button>
  );

  return (
    <>
      <nav
        className={`flex items-center justify-between px-6 sm:px-10 h-20 fixed top-0 w-full z-50 transition-all duration-500 ease-in-out font-sans ${
          isScrolled
            ? "bg-white/90 backdrop-blur-lg border-b border-gray-100 shadow-xl"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div
          className="flex items-center space-x-2 transition-transform duration-300 hover:scale-[1.05]"
          onClick={() => navigate("/")}
        >
          <img
            src={spaceswalalogo}
            alt="SpacesWala Logo"
            className="h-10 sm:h-12 cursor-pointer"
          />
        </div>

        {/* Desktop Menu + Enquire Button */}
        <div
          className={`hidden lg:flex items-center space-x-8 font-semibold ${
            isScrolled ? "text-gray-900" : "text-white"
          }`}
        >
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />
          <MenuItem to="/aboutus" icon={UserCircle} label="About" />

          {/* Enquire Now Button */}
          <button
            onClick={() => navigate("/enquiry")}
            className="ml-6 relative px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700"
          >
            <span className="relative z-10">Enquire Now</span>

            {/* Thin white animated border */}
            <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>
          </button>
        </div>

        {/* Sidebar Toggle + Avatar */}
        <div className="flex items-center">
          <button
            className={`hidden lg:flex items-center p-3 rounded-full transition-colors duration-300 mr-3 ${
              isScrolled ? "text-gray-700 hover:text-blue-600" : "text-white hover:text-blue-400"
            }`}
            onClick={toggleSidebar}
            title="Open Menu"
          >
            <Menu size={24} />
          </button>

          <img
            src="https://randomuser.me/api/portraits/men/1.jpg"
            alt="Profile"
            className={`w-10 h-10 rounded-full border-2 cursor-pointer lg:hidden transition-all duration-300 ${
              isScrolled ? "border-gray-500 shadow-lg" : "border-white shadow-md hover:scale-105"
            }`}
            onClick={toggleSidebar}
          />
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Button Animation */}
      <style jsx>{`
        @keyframes border-spin {
          0% { clip-path: inset(0 100% 0 0); }
          25% { clip-path: inset(0 0 100% 0); }
          50% { clip-path: inset(100% 0 0 0); }
          75% { clip-path: inset(0 0 0 100%); }
          100% { clip-path: inset(0 100% 0 0); }
        }

        .animate-border-spin {
          animation: border-spin 3s linear infinite;
        }
      `}</style>
    </>
  );
}

export default Navbar;
