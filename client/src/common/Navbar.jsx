import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Building2,
  Globe2,
  UserCircle,
  Search,
  Share2,
  Linkedin,
  Facebook,
  Copy,
} from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";
import spaceswalalogo from "../assets/home/spaceswalalogo.png";
import Sidebar from "./Sidebar";

const HamburgerIcon = ({ size = 28, className = "" }) => {
  const lineClass = "bg-white group-hover:bg-blue-300";
  const transitionClass = "transition-colors duration-300";

  return (
    <div
      className={`flex flex-col items-end justify-center space-y-1 ${className}`}
      style={{ width: size * 0.7, height: size * 0.55 }}
    >
      <span
        className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>
      <span
        className={`w-1/2 h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>
      <span
        className={`w-full h-0.5 rounded ${lineClass} ${transitionClass}`}
      ></span>
    </div>
  );
};

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showShareMenu, setShowShareMenu] = useState(false);

  const SCROLL_THRESHOLD = 50;
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > SCROLL_THRESHOLD);
    handleScroll();
    document.addEventListener("scroll", handleScroll);
    return () => document.removeEventListener("scroll", handleScroll);
  }, []);

  const getCurrentUrl = () => {
    return window.location.href;
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(getCurrentUrl());
    alert("✅ Link Copied!");
    setShowShareMenu(false);
  };

  const handleSearchClick = () => navigate("/search");
  const handleShareClick = () => setShowShareMenu(!showShareMenu);

  const shareOnSocialMedia = (platform) => {
    const url = encodeURIComponent(window.location.href);
    const title = encodeURIComponent("SpaceswalaS | Real Estate Platform");

    const shareUrls = {
      linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${title}`,
      whatsapp: `https://api.whatsapp.com/send?text=${title}%20${url}`,
    };

    if (shareUrls[platform]) {
      window.open(shareUrls[platform], "_blank", "width=600,height=400");
    }
    setShowShareMenu(false);
  };

  const UtilityButton = ({
    icon: Icon,
    onClick,
    label,
    sizeClass = "w-10 h-10",
    iconSize = 20,
  }) => (
    <button
      className={`flex items-center justify-center ${sizeClass} rounded-full transition-all duration-300 group hover:scale-110`}
      onClick={onClick}
      title={label}
    >
      <Icon
        size={iconSize}
        className="text-white group-hover:text-blue-300 transition-colors duration-300"
      />
    </button>
  );

  const MenuItem = ({ to, icon: Icon, label }) => {
    const darkBackgroundPaths = ["/", "/services", "/aboutus"];
    const isOverDarkHero =
      !isScrolled && darkBackgroundPaths.includes(location.pathname);
    const baseTextColor = isOverDarkHero ? "text-white" : "text-gray-900";
    const hoverTextColor = isOverDarkHero
      ? "hover:text-blue-300"
      : "hover:text-blue-600";
    const iconColor = isOverDarkHero
      ? "text-white group-hover:text-blue-300"
      : "text-gray-700 group-hover:text-blue-600";
    const underlineColor = isOverDarkHero
      ? "after:bg-blue-300"
      : "after:bg-blue-600";

    return (
      <button
        onClick={() => navigate(to)}
        className={`relative flex items-center gap-2 px-3 py-1 font-medium text-base xl:text-lg transition-all duration-300 group font-inter 
          ${baseTextColor} ${hoverTextColor}`}
      >
        <Icon
          size={18}
          className={`transition-colors duration-300 ${iconColor}`}
        />
        <span
          className={`after:content-[''] after:absolute after:left-0 after:-bottom-1 
            after:w-0 after:h-[2px] ${underlineColor}
            after:transition-all after:duration-300 group-hover:after:w-full`}
        >
          {label}
        </span>
      </button>
    );
  };

  return (
    <>
      <nav
        className={`flex items-center justify-between px-6 sm:px-10 h-20 fixed top-0 w-full z-50 transition-all duration-500 ease-in-out font-inter
        ${
          isScrolled
            ? "bg-white/30 backdrop-blur-lg border-b border-gray-200 shadow-xl"
            : "bg-transparent"
        }`}
      >
        {/* Logo */}
        <div
          className="flex items-center space-x-2 transition-transform duration-300 hover:scale-[1.05] cursor-pointer"
          onClick={() => navigate("/")}
        >
          <img
            src={spaceswalalogo}
            alt="SpacesWala Logo"
            className="h-20 sm:h-25"
          />
        </div>

        {/* Desktop Menu */}
        <div className="hidden lg:flex items-center space-x-8 font-semibold font-inter">
          <MenuItem to="/" icon={Home} label="Home" />
          <MenuItem to="/properties" icon={Building2} label="Properties" />
          <MenuItem to="/services" icon={Globe2} label="Services" />
          <MenuItem to="/aboutus" icon={UserCircle} label="About" />
          <button
            onClick={() => navigate("/enquiry")}
            className="ml-6 relative px-6 py-2.5 bg-blue-600 text-white rounded-xl font-bold text-base overflow-hidden group shadow-lg transition-all duration-300 transform hover:-translate-y-1 hover:scale-105 hover:bg-blue-700 font-inter"
          >
            <span className="relative z-10 font-inter">Enquire Now</span>
            <span className="absolute inset-0 rounded-xl border-[1px] border-white pointer-events-none animate-border-spin"></span>
          </button>
        </div>

        {/* Utility Buttons */}
        <div className="flex items-center space-x-3 relative">
          {/* Share Button */}
          <div className="relative flex items-center">
            <UtilityButton
              icon={Share2}
              onClick={handleShareClick}
              label="Share Page"
            />

            {/* Right-to-Left Slide-in Share Menu */}
            <AnimatePresence>
              {showShareMenu && (
                <motion.div
                  initial={{ opacity: 0, x: 60, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 60, scale: 0.95 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className="absolute right-12 top-1/2 -translate-y-1/2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl px-3 py-2 flex space-x-3 shadow-lg z-50"
                >
                  <button
                    onClick={() => shareOnSocialMedia("linkedin")}
                    className="transition-transform duration-200 hover:scale-110"
                    title="Share on LinkedIn"
                  >
                    <Linkedin
                      size={20}
                      className="text-white hover:text-blue-400 cursor-pointer transition-colors"
                    />
                  </button>
                  <button
                    onClick={() => shareOnSocialMedia("facebook")}
                    className="transition-transform duration-200 hover:scale-110"
                    title="Share on Facebook"
                  >
                    <Facebook
                      size={20}
                      className="text-white hover:text-blue-400 cursor-pointer transition-colors"
                    />
                  </button>
                  <button
                    onClick={() => shareOnSocialMedia("whatsapp")}
                    className="transition-transform duration-200 hover:scale-110"
                    title="Share on WhatsApp"
                  >
                    <FaWhatsapp
                      size={20}
                      className="text-white hover:text-green-400 cursor-pointer transition-colors"
                    />
                  </button>
                  <button
                    onClick={handleCopyLink}
                    className="transition-transform duration-200 hover:scale-110"
                    title="Copy Link"
                  >
                    <Copy
                      size={20}
                      className="text-white hover:text-blue-400 cursor-pointer transition-colors"
                    />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <UtilityButton
            icon={Search}
            onClick={handleSearchClick}
            label="Search"
          />

          {/* Sidebar Toggle */}
          <UtilityButton
            icon={() => <HamburgerIcon size={28} className="lg:hidden" />}
            onClick={toggleSidebar}
            label="Open Menu"
            sizeClass="w-12 h-12 lg:hidden"
            iconSize={28}
          />
          <UtilityButton
            icon={() => <HamburgerIcon size={24} />}
            onClick={toggleSidebar}
            label="Open Menu"
            sizeClass="w-10 h-10 hidden lg:flex"
            iconSize={24}
          />
        </div>
      </nav>

      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* FIXED: Replace styled-jsx with regular CSS-in-JS */}
      <style>
        {`
          @keyframes border-spin {
            0% {
              clip-path: inset(0 100% 0 0);
            }
            25% {
              clip-path: inset(0 0 100% 0);
            }
            50% {
              clip-path: inset(100% 0 0 0);
            }
            75% {
              clip-path: inset(0 0 0 100%);
            }
            100% {
              clip-path: inset(0 100% 0 0);
            }
          }
          .animate-border-spin {
            animation: border-spin 3s linear infinite;
          }
        `}
      </style>
    </>
  );
}

export default Navbar;
